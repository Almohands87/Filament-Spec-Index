"""Run from the project folder:  python -m unittest discover tests"""
import sys, tempfile, unittest, uuid
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import Start_TensileBench as L


def entry(n=3):
    return {"run": {"id": str(uuid.uuid4()), "count": n}, "rows": [[i, i * 100, 0, 0.0, 0.0] for i in range(n)]}


class LauncherTests(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        base = Path(self.tmp.name) / "TensileBench_Data"
        L.ARCHIVE, L.BACKUPS = base / "tests.json", base / "backups"

    def tearDown(self):
        self.tmp.cleanup()

    def save(self, e, op="save"):
        return L.apply_changes([{"id": e["run"]["id"], "op": op, "entry": e}])

    def test_save_and_read_back(self):
        e = entry(); self.assertEqual(self.save(e)["tests"], 1)
        self.assertEqual(L.read_archive()["tests"][0]["run"]["id"], e["run"]["id"])

    def test_incomplete_entry_rejected(self):
        e = entry(); e["run"]["count"] = 99
        with self.assertRaises(ValueError): self.save(e)

    def test_deleted_test_is_not_resurrected_by_seed(self):
        e = entry(); self.save(e)
        L.apply_changes([{"id": e["run"]["id"], "op": "delete"}])
        self.assertEqual(self.save(e, "seed")["deletedIds"], [e["run"]["id"]])
        self.assertEqual(L.read_archive()["tests"], [])

    def test_delete_always_snapshots_and_rotation_caps(self):
        e = entry(); self.save(e)
        self.addCleanup(setattr, L, "KEEP_BACKUPS", L.KEEP_BACKUPS)
        L.KEEP_BACKUPS = 2
        for i in range(4):
            f = entry(); self.save(f); L.apply_changes([{"id": f["run"]["id"], "op": "delete"}])
            for b in L.BACKUPS.glob("tests-*.json"): b.rename(b.with_name(b.name.replace("-", f"-0{i}", 1)))
        self.assertTrue(0 < len(list(L.BACKUPS.glob("tests-*.json"))) <= 3)

    def test_same_second_deletes_keep_both_snapshots(self):
        from unittest.mock import patch
        a, b = entry(), entry()
        L.apply_changes([{"id": e["run"]["id"], "op": "save", "entry": e} for e in (a, b)])
        with patch.object(L.time, "strftime", return_value="tests-20261216-120000"):
            for e in (a, b):
                L.apply_changes([{"id": e["run"]["id"], "op": "delete"}])
        counts = [len(L.json.loads(p.read_bytes())["tests"]) for p in sorted(L.BACKUPS.glob("*.json"))]
        self.assertEqual(counts, [2, 1])

    def test_routine_saves_are_throttled(self):
        self.save(entry()); self.save(entry()); self.save(entry())
        self.assertLessEqual(len(list(L.BACKUPS.glob("tests-*.json"))), 1)

    def test_corrupt_archive_is_not_overwritten(self):
        L.ARCHIVE.parent.mkdir(); L.ARCHIVE.write_text("{not json")
        with self.assertRaises(ValueError): self.save(entry())
        self.assertEqual(L.ARCHIVE.read_text(), "{not json")


if __name__ == "__main__":
    unittest.main()
