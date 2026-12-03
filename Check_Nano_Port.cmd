@echo off
setlocal
echo Stop the motor and close Tensile Bench tabs and Arduino Serial Monitor / Plotter first.
echo This check may reset the Nano when it opens USB. It only asks the firmware for its state.
powershell.exe -NoProfile -Command ^
  "$ErrorActionPreference='Stop';" ^
  "$ports=[System.IO.Ports.SerialPort]::GetPortNames(); Write-Host ('Windows ports: '+($ports -join ', '));" ^
  "$name=(Read-Host 'Enter the Nano port shown in Device Manager, for example COM5').Trim().ToUpperInvariant();" ^
  "if($name -notmatch '^COM[0-9]+$' -or $name -notin $ports){Write-Host 'PORT NOT PRESENT. Check the USB cable and the COM number in Device Manager.'; exit 1};" ^
  "$p=[System.IO.Ports.SerialPort]::new($name,115200); $p.WriteTimeout=500;" ^
  "try { $p.Open(); Write-Host ('OPEN OK: '+$name+' at 115200 baud.');" ^
  "$text=''; $clock=[Diagnostics.Stopwatch]::StartNew();" ^
  "do { $p.WriteLine('?'); Start-Sleep -Milliseconds 550; $text += $p.ReadExisting() } while($text -notmatch '# STATE (NEED_ZERO|ZEROING|READY|RECORDING)' -and $clock.ElapsedMilliseconds -lt 6000);" ^
  "if($text -match '# STATE (NEED_ZERO|ZEROING|READY|RECORDING)'){Write-Host ('NANO REPLIED: '+$Matches[0]+'. Reopen one Tensile Bench tab and connect.')} else {Write-Host 'PORT OPENED, NO LOGGER REPLY. Check the selected board and TensileLogger sketch.'}" ^
  "} catch { $why=$_.Exception.GetBaseException(); if($why -is [UnauthorizedAccessException]){Write-Host 'ACCESS DENIED. Another application may hold this port, or Windows may restrict access.'} else {Write-Host 'SERIAL ERROR.'}; Write-Host $why.Message }" ^
  "finally { $p.Dispose() }"
echo.
pause
