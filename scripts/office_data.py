#!/usr/bin/env python3
"""Refresh data/office.json from the office status feed, with the committed file as fallback.

  OFFICE_STATUS_ISSUE=<issue number> [GITHUB_TOKEN=...] python3 scripts/office_data.py

The feed is the newest status comment on one issue of this repository: the office keeper posts
its status JSON there as a comment (a marker line, then the JSON), so the board no longer depends
on a Google account. OFFICE_STATUS_URL is still honoured for a plain JSON endpoint.

Rules:
 - The fetch failing, timing out, or returning anything that is not a valid office file leaves
   data/office.json exactly as committed. The build never publishes a blank or invented board.
 - A valid fetch is used only when its as_of is at least as new as the committed one, so an old
   copy of the source can never roll the board backwards.
 - Whatever is used, the page shows the data's own age, so a stale source reads as stale.
A configured feed that cannot be read, or whose payload is not usable, FAILS the build (exit 1).
A build that cannot get today's data must not publish yesterday's file with a fresh build stamp on it:
a board that silently serves an old as_of reads as live and is worse than a board that fails to update.
The committed file is only a starting point for the "never roll backwards" comparison, never a
substitute for a working feed.
"""
import json, os, sys, urllib.request, datetime

PATH = 'data/office.json'
MIN_AGENTS = 13
MARKER = '<!--office-status-->'
REPO = os.environ.get('OFFICE_STATUS_REPO', 'aialfredass/office').strip() or 'aialfredass/office'
COMMENTS_API = ('https://api.github.com/repos/%s/issues/%s/comments'
                '?per_page=100&sort=created&direction=desc')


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
        return errs + ['agents must be a list of at least %d, got %r'
                       % (MIN_AGENTS, type(agents).__name__)]
    for a in agents:
        if not isinstance(a, dict):
            errs.append('an agent entry is not an object')
            continue
        if not a.get('name'):
            errs.append('an agent has no name')
        if a.get('status') not in ('working', 'idle'):
            errs.append('%r has a bad status %r' % (a.get('name'), a.get('status')))
        if a.get('status') == 'working' and not a.get('task'):
            errs.append('%r is working with no task' % (a.get('name'),))
        if a.get('status') == 'idle' and not a.get('line'):
            errs.append('%r is idle with no line' % (a.get('name'),))
    for e in d.get('activity') or []:
        if not isinstance(e, dict) or not e.get('time') or not e.get('text'):
            errs.append('an activity entry is missing time or text')
    try:
        datetime.datetime.fromisoformat(d['as_of'])
    except Exception:
        errs.append('as_of is not ISO 8601')
    return errs


def _fetch_json(url, token):
    """GET one page; return (decoded JSON, the Link header or '')."""
    req = urllib.request.Request(
        url, headers={'Accept': 'application/vnd.github+json', 'User-Agent': 'office-status-build'})
    if token:
        req.add_header('Authorization', 'Bearer ' + token)
    with urllib.request.urlopen(req, timeout=20) as r:
        return json.loads(r.read().decode('utf-8', 'replace')), (r.headers.get('Link') or '')


def _next_page(link):
    """The rel="next" URL from a GitHub Link header, or None on the last page."""
    for part in (link or '').split(','):
        if 'rel="next"' in part:
            a, b = part.find('<'), part.find('>')
            if 0 <= a < b:
                return part[a + 1:b]
    return None


def read_issue(number):
    """The newest status comment on the feed issue: a marker line, then the office JSON.

    The issue-comments endpoint returns the OLDEST comments first and ignores sort/direction,
    so a feed issue with more than one page of comments would hide every new status on page one.
    Page through with the Link header instead, keep every marked comment, and take the greatest
    created_at (ties broken by comment id)."""
    token = os.environ.get('GITHUB_TOKEN', '').strip()
    url = COMMENTS_API % (REPO, number)
    best_key, best_body, pages, seen = None, None, 0, 0
    while url and pages < 100:
        page, link = _fetch_json(url, token)
        if not isinstance(page, list):
            raise ValueError('unexpected comments payload on issue %s' % number)
        for c in page:
            body = (c.get('body') or '').strip()
            if body.startswith(MARKER):
                key = (c.get('created_at') or '', c.get('id') or 0)
                if best_key is None or key > best_key:
                    best_key, best_body = key, body[len(MARKER):].strip()
        seen += len(page)
        pages += 1
        url = _next_page(link)
        if not page:
            break
    if best_body is None:
        raise ValueError('no comment on issue %s carries %s' % (number, MARKER))
    return json.loads(best_body)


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
    issue = os.environ.get('OFFICE_STATUS_ISSUE', '').strip()
    if not url and not issue:
        print('no OFFICE_STATUS_ISSUE or OFFICE_STATUS_URL set: using the committed %s (as of %s)'
              % (PATH, current['as_of_label']))
        return 0

    try:
        if issue:
            fetched = read_issue(issue)
        else:
            with urllib.request.urlopen(url, timeout=20) as r:
                fetched = json.loads(r.read().decode('utf-8', 'replace'))
    except Exception as e:
        print('FATAL: the office status feed could not be read (%s).' % e)
        print('Refusing to build: publishing the committed %s (as of %s) as if it were live '
              'is what made the board serve an eleven-day-old stamp.' % (PATH, current['as_of_label']))
        return 1

    bad = validate(fetched)
    if bad:
        print('FATAL: the fetched office status is not usable: %s' % '; '.join(bad))
        print('Refusing to build rather than publish the committed %s (as of %s) as live.'
              % (PATH, current['as_of_label']))
        return 1

    if as_of(fetched) < as_of(current):
        print('fetched status is older (as of %s) than the committed one (as of %s): keeping the committed file'
              % (fetched['as_of_label'], current['as_of_label']))
        return 0

    with open(PATH, 'w') as f:
        json.dump(fetched, f, indent=2, ensure_ascii=False)
        f.write('\n')
    print('using the office status feed (as of %s)' % fetched['as_of_label'])
    return 0


if __name__ == '__main__':
    sys.exit(main())
