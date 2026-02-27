#!/bin/bash
# Prompt Cache Hook - Triggers context classification every N prompts
# Returns exit code 0 (true) when classification should run

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
STATE_FILE="$SCRIPT_DIR/.prompt-state"
LOCK_DIR="$SCRIPT_DIR/.prompt-lock.d"

# Classification interval
INTERVAL=3

# Initialize state file if missing
if [ ! -f "$STATE_FILE" ]; then
    echo "0" > "$STATE_FILE"
fi

# Atomic increment using directory locking (portable)
acquire_lock() {
    local max_wait=5
    local waited=0
    while ! mkdir "$LOCK_DIR" 2>/dev/null; do
        sleep 0.1
        waited=$((waited + 1))
        if [ $waited -gt $((max_wait * 10)) ]; then
            # Stale lock, force remove
            rm -rf "$LOCK_DIR"
        fi
    done
}

release_lock() {
    rm -rf "$LOCK_DIR"
}

# Acquire lock
acquire_lock

# Read and increment counter
COUNT=$(cat "$STATE_FILE" 2>/dev/null || echo "0")
COUNT=$((COUNT + 1))
echo "$COUNT" > "$STATE_FILE"

# Release lock
release_lock

# Return true (exit 0) every INTERVAL prompts
if [ $((COUNT % INTERVAL)) -eq 0 ]; then
    exit 0
else
    exit 1
fi
