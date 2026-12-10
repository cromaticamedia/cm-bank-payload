#!/usr/bin/env bash
#
# Dumps a database into ./backups as a custom-format archive, ready for
# pg_restore.
#
# Usage: pnpm run db:backup <prod|dev>
#
#   prod → DATABASE_PROD_MIGRATE_URL (Supabase session pooler, port 5432).
#          pg_dump holds a single snapshot transaction for the whole run,
#          which the transaction pooler (port 6543) cannot guarantee.
#   dev  → DATABASE_DEV_URL (local Docker Postgres).
#
# Only the "public" schema is dumped. That is where Payload keeps everything;
# Supabase's own schemas (auth, storage, realtime...) depend on roles and
# extensions that do not exist in a vanilla Postgres and would break a restore.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
ENV_FILE="$ROOT_DIR/.env"
BACKUP_DIR="$ROOT_DIR/backups"
LOCAL_HOST_RE='@(localhost|127\.0\.0\.1|0\.0\.0\.0|host\.docker\.internal)[:/]'

fail() {
  echo "✖ $*" >&2
  exit 1
}

# --- Environment argument ----------------------------------------------------

ENVIRONMENT="${1:-}"

case "$ENVIRONMENT" in
  prod)
    URL_KEY="DATABASE_PROD_MIGRATE_URL"
    LABEL="prod (session pooler)"
    ;;
  dev)
    URL_KEY="DATABASE_DEV_URL"
    LABEL="dev (local)"
    ;;
  *)
    fail "Missing or invalid environment: \"$ENVIRONMENT\"
  Usage: pnpm run db:backup <prod|dev>"
    ;;
esac

# --- Load .env -----------------------------------------------------------------

[[ -f "$ENV_FILE" ]] || fail ".env not found at $ENV_FILE"

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

# --- Validate --------------------------------------------------------------------

SOURCE_URL="${!URL_KEY:-}"

[[ -n "$SOURCE_URL" ]] || fail "$URL_KEY is not set in .env"
[[ "$SOURCE_URL" =~ ^postgres(ql)?:// ]] || fail "$URL_KEY is not a Postgres connection string"

if [[ "$ENVIRONMENT" == "prod" && "$SOURCE_URL" =~ :6543/ ]]; then
  fail "$URL_KEY points at the transaction pooler (6543). pg_dump needs the session pooler (5432)."
fi

if [[ "$ENVIRONMENT" == "dev" && ! "$SOURCE_URL" =~ $LOCAL_HOST_RE ]]; then
  fail "$URL_KEY does not point at a local host. Refusing to treat it as dev."
fi

PG_DUMP="${PG_BIN:+$PG_BIN/}pg_dump"
PG_RESTORE="${PG_BIN:+$PG_BIN/}pg_restore"

command -v "$PG_DUMP" >/dev/null 2>&1 \
  || fail "pg_dump not found at \"$PG_DUMP\". Check PG_BIN in .env (brew install postgresql@17)"

# --- Dump ------------------------------------------------------------------------

mkdir -p "$BACKUP_DIR"

TIMESTAMP="$(date +%Y-%m-%d_%H-%M-%S)"
FILE_NAME="backup-${ENVIRONMENT}-${TIMESTAMP}.dump"
OUTPUT_FILE="$BACKUP_DIR/$FILE_NAME"
HOST_INFO="$(echo "$SOURCE_URL" | sed -E 's|.*@([^/?]+)/([^?]+).*|\1/\2|')"

echo "→ Source:  $LABEL → $HOST_INFO"
echo "→ pg_dump: $("$PG_DUMP" --version)"
echo "→ Output:  backups/$FILE_NAME"
echo

export PGCONNECT_TIMEOUT=15

if ! "$PG_DUMP" \
  --dbname="$SOURCE_URL" \
  --format=custom \
  --compress=9 \
  --schema=public \
  --no-owner \
  --no-privileges \
  --no-comments \
  --file="$OUTPUT_FILE"; then
  rm -f "$OUTPUT_FILE"
  echo >&2
  fail "Backup failed. Partial file removed."
fi

if [[ ! -s "$OUTPUT_FILE" ]]; then
  rm -f "$OUTPUT_FILE"
  fail "Backup file is empty. Partial file removed."
fi

SIZE="$(du -h "$OUTPUT_FILE" | cut -f1)"
TABLES="$("$PG_RESTORE" --list "$OUTPUT_FILE" | grep -c "TABLE DATA" || true)"

echo
echo "✔ Backup complete: backups/$FILE_NAME ($SIZE, $TABLES tables with data)"