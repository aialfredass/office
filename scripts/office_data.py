#!/usr/bin/env python3
"""Refresh data/office.json from the published status source, with the committed file as fallback.

  OFFICE_STATUS_URL=https://... python3 scripts/office_data.py

Rules:
  - The fetch failing, timing out, or returning anything that is not a valid office file leaves
    data/office.json exactly as committed. The build never publishes a blank or invented board.
  - A valid fetch is used only when its as_of is at least as new as the committed one, so an old
    copy of the source can never roll the board backwards.
  - Whatever is used, the page shows the data's own age, so a stale source reads as stale.
Exit status is always 0 unless the committed file itself is broken: a bad fetch must not fail a build.
"""
import csv, io, json, os, sys, urllib.request, datetime

PATH = 'data/office.json'
MIN_AGENTS = 13


def validate(d):
    """Return a list of problems; empty means usable."""
    errs = []
    if not isinstance(d, dict):
        return ['not a JSON object']
    for k in ('as_of', 'as_of_label'):
        if not d.get(k):
            errs.append('missing %s' % k)
    agents = d.get('agents')
    if not isinstance(agents, list) or len(agents) < MIN_AGENTS:
        errs.append('agents must be a list of at least %d, got %r' % (MIN_AGENTS, type(agents).__name__))
        return errs
    for a in agents:
        if not a.get('name'):
            errs.append('an agent has no name')
        if a.get('status') not in ('working', 'idle'):
            errs.append('%r has a bad status %r' % (a.get('name'), a.get('status')))
        if a.get('status') == 'working' and not a.get('task'):
            errs.append('%r is working with no task' % a.get('name'))
        if a.get('status') == 'idle' and not a.get('line'):
            errs.append('%r is idle with no line' % a.get('name'))
    for e in d.get('activity') or []:
        if not e.get('time') or not e.get('text'):
            errs.append('an activity entry is missing time or text')
    try:
        datetime.datetime.fromisoformat(d['as_of'])
    except Exception:
        errs.append('as_of is not ISO 8601')
    return errs


SHEET_CSV = 'https://docs.google.com/spreadsheets/d/%s/gviz/tq?tqx=out:csv&sheet=%s'


def read_sheet(sheet_id):
    """Build the office data from the published sheet: Board (name,status,task,line), Activity (time,text), Meta (key,value)."""
    def rows(tab):
        with urllib.request.urlopen(SHEET_CSV % (sheet_id, tab), timeout=20) as r:
            return list(csv.reader(io.StringIO(r.read().decode('utf-8', 'replace'))))
    meta = {r[0]: r[1] for r in rows('Meta') if len(r) >= 2 and r[0]}
    agents = []
    for r in rows('Board')[1:]:
        if not r or not r[0].strip():
            continue
        r = (r + ['', '', '', ''])[:4]
        agents.append({'name': r[0].strip(), 'status': r[1].strip().lower(),
                       'task': r[2].strip() or None, 'line': r[3].strip() or None})
    activity = [{'time': r[0].strip(), 'text': r[1].strip()}
                for r in rows('Activity')[1:] if len(r) >= 2 and r[0].strip()]
    return {'as_of': meta.get('as_of', ''), 'as_of_label': meta.get('as_of_label', ''),
            'updated_by': meta.get('updated_by', ''), 'agents': agents, 'activity': activity}


def as_of(d):
    try:
        return datetime.datetime.fromisoformat(d['as_of'])
    except Exception:
        return datetime.datetime.min.replace(tzinfo=datetime.timezone.utc)


def main():
    try:
        current = json.load(open(PATH))
    except Exception as e:
        print('FATAL: the committed %s cannot be read (%s); refusing to build' % (PATH, e))
        return 1
    bad = validate(current)
    if bad:
        print('FATAL: the committed %s is not usable: %s' % (PATH, '; '.join(bad)))
        return 1

    url = os.environ.get('OFFICE_STATUS_URL', '').strip()
    sheet = os.environ.get('OFFICE_STATUS_SHEET', '').strip()
    if not url and not sheet:
        print('no OFFICE_STATUS_URL or OFFICE_STATUS_SHEET set: using the committed %s (as of %s)'
              % (PATH, current['as_of_label']))
        return 0

    try:
        if sheet:
            fetched = read_sheet(sheet)
        else:
            with urllib.request.urlopen(url, timeout=20) as r:
                fetched = json.loads(r.read().decode('utf-8', 'replace'))
    except Exception as e:
        print('fetch failed (%s): keeping the committed %s (as of %s)' % (e, PATH, current['as_of_label']))
        return 0

    bad = validate(fetched)
    if bad:
        print('fetched file is not usable (%s): keeping the committed %s (as of %s)'
              % ('; '.join(bad), PATH, current['as_of_label']))
        return 0

    if as_of(fetched) < as_of(current):
        print('fetched file is older (as of %s) than the committed one (as of %s): keeping the committed file'
              % (fetched['as_of_label'], current['as_of_label']))
        return 0

    with open(PATH, 'w') as f:
        json.dump(fetched, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print('using the published status file (as of %s)' % fetched['as_of_label'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
