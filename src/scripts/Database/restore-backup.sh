#!/usr/bin/env bash
#
# Restores a custom-format dump from ./backups into a database.
#
# Usage: pnpm run db:restore <backup-file.dump> <dev|prod>
#
#   <backup-file.dump>  File name inside ./backups, or a path to the file.
#   dev   → DATABASE_DEV_URL (local Docker Postgres).
#   prod  → DATABASE_PROD_MIGRATE_URL (Supabase session pooler, port 5432).
#           Takes an automatic backup of prod first and asks for confirmation.
#
# The restore replaces the objects contained in the dump (--clean) inside a
# single transaction: if anything fails, the target is left untouched.
# Only the "public" schema is touched.

set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/../../.." && pwd)"
ENV_FILE="$ROOT_DIR/.env"
BACKUP_DIR="$ROOT_DIR/backups"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
LOCAL_HOST_RE='@(localhost|127\.0\.0\.1|0\.0\.0\.0|host\.docker\.internal)[:/]'
PROD_CONFIRMATION="RESTORE PROD"

fail() {
  echo "✖ $*" >&2
  exit 1
}

usage() {
  fail "$1
  Usage: pnpm run db:restore <backup-file.dump> <dev|prod>
  Available backups:
$(ls -1t "$BACKUP_DIR"/*.dump 2>/dev/null | xargs -n1 basename 2>/dev/null | sed 's/^/    /' || echo '    (none)')"
}

# --- Arguments -----------------------------------------------------------------

BACKUP_ARG="${1:-}"
TARGET="${2:-}"

[[ -n "$BACKUP_ARG" ]] || usage "Missing backup file."

case "$TARGET" in
  dev)
    URL_KEY="DATABASE_DEV_URL"
    LABEL="dev (local)"
    ;;
  prod)
    URL_KEY="DATABASE_PROD_MIGRATE_URL"
    LABEL="prod (session pooler)"
    ;;
  *)
    usage "Missing or invalid target: \"$TARGET\""
    ;;
esac

# Accept a bare file name (looked up in ./backups) or a path.
if [[ -f "$BACKUP_ARG" ]]; then
  BACKUP_FILE="$(cd "$(dirname "$BACKUP_ARG")" && pwd)/$(basename "$BACKUP_ARG")"
elif [[ -f "$BACKUP_DIR/$BACKUP_ARG" ]]; then
  BACKUP_FILE="$BACKUP_DIR/$BACKUP_ARG"
else
  usage "Backup file not found: \"$BACKUP_ARG\""
fi

# --- Load .env -------------------------------------------------------------------

[[ -f "$ENV_FILE" ]] || fail ".env not found at $ENV_FILE"

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

# --- Validate ----------------------------------------------------------------------

TARGET_URL="${!URL_KEY:-}"

[[ -n "$TARGET_URL" ]] || fail "$URL_KEY is not set in .env"
[[ "$TARGET_URL" =~ ^postgres(ql)?:// ]] || fail "$URL_KEY is not a Postgres connection string"

if [[ "$TARGET" == "prod" && "$TARGET_URL" =~ :6543/ ]]; then
  fail "$URL_KEY points at the transaction pooler (6543). pg_restore needs the session pooler (5432)."
fi

if [[ "$TARGET" == "dev" && ! "$TARGET_URL" =~ $LOCAL_HOST_RE ]]; then
  fail "$URL_KEY does not point at a local host. Refusing to treat it as dev."
fi

PG_RESTORE="${PG_BIN:+$PG_BIN/}pg_restore"
PSQL="${PG_BIN:+$PG_BIN/}psql"

command -v "$PG_RESTORE" >/dev/null 2>&1 \
  || fail "pg_restore not found at \"$PG_RESTORE\". Check PG_BIN in .env (brew install postgresql@17)"
command -v "$PSQL" >/dev/null 2>&1 \
  || fail "psql not found at \"$PSQL\". Check PG_BIN in .env"

"$PG_RESTORE" --list "$BACKUP_FILE" >/dev/null 2>&1 \
  || fail "$(basename "$BACKUP_FILE") is not a valid custom-format dump."

export PGCONNECT_TIMEOUT=15

"$PSQL" "$TARGET_URL" -tAc "select 1" >/dev/null 2>&1 \
  || fail "Cannot connect to $LABEL. Is the database running?"

HOST_INFO="$(echo "$TARGET_URL" | sed -E 's|.*@([^/?]+)/([^?]+).*|\1/\2|')"
DUMP_TABLES="$("$PG_RESTORE" --list "$BACKUP_FILE" | grep -c "TABLE DATA" || true)"

echo "→ Backup:  $(basename "$BACKUP_FILE") ($(du -h "$BACKUP_FILE" | cut -f1), $DUMP_TABLES tables with data)"
echo "→ Target:  $LABEL → $HOST_INFO"
echo "→ Restore: $("$PG_RESTORE" --version)"
echo

# --- Prod safeguards ---------------------------------------------------------------

if [[ "$TARGET" == "prod" ]]; then
  [[ -t 0 ]] || fail "Restoring to prod requires an interactive terminal."

  echo "⚠ This will REPLACE the data in production."
  echo "  A backup of the current prod database is taken first."
  echo
  read -r -p "  Type \"$PROD_CONFIRMATION\" to continue: " ANSWER
  [[ "$ANSWER" == "$PROD_CONFIRMATION" ]] || fail "Confirmation did not match. Nothing was changed."
  echo

  echo "→ Taking a safety backup of prod..."
  bash "$SCRIPT_DIR/generate-backup.sh" prod || fail "Safety backup failed. Nothing was changed."
  echo
fi

# --- Restore -------------------------------------------------------------------------

# Drop the "SCHEMA public" entry from the restore list: --clean would otherwise
# try to drop and recreate the schema itself, which fails on Supabase (other
# objects depend on it) and is unnecessary everywhere else.
LIST_FILE="$(mktemp)"
trap 'rm -f "$LIST_FILE"' EXIT

"$PG_RESTORE" --list "$BACKUP_FILE" | grep -v -E '[0-9]+ SCHEMA - public ' > "$LIST_FILE"

echo "→ Restoring..."

if ! "$PG_RESTORE" \
  --dbname="$TARGET_URL" \
  --use-list="$LIST_FILE" \
  --clean \
  --if-exists \
  --no-owner \
  --no-privileges \
  --single-transaction \
  --exit-on-error \
  "$BACKUP_FILE"; then
  echo >&2
  fail "Restore failed. The transaction was rolled back, $LABEL is unchanged."
fi

RESTORED_TABLES="$("$PSQL" "$TARGET_URL" -tAc \
  "select count(*) from information_schema.tables where table_schema = 'public' and table_type = 'BASE TABLE'")"

echo
echo "✔ Restore complete: $(basename "$BACKUP_FILE") → $LABEL ($RESTORED_TABLES tables in public)"