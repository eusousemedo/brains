import io
import json
import sys
import tempfile
import unittest
from pathlib import Path
from unittest import mock

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / "scripts"))
import free_music  # noqa: E402

# Shape copied from a real https://archive.org/metadata/<id> response.
ZIP_ONLY = {
    "files": [
        {"name": "miniaturarecords010.zip", "source": "original", "format": "ZIP", "size": "61767259"},
        {"name": "miniaturarecords010_meta.xml", "source": "original", "format": "Metadata"},
    ],
    "metadata": {
        "identifier": "miniaturarecords010", "title": "miniaturarecords010",
        "creator": "Miniatura Records", "licenseurl": "http://creativecommons.org/licenses/by-nc-nd/3.0/",
    },
}

WITH_TRACKS = {
    "files": [
        {"name": "02 B.mp3", "format": "VBR MP3", "track": "2", "size": "3"},
        {"name": "01 A.mp3", "format": "VBR MP3", "track": "1/2", "size": "3"},
        {"name": "01 A.ogg", "format": "Ogg Vorbis", "track": "1"},
        {"name": "cover.jpg", "format": "JPEG"},
    ],
    "metadata": {
        "identifier": "demo", "title": "Night/Day", "creator": ["Some Artist", "Other"],
        "licenseurl": "https://creativecommons.org/licenses/by/4.0/",
    },
}


class PlanTests(unittest.TestCase):
    def test_zip_only_item_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "ZIP"):
            free_music.plan_download(ZIP_ONLY, Path("/m"))

    def test_unlicensed_item_is_rejected(self):
        meta = json.loads(json.dumps(WITH_TRACKS))
        meta["metadata"]["licenseurl"] = ""
        with self.assertRaisesRegex(ValueError, "license"):
            free_music.plan_download(meta, Path("/m"))

    def test_picks_best_format_in_track_order_and_safe_path(self):
        target, fmt, tracks, lic = free_music.plan_download(WITH_TRACKS, Path("/m"))
        self.assertEqual(fmt, "VBR MP3")
        self.assertEqual([t["name"] for t in tracks], ["01 A.mp3", "02 B.mp3"])
        self.assertEqual(target, Path("/m/Free/Some Artist/Night_Day"))
        self.assertIn("creativecommons", lic)

    def test_flac_beats_mp3(self):
        files = WITH_TRACKS["files"] + [{"name": "01 A.flac", "format": "Flac"}]
        self.assertEqual(free_music.pick_tracks(files)[0], "Flac")


class SearchTests(unittest.TestCase):
    def test_filters_non_free_and_builds_query(self):
        docs = [
            {"identifier": "ok", "licenseurl": "http://creativecommons.org/publicdomain/zero/1.0/"},
            {"identifier": "bad", "licenseurl": "http://example.com/creativecommons-ish"},
        ]
        with mock.patch.object(free_music, "_get_json", return_value={"response": {"docs": docs}}) as g:
            got = free_music.search("ambient")
        self.assertEqual([d["identifier"] for d in got], ["ok"])
        self.assertIn("collection%3Anetlabels", g.call_args[0][0])


class DownloadTests(unittest.TestCase):
    def test_downloads_tracks_and_writes_license(self):
        with tempfile.TemporaryDirectory() as d, \
                mock.patch.object(free_music, "_get_json", return_value=WITH_TRACKS), \
                mock.patch.object(free_music.urllib.request, "urlopen",
                                  side_effect=lambda *a, **k: io.BytesIO(b"abc")) as op:
            target = free_music.download("demo", Path(d))
            self.assertEqual(sorted(p.name for p in target.iterdir()), ["01 A.mp3", "02 B.mp3", "LICENSE.txt"])
            self.assertIn("archive.org/details/demo", (target / "LICENSE.txt").read_text())
            self.assertEqual(op.call_count, 2)
            # A second run skips files already present at the right size.
            free_music.download("demo", Path(d))
            self.assertEqual(op.call_count, 2)


if __name__ == "__main__":
    unittest.main()
