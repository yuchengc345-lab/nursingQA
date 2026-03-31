#!/usr/bin/env bash
set -euo pipefail

ROOT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

ensure_env_file() {
  local dir="$1"
  if [[ ! -f "$ROOT_DIR/$dir/.env" ]]; then
    cp "$ROOT_DIR/$dir/.env.example" "$ROOT_DIR/$dir/.env"
    echo "[setup] created $dir/.env from .env.example"
  fi
}

ensure_dependencies() {
  local dir="$1"
  if [[ ! -d "$ROOT_DIR/$dir/node_modules" ]]; then
    echo "[setup] installing dependencies for $dir..."
    (cd "$ROOT_DIR/$dir" && npm install)
  fi
}

ensure_env_file backend
ensure_env_file frontend

ensure_dependencies backend
ensure_dependencies frontend

echo "[run] starting backend on http://localhost:3001"
(cd "$ROOT_DIR/backend" && npm run dev) &
BACKEND_PID=$!

echo "[run] starting frontend on http://localhost:5173"
(cd "$ROOT_DIR/frontend" && npm run dev) &
FRONTEND_PID=$!

cleanup() {
  echo ""
  echo "[stop] shutting down services..."
  kill "$BACKEND_PID" "$FRONTEND_PID" >/dev/null 2>&1 || true
}

trap cleanup EXIT INT TERM

wait -n "$BACKEND_PID" "$FRONTEND_PID"
