#!/usr/bin/env bash
set -euo pipefail

# Measure every external setup/build/serve command for startup diagnostics.
timed() { /usr/bin/time -p "$@"; }
PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"

PORT="${PORT:-3000}"
[[ "$PORT" =~ ^[0-9]+$ ]] && (( PORT >= 1 && PORT <= 65535 )) || { echo "PORT must be an integer from 1 to 65535." >&2; exit 1; }

if [[ -f package.json ]]; then
  timed npm install
fi

[[ -f public/index.html ]] || { echo "Missing public/index.html; cannot build static output." >&2; exit 1; }
DIST_DIR="$PROJECT_DIR/dist"
timed rm -rf "$DIST_DIR"
timed mkdir -p "$DIST_DIR"
timed cp -a public/. "$DIST_DIR/"
[[ -f "$DIST_DIR/index.html" ]] || { echo "Static build did not produce dist/index.html." >&2; exit 1; }

WEB_DIR="${OPENCODE_WEB_DIR:-/home/runner/work/_temp/omgithub-web}"
METADATA="$WEB_DIR/deployment-output.json"
timed mkdir -p "$WEB_DIR"
timed node -e 'const fs=require("node:fs"); const path=require("node:path"); const file=process.argv[1], project=process.argv[2], directory=process.argv[3], temporary=file+".tmp"; fs.writeFileSync(temporary, JSON.stringify({project,directory})+"\n"); fs.renameSync(temporary,file)' "$METADATA" "$PROJECT_DIR" "$DIST_DIR"

# Python's standard-library server serves the built directory and stays in the foreground.
timed python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIST_DIR"
