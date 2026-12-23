#!/usr/bin/env python3
"""`python3 -m http.server` with one difference: error responses carry Cache-Control: no-store.

Serves knowledge.integ.life on the Pi (system unit visual-site.service). Without the header Cloudflare gives a 404
for a script max-age=14400, so one request during a deploy kept a page broken for hours. Every other response is the
stock one.

    file_server.py PORT --bind ADDRESS --directory DIR

Install on the Pi (outside the served directory; not done by deploy-pi.py):
    sudo install -D -m 644 file_server.py /usr/local/lib/visual-site/file_server.py
    ExecStart=/usr/bin/python3 /usr/local/lib/visual-site/file_server.py 18513 --bind 127.0.0.1 --directory <site dir>
    sudo systemctl daemon-reload && sudo systemctl restart visual-site.service
"""
import argparse
import functools
import http.server


class Handler(http.server.SimpleHTTPRequestHandler):
    error = False

    def send_error(self, *args, **kwargs):
        self.error = True
        try:
            super().send_error(*args, **kwargs)
        finally:
            self.error = False

    def end_headers(self):
        if self.error:
            self.send_header('Cache-Control', 'no-store')
        super().end_headers()


def main():
    parser = argparse.ArgumentParser(description=__doc__.splitlines()[0])
    parser.add_argument('port', type=int)
    parser.add_argument('--bind', required=True)
    parser.add_argument('--directory', required=True)
    args = parser.parse_args()
    handler = functools.partial(Handler, directory=args.directory)
    with http.server.ThreadingHTTPServer((args.bind, args.port), handler) as server:
        print('Serving %s on %s port %d' % (args.directory, args.bind, args.port), flush=True)
        server.serve_forever()


if __name__ == '__main__':
    main()
