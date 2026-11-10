#!/usr/bin/env sh
# One-time setup: creates the library folders, installs the smart playlists,
# and checks that the Bandcamp cookies file is in place.
set -eu
cd "$(dirname "$0")/.."

if [ ! -f .env ]; then
  cp .env.example .env
  echo "Created .env. Edit MUSIC_DIR (and PUID/PGID/TZ), then run this script again."
  exit 1
fi
# shellcheck disable=SC1091
. ./.env
: "${MUSIC_DIR:?MUSIC_DIR is not set in .env}"

mkdir -p "$MUSIC_DIR/Local" "$MUSIC_DIR/Bandcamp" "$MUSIC_DIR/Free" "$MUSIC_DIR/Playlists" \
         data/navidrome config/bandcampsync
cp playlists/*.nsp "$MUSIC_DIR/Playlists/"
echo "Library folders ready under $MUSIC_DIR; smart playlists copied to $MUSIC_DIR/Playlists."

if [ -s config/bandcampsync/cookies.txt ]; then
  echo "Bandcamp cookies found. Next: docker compose up -d"
else
  echo "Missing config/bandcampsync/cookies.txt: see 'Bandcamp purchases' in README.md."
  echo "Until it exists, start only Navidrome: docker compose up -d navidrome"
  echo "(bandcampsync exits and restarts in a loop without it)."
fi
echo "Then open http://localhost:${NAVIDROME_PORT:-4533}"
