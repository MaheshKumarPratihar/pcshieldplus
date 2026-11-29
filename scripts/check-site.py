"""Verify real PHP routes, filters, escaping, product sources and local references."""
from html.parser import HTMLParser
from urllib.request import urlopen
from urllib.error import HTTPError
from urllib.parse import urljoin, urlsplit
import sys

base = sys.argv[1] if len(sys.argv) > 1 else 'http://127.0.0.1:3107'
references = set()
class Links(HTMLParser):
    def handle_starttag(self, tag, attrs):
        for key, value in attrs:
            if key in ['href', 'src'] and value:
                references.add(urljoin(self.url, value).split('#')[0])

def get(path, status=200):
    try:
        with urlopen(base + path, timeout=20) as response:
            assert response.status == status, (path, response.status)
            body = response.read()
            assert b'<?php' not in body, path
            return body.decode() if 'text/' in response.headers.get('Content-Type', '') else ''
    except HTTPError as error:
        assert error.code == status, (path, error.code)
        return ''

routes = ['/', '/products/', '/compare/', '/shortlist/', '/guides/', '/about/', '/contact/', '/privacy/', '/terms/']
ids = ['bitdefender-total', 'mcafee-total', 'eset-essential', 'avg-internet', 'bitdefender-mac', 'eset-premium']
routes += ['/product/?id=' + value for value in ids]
routes += ['/guide/?id=' + value for value in ['before-you-choose', 'activation-checklist', 'understanding-plans']]
routes += ['/compare/?ids=bitdefender-total,eset-essential,bitdefender-mac']
for route in routes:
    body = get(route)
    assert 'pcshieldplus' in body, route
    parser = Links(); parser.url = base + route; parser.feed(body)
for url in references:
    if urlsplit(url).netloc == urlsplit(base).netloc:
        get(url.removeprefix(base))
assert get('/products/?brand=AVG').count('data-product=') == 1
assert get('/products/?platform=macOS').count('data-product=') == 6
assert get('/products/?platform=iOS').count('data-product=') == 2
assert get('/products/?q=nonexistent').count('data-product=') == 0
assert 'No matches this time' in get('/products/?q=nonexistent')
assert get('/products/?q%5B%5D=test').count('data-product=') == 6
assert '<script>alert(1)</script>' not in get('/products/?q=%3Cscript%3Ealert(1)%3C/script%3E')
for path in ['/not-a-page/', '/app/data.php', '/product/?id=not-a-product', '/guide/?id=missing']:
    get(path, 404)
get('/.env', 403)
print(f'PASS: {len(routes)} page scenarios, {len(references)} references, catalogue filters, malformed input, escaping and private paths.')
