#!/usr/bin/env bash
# Open the prep site in the default browser.
set -euo pipefail

file="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)/index.html"

if grep -qi microsoft /proc/version 2>/dev/null; then
  # WSL: hand the Windows path to the Windows default browser
  explorer.exe "$(wslpath -w "$file")" || true   # explorer.exe exits 1 even on success
elif command -v xdg-open >/dev/null; then
  xdg-open "$file" >/dev/null 2>&1 &
elif command -v open >/dev/null; then
  open "$file"
else
  echo "No browser opener found. Open manually: $file" >&2
  exit 1
fi
