#!/bin/sh
# Runs the content check for all six worlds at the same time.
cd "$(dirname "$0")/.." || exit 1
pids=""; for w in m e h t g f; do node tools/test-content.mjs $w > "tools/.out-$w" 2>&1 & pids="$pids $!"; done
rc=0; for p in $pids; do wait "$p" || rc=1; done
cat tools/.out-*; rm -f tools/.out-*; exit $rc
