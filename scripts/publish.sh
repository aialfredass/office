#!/usr/bin/env bash
# Publish an office data change.
#
#   scripts/publish.sh "what changed"
#
# Validates data/office.json, commits it, and pushes. The repo's workflow rebuilds
# and redeploys GitHub Pages (on the push, and again every 30 minutes).
# Needs: a clone of this repo, git identity set, and the deploy key that can push.
set -euo pipefail
cd "$(dirname "$0")/.."

python3 - <<'PY'
import json, datetime, sys
d = json.load(open('data/office.json'))
errs = []
if not d.get('as_of') or not d.get('as_of_label'):
    errs.append('as_of and as_of_label are required (they say how old the statuses are)')
agents = d.get('agents') or []
if len(agents) != 13:
    errs.append('expected 13 agents, found %d' % len(agents))
for a in agents:
    if a.get('status') not in ('working', 'idle'):
        errs.append('%r has status %r, must be working or idle' % (a.get('name'), a.get('status')))
    if a.get('status') == 'working' and not a.get('task'):
        errs.append('%r is working but has no task line' % a.get('name'))
    if a.get('status') == 'idle' and not a.get('line'):
        errs.append('%r is idle but has no one-line job' % a.get('name'))
for e in (d.get('activity') or []):
    if not e.get('time') or not e.get('text'):
        errs.append('every activity entry needs a time and text')
try:
    datetime.datetime.fromisoformat(d['as_of'])
except Exception:
    errs.append('as_of must be ISO 8601, e.g. 2026-12-11T19:40:00+08:00')
if errs:
    print('data/office.json NOT published:')
    for e in errs: print('  -', e)
    sys.exit(1)
print('office.json ok: as of %s, %d agents (%d working), %d activity entries'
      % (d['as_of_label'], len(agents), sum(1 for a in agents if a['status'] == 'working'), len(d.get('activity') or [])))
PY

git add data/office.json
if git diff --cached --quiet; then
  echo "office.json is unchanged - nothing to publish (the 30-minute rebuild will still republish it honestly)"
  exit 0
fi
git commit -q -m "${1:-office data update}"
git push -q git@github.com:aialfredass/office.git main:refs/heads/main
echo "pushed; GitHub Actions rebuilds and redeploys Pages"
