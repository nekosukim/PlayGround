#!/usr/bin/env bash
set -euo pipefail

# Measure the capture setup and browser run for useful infrastructure diagnostics.
timed() { /usr/bin/time -p "$@"; }
PROJECT_DIR="$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"

: "${CAPTURE_URL:?Set CAPTURE_URL to the exact preview URL.}"
: "${CAPTURE_DIR:?Set CAPTURE_DIR to the screenshot output directory.}"
: "${RUNTIME_DIR:?RUNTIME_DIR must point to the installed preview runtime.}"
[[ -f "$RUNTIME_DIR/scripts/default-capture.mjs" ]] || { echo "Capture runtime is missing: $RUNTIME_DIR/scripts/default-capture.mjs" >&2; exit 1; }

# The runtime capture opens CAPTURE_URL unchanged, waits for visible content and loaded fonts,
# captures 1440x900 and 390x844 PNGs, and closes the browser in its finally block.
timed mkdir -p "$CAPTURE_DIR"
export CAPTURE_STRICT=1
export CAPTURE_READY_SELECTOR="${CAPTURE_READY_SELECTOR:-canvas#game}"
timed node "$RUNTIME_DIR/scripts/default-capture.mjs"
