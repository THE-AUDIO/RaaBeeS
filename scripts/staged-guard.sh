#!/usr/bin/env bash
# Garde-fous sur les fichiers stagés : .env, fichiers lourds, secrets, console.log.
# Appelé par .githooks/pre-commit.
set -euo pipefail

ROOT="$(git rev-parse --show-toplevel)"
cd "$ROOT"

MAX_BYTES=1048576
errors=""

# Motif de secrets connus : identifiants AWS, clés Stripe, clés privées, affectations
# du type api_key|secret|password suivies d'une valeur longue.
SECRET_RE='AKIA[0-9A-Z]{16}|sk_live_[A-Za-z0-9]{10,}|-----BEGIN [A-Z ]*PRIVATE KEY-----|(api[_-]?key|secret|password)[[:space:]]*[:=][[:space:]]*[^A-Za-z0-9]{0,2}[A-Za-z0-9_-]{16,}'

add_error() {
  errors="${errors}"$'\n'"  ✗ $1"
}

add_detail() {
  errors="${errors}"$'\n'"$1"
}

while IFS= read -r file; do
  [ -n "$file" ] || continue

  base="$(basename "$file")"
  case "$base" in
    .env | .env.*)
      case "$base" in
        *.example | *.sample | *.template) ;;
        *) add_error "fichier d'environnement stagé : $file" ;;
      esac
      ;;
  esac

  size="$(git cat-file -s ":$file" 2>/dev/null || echo 0)"
  if [ "$size" -gt "$MAX_BYTES" ]; then
    add_error "fichier volumineux ($size octets > 1 Mo) : $file"
  fi

  added="$(git diff --cached -U0 -- "$file" | grep '^+' | grep -v '^+++' || true)"
  [ -n "$added" ] || continue

  case "$file" in
    *.ts | *.tsx | *.js | *.jsx | *.mjs | *.cjs)
      console_hits="$(printf '%s\n' "$added" | grep -nE 'console\.log\(|debugger' | grep -v 'allow-console-log' || true)"
      if [ -n "$console_hits" ]; then
        add_error "console.log/debugger détecté dans $file"
        add_detail "$(printf '%s\n' "$console_hits" | sed 's/^/      /')"
      fi
      ;;
  esac

  secret_hits="$(printf '%s\n' "$added" | grep -nE "$SECRET_RE" || true)"
  if [ -n "$secret_hits" ]; then
    add_error "secret potentiel dans $file"
    add_detail "$(printf '%s\n' "$secret_hits" | sed 's/^/      /')"
  fi
done < <(git diff --cached --name-only --diff-filter=ACM)

if [ -n "$errors" ]; then
  printf 'Commit bloqué par les garde-fous.%s\n' "$errors"
  printf '\n  Corrige les points ci-dessus. Contournement local : SKIP_HOOKS=1 git commit…\n'
  exit 1
fi
