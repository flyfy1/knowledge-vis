"""Capture anonymous official access; OUTPUT_DIR may redirect all emitted evidence."""
import datetime
import json
import os
from pathlib import Path
import urllib.error
import urllib.request

OUT = Path(os.environ.get('OUTPUT_DIR', Path(__file__).parent / 'evidence'))
OUT.mkdir(parents=True, exist_ok=True)
SLUG = 'read-n-characters-given-read4-ii-call-multiple-times'
URL = f'https://leetcode.com/problems/{SLUG}/'
QUERY = '''query questionData($titleSlug: String!) {
  question(titleSlug: $titleSlug) {
    questionId questionFrontendId title titleSlug isPaidOnly difficulty
    content translatedContent exampleTestcases sampleTestCase metaData
    codeSnippets { lang langSlug code }
  }
}'''
request_body = {'query': QUERY, 'variables': {'titleSlug': SLUG}}
(OUT / 'graphql-request.json').write_text(json.dumps(request_body, indent=2) + '\n')
summary = {'capturedAt': datetime.datetime.now(datetime.timezone.utc).isoformat(),
           'officialUrl': URL, 'access': 'Anonymous public requests, no cookies or credentials',
           'requests': []}
for name, url, body in [('official-page', URL, None),
                        ('graphql', 'https://leetcode.com/graphql/', json.dumps(request_body).encode())]:
    req = urllib.request.Request(url, data=body, headers={
        'User-Agent': 'Mozilla/5.0', **({'Content-Type': 'application/json'} if body else {})})
    record = {'name': name, 'url': url}
    try:
        with urllib.request.urlopen(req, timeout=30) as response:
            data = response.read()
            record.update(status=response.status, finalUrl=response.url)
    except urllib.error.HTTPError as exc:
        data = exc.read()
        record.update(status=exc.code, error=str(exc))
    except Exception as exc:
        data = b''
        record.update(error=str(exc))
    filename = name + ('.json' if name == 'graphql' else '.html')
    (OUT / filename).write_bytes(data)
    record['bodyFile'] = filename
    summary['requests'].append(record)
    if name == 'graphql' and record.get('status') == 200:
        question = json.loads(data).get('data', {}).get('question')
        if question:
            summary['observed'] = {key: question.get(key) for key in
                ['questionFrontendId', 'isPaidOnly', 'difficulty', 'content', 'translatedContent', 'codeSnippets']}
            summary['contractAccessible'] = bool(question.get('content') and question.get('codeSnippets'))
(OUT / 'access-summary.json').write_text(json.dumps(summary, indent=2) + '\n')
print(json.dumps(summary, indent=2))
