# Personal music stack

Listen to your own music without a subscription. Everything here is free and open source,
and it runs on your own computer (or a home server or NAS):

| Piece | What it does |
| --- | --- |
| [Navidrome](https://www.navidrome.org) | Indexes your music folder and plays it in a web app. Covers search, playlists, favorites, shuffle, play history and browsing by artist and album. Works with dozens of phone and desktop apps through the Subsonic API. |
| [BandcampSync](https://github.com/meeb/bandcampsync) | Downloads every album you've bought on Bandcamp (FLAC by default) into your library, then checks for new purchases once a day. |
| `scripts/free_music.py` | Searches the Internet Archive's netlabel collection for Creative Commons music and downloads releases into your library, each with its license. |
| `playlists/*.nsp` | Smart playlists that keep themselves up to date: Recently Played, Most Played, Favorites, Recently Added, Bandcamp Purchases and Rediscover. |

```
                    ┌───────────────────────────── MUSIC_DIR ─────────────────────────────┐
your own files ───▶ │ Local/                                                              │
BandcampSync ─────▶ │ Bandcamp/<Artist>/<Album>/                                          │ ──▶ Navidrome ──▶ browser, phone and desktop apps
free_music.py ────▶ │ Free/<Artist>/<Album>/  (+ LICENSE.txt)                             │      :4533           (Subsonic API)
setup.sh ─────────▶ │ Playlists/*.nsp                                                     │
                    └─────────────────────────────────────────────────────────────────────┘
```

## Requirements

- Docker with Docker Compose
- Python 3.9 or later (only for `free_music.py`; standard library only)

## Setup

1. Run the setup script. The first run creates `.env` and stops.

   ```bash
   ./scripts/setup.sh
   ```

2. Edit `.env`. Set `MUSIC_DIR` to where your library should live, and set `PUID`/`PGID`
   to the output of `id -u` and `id -g`.
3. Run the setup script again. It creates `Local/`, `Bandcamp/`, `Free/` and `Playlists/`
   under `MUSIC_DIR`.

   ```bash
   ./scripts/setup.sh
   ```

4. Copy or move your existing music into `MUSIC_DIR/Local/`. Navidrome reads tags, not
   folder names, so any layout works. Well-tagged files give the best artist and album
   pages; [beets](https://beets.io) or [MusicBrainz Picard](https://picard.musicbrainz.org)
   can fix tags in bulk.
5. Add your Bandcamp cookies (next section).
6. Start everything:

   ```bash
   docker compose up -d
   ```

   If you haven't saved the cookie file yet, start only Navidrome for now
   (`docker compose up -d navidrome`). Without the file, BandcampSync exits and
   restarts in a loop.

7. Open <http://localhost:4533> and create the admin account. The first scan starts on
   its own. Smart playlists appear once that scan finishes.

## Bandcamp purchases

Bandcamp puts a CAPTCHA on its login form, so BandcampSync signs in with your browser's
session cookie instead of your password.

1. Log in at <https://bandcamp.com> in your browser.
2. Open the developer tools (F12), go to the **Network** tab and reload the page.
3. Click the first request (`bandcamp.com`). Under **Request Headers**, copy the full
   value of `Cookie`.
4. Save that value as a single line in `config/bandcampsync/cookies.txt`.

**Keep that file private.** Anyone who has it can use your Bandcamp account.
`.gitignore` already keeps it out of git. The cookie expires eventually; when downloads
stop, check `docker compose logs bandcampsync` and save a fresh cookie.

BandcampSync syncs as soon as the container starts, then once a day at
`BANDCAMP_SYNC_HOUR`. It skips anything already downloaded, so you can delete or move
albums without getting duplicates. To run a sync now:

```bash
docker compose restart bandcampsync
```

Albums tagged "name your price" also count. Download one for $0 and it joins your
collection, so the next sync fetches it too.

## Free, legal music

The Internet Archive hosts tens of thousands of netlabel releases under Creative Commons
licenses. The script only offers items whose license is Creative Commons or public domain.

```bash
python3 scripts/free_music.py search "ambient"
```

```bash
python3 scripts/free_music.py get <identifier> --music-dir /path/to/MUSIC_DIR
```

It downloads the best format the item offers (FLAC, then MP3, then Ogg). Some older
releases are offered only as a ZIP, and the script skips those with a message.
Many CC licenses are "non-commercial" or "no derivatives", which is fine for personal
listening; each album's `LICENSE.txt` says which one applies.

Other free, legal sources you can download from by hand into `MUSIC_DIR/Free/`:
[Free Music Archive](https://freemusicarchive.org), [Jamendo](https://www.jamendo.com),
[ccMixter](https://ccmixter.org) and, for public-domain classical recordings,
[Musopen](https://musopen.org).

## Where each feature lives

| Feature | How |
| --- | --- |
| Organization by artist and album | Navidrome builds artist and album pages from the files' tags, with cover art from `cover.jpg` or embedded art. |
| Search | The search box in Navidrome (or in any app) searches titles, artists and albums across all three sources. |
| Favorites | Star a track, album or artist. The **Favorites** smart playlist collects starred tracks. |
| Playlists | Create them in the web app or any client. Smart playlists live in `playlists/`; edit them there and run `setup.sh` again to copy them in. |
| Shuffle | Shuffle any album, playlist or artist from the player. The **Rediscover** playlist is a daily random mix of tracks you haven't played lately. |
| Listening history | Navidrome records every play. **Recently Played** and **Most Played** show it. For long-term stats and recommendations, link a free [ListenBrainz](https://listenbrainz.org) account under *Personal → ListenBrainz* in Navidrome. |

## Apps

Any Subsonic-compatible app can connect to `http://<your-computer's-ip>:4533` with your
Navidrome username and password. Open-source picks:

- **Desktop (Windows, macOS, Linux):** [Feishin](https://github.com/jeffvli/feishin). It also has a visual editor for smart playlists.
- **Android:** [Tempo](https://github.com/CappielloAntonio/tempo).
- **iPhone/iPad:** [Amperfy](https://github.com/BLeeEZ/amperfy).

Most of these can download albums for offline listening. To listen away from home, use a
private network such as [Tailscale](https://tailscale.com) instead of opening port 4533 to
the internet.

## Files

```
docker-compose.yml        Navidrome and BandcampSync
.env.example              settings to copy into .env
scripts/setup.sh          creates folders, installs smart playlists, checks the cookie file
scripts/free_music.py     Internet Archive search and download
playlists/*.nsp           smart playlist definitions
config/bandcampsync/      cookies.txt goes here (ignored by git)
tests/                    python3 -m unittest discover -s tests
```
