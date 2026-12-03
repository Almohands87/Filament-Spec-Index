// Arduino Nano (classic), HX711 Arduino Library by Bogdan Necula.
// Serial Monitor: select 115200 baud and Newline. Z = tare unloaded,
// S 5.2 = start with original specimen area in mm2, X = end, ? = state.
// The motor is operated separately on its own controller.
#include <HX711.h>
#include <math.h>
#include <stdlib.h>
#include <string.h>

constexpr byte DOUT_PIN = 5;
constexpr byte CLOCK_PIN = 4;
constexpr float COUNTS_PER_KG = 44250.0f;  // Verify magnitude and sign in tension.
constexpr float STANDARD_GRAVITY = 9.80665f;
constexpr float DEFAULT_AREA_MM2 = 5.2f;
constexpr byte TARE_SAMPLES = 16;
constexpr unsigned long SENSOR_TIMEOUT_MS = 1500;
static_assert(COUNTS_PER_KG != 0.0f, "Calibration factor must be nonzero.");

HX711 cell;
enum Mode { NEED_ZERO, ZEROING, READY, RECORDING };
Mode mode = NEED_ZERO;
long zeroCounts = 0, tareSum = 0;
byte tareCount = 0;
float areaMm2 = DEFAULT_AREA_MM2, peakN = 0;
unsigned long sampleCount = 0, startMs = 0, peakMs = 0;
unsigned long lastDataMs = 0, lastPreviewMs = 0;
bool faultReported = false;
char command[40];
byte commandLength = 0;
bool commandOverflow = false;

void printState() {
  Serial.print(F("# STATE "));
  switch (mode) {
    case NEED_ZERO: Serial.println(F("NEED_ZERO")); break;
    case ZEROING: Serial.println(F("ZEROING")); break;
    case READY: Serial.println(F("READY")); break;
    case RECORDING: Serial.println(F("RECORDING")); break;
  }
}

void endRun() {
  Serial.print(F("# END "));
  Serial.print(sampleCount);
  if (sampleCount > 0) {
    Serial.print(' '); Serial.print(peakN, 3);
    Serial.print(' '); Serial.print(peakN / areaMm2, 4);
    Serial.print(' '); Serial.print(peakMs);
  }
  Serial.println();
}

void sensorFault(const __FlashStringHelper *reason) {
  if (faultReported) return;
  Serial.print(F("# FAULT ")); Serial.println(reason);
  if (mode == RECORDING) endRun();
  mode = NEED_ZERO;
  faultReported = true;
  printState();
}

void handleCommand() {
  if (strcmp(command, "?") == 0) { printState(); return; }
  if (strcmp(command, "X") == 0 && mode == RECORDING) {
    endRun(); mode = READY; printState(); return;
  }
  if (strcmp(command, "Z") == 0 && mode != RECORDING) {
    tareCount = 0; tareSum = 0; mode = ZEROING;
    faultReported = false; lastDataMs = millis(); printState(); return;
  }
  if (command[0] == 'S' && (command[1] == ' ' || command[1] == '\0')) {
    if (mode != READY) { Serial.println(F("# ERROR Tare the unloaded cell first.")); return; }
    char *end = nullptr;
    float requestedArea = DEFAULT_AREA_MM2;
    if (command[1] == ' ') {
      requestedArea = strtod(command + 2, &end);
      while (*end == ' ') ++end;
      if (*end || !isfinite(requestedArea) || requestedArea < 0.0001f || requestedArea > 1000000.0f) {
        Serial.println(F("# ERROR Invalid specimen area in mm2.")); return;
      }
    }
    areaMm2 = requestedArea; sampleCount = 0; peakMs = 0; startMs = millis();
    mode = RECORDING;
    Serial.print(F("# RUN ")); Serial.print(areaMm2, 4);
    Serial.print(' '); Serial.print(COUNTS_PER_KG, 4);
    Serial.print(' '); Serial.println(zeroCounts);
    Serial.println(F("sample,t_ms,raw_counts,force_N,stress_MPa"));
    return;
  }
  Serial.println(F("# ERROR Commands: Z | S [area_mm2] | X | ?"));
}

void readCommands() {
  while (Serial.available()) {
    char c = Serial.read();
    if (c == '\r' || c == '\n') {
      if (commandOverflow) Serial.println(F("# ERROR Command too long."));
      else if (commandLength) { command[commandLength] = '\0'; handleCommand(); }
      commandLength = 0; commandOverflow = false;
    } else if (commandLength < sizeof(command) - 1) {
      command[commandLength++] = c;
    } else commandOverflow = true;
  }
}

void setup() {
  Serial.begin(115200);
  cell.begin(DOUT_PIN, CLOCK_PIN);
  lastDataMs = millis();
  Serial.println(F("# TENSILE_BENCH 1"));
  printState();
}

void loop() {
  readCommands();
  unsigned long now = millis();
  if (now - lastDataMs >= SENSOR_TIMEOUT_MS) sensorFault(F("No HX711 samples."));
  if (!cell.is_ready()) return;
  long raw = cell.read();  // Exactly one conversion per sample.
  lastDataMs = now;
  if (raw == -8388608L || raw == 8388607L) {
    sensorFault(F("HX711 reached ADC full scale.")); return;
  }
  faultReported = false;
  if (mode == ZEROING) {
    tareSum += raw; // 16 signed 24-bit readings fit in a signed 32-bit long.
    if (++tareCount == TARE_SAMPLES) {
      zeroCounts = tareSum / TARE_SAMPLES; mode = READY; printState();
    }
    return;
  }
  if (mode == NEED_ZERO) return;
  float forceN = (raw - zeroCounts) / COUNTS_PER_KG * STANDARD_GRAVITY;
  if (mode == READY) {
    if (now - lastPreviewMs >= 250) {
      Serial.print(F("# LIVE ")); Serial.println(forceN, 3); lastPreviewMs = now;
    }
    return;
  }
  unsigned long elapsed = now - startMs;
  if (sampleCount == 0 || forceN > peakN) { peakN = forceN; peakMs = elapsed; }
  Serial.print(++sampleCount); Serial.print(','); Serial.print(elapsed);
  Serial.print(','); Serial.print(raw); Serial.print(','); Serial.print(forceN, 3);
  Serial.print(','); Serial.println(forceN / areaMm2, 4);
}
