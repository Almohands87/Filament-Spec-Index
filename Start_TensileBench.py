"""Serve the bench and keep a restorable results archive beside this launcher."""
import argparse
import json
import os
import shutil
import time
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from tempfile import NamedTemporaryFile
from threading import Lock
from uuid import UUID
import webbrowser

HOST, PORT = "127.0.0.1", 8765
URL = f"http://{HOST}:{PORT}/"
ROOT = Path(__file__).resolve().parent
PAGE = ROOT / "TensileBench.html"
LIBRARY = ROOT / "library.html"
ARCHIVE = ROOT / "TensileBench_Data" / "tests.json"
BACKUPS = ARCHIVE.parent / "backups"
KEEP_BACKUPS = 30          # newest snapshots kept
BACKUP_EVERY_S = 300       # routine saves are snapshotted at most this often
MAX_BODY = 256 * 1024 * 1024
archive_lock = Lock()


def read_archive():
    try:
        data = json.loads(ARCHIVE.read_bytes())
    except FileNotFoundError:
        return {"format": "TensileBench/1", "tests": [], "deletedIds": []}
    if not isinstance(data, dict) or data.get("format") != "TensileBench/1" or not isinstance(data.get("tests"), list):
        raise ValueError("Unrecognized archive. Check the results file before saving.")
    return data


def write_archive(data):
    ARCHIVE.parent.mkdir(exist_ok=True)
    tmp = None
    try:
        with NamedTemporaryFile(mode="w", encoding="utf-8", dir=ARCHIVE.parent, delete=False) as stream:
            tmp = Path(stream.name)
            json.dump(data, stream, ensure_ascii=False, allow_nan=False, separators=(",", ":"))
            stream.flush()
            os.fsync(stream.fileno())
        os.replace(tmp, ARCHIVE)
    finally:
        if tmp and tmp.exists():
            tmp.unlink()


def snapshot_archive(force):
    """Copy tests.json to backups/ before it is replaced. Deletes and restores always snapshot."""
    if not ARCHIVE.exists():
        return
    BACKUPS.mkdir(exist_ok=True)
    existing = sorted(BACKUPS.glob("tests-*.json"))
    if not force and existing and time.time() - existing[-1].stat().st_mtime < BACKUP_EVERY_S:
        return
    # Never reuse a filename, even on a coarse clock. copyfileobj keeps
    # snapshot creation time independent of the previous archive mtime.
    stamp = time.strftime("tests-%Y%m%d-%H%M%S")
    suffix = 0
    while True:
        target = BACKUPS / f"{stamp}-{suffix:06d}.json"
        try:
            stream = target.open("xb")
            break
        except FileExistsError:
            suffix += 1
    try:
        with stream, ARCHIVE.open("rb") as source:
            shutil.copyfileobj(source, stream)
            stream.flush()
            os.fsync(stream.fileno())
    except OSError:
        target.unlink(missing_ok=True)
        raise
    for old in sorted(BACKUPS.glob("tests-*.json"))[:-KEEP_BACKUPS]:
        old.unlink()


def apply_changes(changes):
    if not isinstance(changes, list):
        raise ValueError("Expected a list of test updates.")
    with archive_lock:
        data = read_archive()
        tests = {entry["run"]["id"]: entry for entry in data["tests"]}
        removed = set(data.get("deletedIds", []))
        blocked = []
        for change in changes:
            key, action = change["id"], change["op"]
            UUID(key)
            if action == "delete":
                tests.pop(key, None)
                removed.add(key)
                continue
            if action not in ("seed", "save", "restore"):
                raise ValueError("Unknown update.")
            entry = change["entry"]
            if entry["run"]["id"] != key or not isinstance(entry["rows"], list) or len(entry["rows"]) != entry["run"]["count"]:
                raise ValueError("Incomplete test data.")
            if key in removed and action != "restore":
                blocked.append(key)
                continue
            if action != "seed" or key not in tests:
                tests[key] = entry
                removed.discard(key)
        if changes or not ARCHIVE.exists():
            data.update(tests=list(tests.values()), deletedIds=sorted(removed))
            snapshot_archive(any(c.get("op") in ("delete", "restore") for c in changes))
            write_archive(data)
        return {"tests": len(tests), "deletedIds": blocked}


class BenchPage(BaseHTTPRequestHandler):
    def respond(self, status, content, mimetype="application/json"):
        body = content if isinstance(content, bytes) else json.dumps(content).encode()
        self.send_response(status)
        self.send_header("Content-Type", mimetype)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def local_request(self):
        host = self.headers.get("Host")
        return host in (f"{HOST}:{PORT}", f"localhost:{PORT}") and self.headers.get("Origin", f"http://{host}") == f"http://{host}"

    def do_GET(self):
        if not self.local_request():
            return self.respond(403, {"error": "Use the local launcher address."})
        path = self.path.partition("?")[0]
        try:
            if path in ("/", "/TensileBench.html"):
                self.respond(200, PAGE.read_bytes(), "text/html; charset=utf-8")
            elif path == "/library.html" and LIBRARY.exists():
                self.respond(200, LIBRARY.read_bytes(), "text/html; charset=utf-8")
            elif path == "/api/results":
                with archive_lock:
                    archive = read_archive()
                self.respond(200, archive)
            else:
                self.respond(404, {"error": "Unknown path"})
        except (OSError, ValueError, KeyError, TypeError) as err:
            self.respond(500, {"error": str(err)})

    def do_POST(self):
        if self.path != "/api/results":
            return self.respond(404, {"error": "Unknown path"})
        if not self.local_request() or self.headers.get("X-Tensile-Bench") != "1":
            return self.respond(403, {"error": "Use the local bench page."})
        try:
            size = int(self.headers.get("Content-Length", "0"))
            if size < 1:
                raise ValueError("Empty request.")
            if size > MAX_BODY:
                raise ValueError("Request too large.")
            changes = json.loads(self.rfile.read(size))
            self.respond(200, apply_changes(changes))
        except (OSError, ValueError, KeyError, TypeError, AttributeError) as err:
            self.respond(400, {"error": str(err)})


if __name__ == "__main__":
    options = argparse.ArgumentParser(description="Tensile Bench local launcher")
    options.add_argument("--no-browser", action="store_true", help="do not open a browser tab")
    args = options.parse_args()
    if not PAGE.is_file():
        raise SystemExit("Extract all the ZIP files into the same folder first.")
    try:
        server = ThreadingHTTPServer((HOST, PORT), BenchPage)
    except OSError as error:
        raise SystemExit(f"Could not open {URL} ({error}). Close any previous Tensile Bench launcher first.")
    print(f"Tensile Bench: {URL}\nResults: {ARCHIVE}\nBackups: {BACKUPS}\nKeep this window open. Press Ctrl+C to exit.", flush=True)
    with server:
        if not args.no_browser:
            webbrowser.open(URL)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
