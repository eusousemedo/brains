#!/usr/bin/env python3
"""Search and download free, legally shared music from the Internet Archive.

Only items in the Internet Archive's `netlabels` collection that carry a
Creative Commons or public-domain license are offered. Downloaded albums land
in <music dir>/Free/<Artist>/<Album>/ with a LICENSE.txt next to the audio, so
Navidrome picks them up like any other album.

Uses only the Python standard library.

    python3 scripts/free_music.py search "ambient"
    python3 scripts/free_music.py get miniaturarecords010 --music-dir ~/music
"""

from __future__ import annotations

import argparse
import json
import os
import re
import sys
import urllib.parse
import urllib.request
from pathlib import Path

SEARCH_URL = "https://archive.org/advancedsearch.php"
METADATA_URL = "https://archive.org/metadata/{identifier}"
DOWNLOAD_URL = "https://archive.org/download/{identifier}/{name}"
USER_AGENT = "personal-music-stack/1.0 (free_music.py)"

# Best first. Names are the Internet Archive's `format` values.
FORMAT_PREFERENCE = ["Flac", "VBR MP3", "320Kbps MP3", "256Kbps MP3", "128Kbps MP3", "64Kbps MP3", "Ogg Vorbis"]
FORMAT_EXTENSIONS = {"Flac": ".flac", "Ogg Vorbis": ".ogg"}  # every other format is MP3

FREE_LICENSE = re.compile(r"creativecommons\.org/(licenses|publicdomain)/", re.IGNORECASE)


def _get_json(url: str) -> dict:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=60) as resp:
        return json.load(resp)


def search(query: str, rows: int = 20) -> list[dict]:
    """Return free-licensed netlabel releases that match the query."""
    q = f"({query}) AND collection:netlabels AND mediatype:audio AND licenseurl:*creativecommons*"
    params = [("q", q), ("rows", str(rows)), ("output", "json"), ("sort[]", "downloads desc")]
    params += [("fl[]", f) for f in ("identifier", "title", "creator", "year", "licenseurl")]
    data = _get_json(SEARCH_URL + "?" + urllib.parse.urlencode(params))
    return [d for d in data["response"]["docs"] if FREE_LICENSE.search(d.get("licenseurl", ""))]


def _first(value, default: str = "") -> str:
    """The Internet Archive returns some fields as a string or as a list."""
    if isinstance(value, list):
        value = value[0] if value else default
    return str(value or default).strip()


def safe_name(name: str, fallback: str = "Unknown") -> str:
    name = re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name).strip(" .")
    return name[:150] or fallback


def pick_tracks(files: list[dict]) -> tuple[str | None, list[dict]]:
    """Choose the best audio format the item offers, and its files in track order."""
    by_format: dict[str, list[dict]] = {}
    for f in files:
        by_format.setdefault(f.get("format", ""), []).append(f)
    for fmt in FORMAT_PREFERENCE:
        if fmt in by_format:
            tracks = by_format[fmt]

            def order(f: dict):
                m = re.match(r"\d+", str(f.get("track", "")))
                return (int(m.group()) if m else 10**6, f["name"])

            return fmt, sorted(tracks, key=order)
    return None, []


def plan_download(meta: dict, music_dir: Path) -> tuple[Path, str, list[dict], str]:
    """Work out where an item goes and which files to fetch. Raises ValueError if unsuitable."""
    md = meta.get("metadata") or {}
    if not md:
        raise ValueError("item not found")
    license_url = _first(md.get("licenseurl"))
    if not FREE_LICENSE.search(license_url):
        raise ValueError(f"no Creative Commons or public-domain license (licenseurl={license_url!r})")
    fmt, tracks = pick_tracks(meta.get("files", []))
    if not tracks:
        raise ValueError("no individual audio tracks (it may be offered only as a ZIP)")
    artist = safe_name(_first(md.get("creator"), "Unknown Artist"))
    album = safe_name(_first(md.get("title"), md.get("identifier", "Unknown Album")))
    target = music_dir / "Free" / artist / album
    return target, fmt, tracks, license_url


def download(identifier: str, music_dir: Path) -> Path:
    meta = _get_json(METADATA_URL.format(identifier=urllib.parse.quote(identifier)))
    target, fmt, tracks, license_url = plan_download(meta, music_dir)
    target.mkdir(parents=True, exist_ok=True)
    print(f"{identifier}: {len(tracks)} tracks ({fmt}) -> {target}")
    for t in tracks:
        name = t["name"]
        dest = target / safe_name(Path(name).name)
        if dest.exists() and str(dest.stat().st_size) == str(t.get("size", "")):
            print(f"  skip  {dest.name}")
            continue
        url = DOWNLOAD_URL.format(identifier=identifier, name=urllib.parse.quote(name))
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        tmp = dest.with_suffix(dest.suffix + ".part")
        with urllib.request.urlopen(req, timeout=120) as resp, open(tmp, "wb") as out:
            while chunk := resp.read(1 << 16):
                out.write(chunk)
        tmp.rename(dest)
        print(f"  saved {dest.name}")
    md = meta["metadata"]
    (target / "LICENSE.txt").write_text(
        f"{_first(md.get('title'))} by {_first(md.get('creator'))}\n"
        f"License: {license_url}\n"
        f"Source: https://archive.org/details/{identifier}\n",
        encoding="utf-8",
    )
    return target


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    sub = parser.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search", help="find free-licensed netlabel releases")
    s.add_argument("query")
    s.add_argument("--rows", type=int, default=20)
    g = sub.add_parser("get", help="download one or more releases by identifier")
    g.add_argument("identifiers", nargs="+")
    g.add_argument("--music-dir", default=os.environ.get("MUSIC_DIR", "./music"),
                   help="music library root (default: $MUSIC_DIR or ./music)")
    args = parser.parse_args(argv)

    if args.cmd == "search":
        results = search(args.query, args.rows)
        if not results:
            print("No free-licensed results.")
        for d in results:
            print(f"{d['identifier']:<40} {_first(d.get('creator'))} - {_first(d.get('title'))}"
                  f" ({_first(d.get('year'), '?')})")
        return 0

    failed = 0
    for ident in args.identifiers:
        try:
            download(ident, Path(args.music_dir).expanduser())
        except (ValueError, OSError) as e:
            failed += 1
            print(f"{ident}: skipped, {e}", file=sys.stderr)
    return 1 if failed else 0


if __name__ == "__main__":
    sys.exit(main())
