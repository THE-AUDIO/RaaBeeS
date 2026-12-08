#!/usr/bin/env bash
# Installe (ou réinstalle) les hooks Git versionnés dans .githooks/.
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

if [ ! -d .githooks ]; then
  echo "✗ Dossier .githooks/ introuvable." >&2
  exit 1
fi

chmod +x .githooks/* scripts/*.sh
git config core.hooksPath .githooks

echo "✓ Hooks installés : core.hooksPath = $(git config --get core.hooksPath)"
