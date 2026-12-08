#!/usr/bin/env bash
# Vérifications qualité du projet (typecheck / lint / tests).
# Appelé par les hooks Git et par l'agent après chaque modification.
# Usage: bash scripts/check-quality.sh [--fast] [fichiers...]
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

FAST=0
FILES=()

while [ "$#" -gt 0 ]; do
  case "$1" in
    --fast)
      FAST=1
      shift
      ;;
    -h | --help)
      sed -n '2,4p' "$0"
      exit 0
      ;;
    *)
      FILES+=("$1")
      shift
      ;;
  esac
done

if [ ! -f package.json ]; then
  echo "▸ package.json absent : aucune vérification exécutable pour l'instant."
  exit 0
fi

detect_package_manager() {
  if [ -f pnpm-lock.yaml ]; then
    echo "pnpm"
  elif [ -f yarn.lock ]; then
    echo "yarn"
  elif [ -f bun.lockb ]; then
    echo "bun"
  else
    echo "npm"
  fi
}

PM="$(detect_package_manager)"

has_script() {
  node -e "const s=require('./package.json').scripts||{};process.exit(s['$1']?0:1)" 2>/dev/null
}

# --- Mode ciblé (pre-commit) : uniquement les fichiers stagés, sans script npm ---
if [ "$FAST" -eq 1 ]; then
  if [ "${#FILES[@]}" -eq 0 ]; then
    echo "▸ --fast sans fichier : rien à vérifier."
    exit 0
  fi

  if [ ! -x node_modules/.bin/eslint ]; then
    echo "▸ ESLint non installé : lint ciblé ignoré."
    exit 0
  fi

  if ! compgen -G "eslint.config.*" >/dev/null && [ ! -f .eslintrc ] && [ ! -f .eslintrc.json ] && [ ! -f .eslintrc.js ]; then
    echo "▸ Configuration ESLint absente : lint ciblé ignoré."
    exit 0
  fi

  echo "▶ eslint (${#FILES[@]} fichier(s) stagé(s))"
  node_modules/.bin/eslint "${FILES[@]}"
  exit 0
fi

# --- Mode complet (pre-push / manuel) ---
FAILED=""

run_script() {
  local name="$1"

  if ! has_script "$name"; then
    return 0
  fi

  echo "▶ $PM run $name"
  if ! "$PM" run "$name"; then
    FAILED="${FAILED} ${name}"
  fi
}

run_script typecheck
run_script lint
run_script test

# Repli : TypeScript présent sans script "typecheck" déclaré
if ! has_script typecheck && [ -x node_modules/.bin/tsc ] && [ -f tsconfig.json ]; then
  echo "▶ tsc --noEmit"
  if ! node_modules/.bin/tsc --noEmit; then
    FAILED="${FAILED} tsc"
  fi
fi

if [ -n "$FAILED" ]; then
  echo "✗ Vérifications en échec :${FAILED}"
  exit 1
fi

echo "✓ Vérifications terminées sans échec."
