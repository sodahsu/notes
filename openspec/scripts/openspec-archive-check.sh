#!/usr/bin/env bash
# openspec-archive-check.sh - 檢查是否有 tasks 已全部完成但尚未 archive 的變更提案
set -euo pipefail

if ! command -v openspec >/dev/null 2>&1; then
  echo "openspec CLI not found — skipping archive backlog check"
  exit 0
fi

PYTHON_CMD=""
for candidate in python3 python py; do
  if command -v "$candidate" >/dev/null 2>&1 && "$candidate" --version >/dev/null 2>&1; then
    PYTHON_CMD="$candidate"
    break
  fi
done
if [[ -z "$PYTHON_CMD" ]]; then
  echo "python3 not found — skipping archive backlog check"
  exit 0
fi

openspec list --json 2>/dev/null | "$PYTHON_CMD" -c '
import json
import sys

try:
    payload = json.load(sys.stdin)
except Exception:
    sys.exit(0)

changes = payload.get("changes", [])
complete = [c for c in changes if c.get("status") == "complete"]

if not complete:
    sys.exit(0)

print("⚠ 發現已完成但尚未 archive 的 OpenSpec change：%d 個" % len(complete), file=sys.stderr)
for c in complete:
    print("  - %s (%d/%d tasks)" % (c.get("name", "?"), c.get("completedTasks", 0), c.get("totalTasks", 0)), file=sys.stderr)
print("", file=sys.stderr)
print("請在 PR 合併後執行歸檔：", file=sys.stderr)
for c in complete:
    print("  openspec archive %s" % c.get("name", "?"), file=sys.stderr)
sys.exit(1)
' || exit $?
