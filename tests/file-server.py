#!/usr/bin/env python3
"""deploy/file_server.py: errors are not cacheable, every other response keeps the stock headers.

    python3 tests/file-server.py [PORT]      # default: any free port
"""
import http.client
import pathlib
import socket
import subprocess
import sys
import tempfile
import time

ROOT = pathlib.Path(__file__).resolve().parents[1]


def free_port():
    with socket.socket() as s:
        s.bind(('127.0.0.1', 0))
        return s.getsockname()[1]


def fetch(port, method, path, headers={}):
    connection = http.client.HTTPConnection('127.0.0.1', port, timeout=5)
    connection.request(method, path, headers=headers)
    response = connection.getresponse()
    response.read()
    connection.close()
    return response


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else free_port()
    with socket.socket() as s:  # fails when somebody else holds the port
        s.setsockopt(socket.SOL_SOCKET, socket.SO_REUSEADDR, 1)
        s.bind(('127.0.0.1', port))
    with tempfile.TemporaryDirectory(prefix='file-server-test-') as directory:
        pathlib.Path(directory, 'a').mkdir()
        pathlib.Path(directory, 'a', 'index.html').write_text('<p>a</p>')
        server = subprocess.Popen([sys.executable, str(ROOT / 'deploy' / 'file_server.py'), str(port), '--bind', '127.0.0.1',
                                   '--directory', directory], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
        try:
            for _ in range(50):
                try:
                    fetch(port, 'GET', '/')
                    break
                except OSError:
                    time.sleep(0.1)
            future = {'If-Modified-Since': 'Fri, 01 Jan 2100 00:00:00 GMT'}
            for method, path, headers, status in [('GET', '/missing.js', {}, 404), ('HEAD', '/missing.js', {}, 404),
                                                  ('POST', '/a/', {}, 501), ('GET', '/a/', {}, 200), ('HEAD', '/a/', {}, 200),
                                                  ('GET', '/a', {}, 301), ('GET', '/a/index.html', future, 304)]:
                response = fetch(port, method, path, headers)
                wanted = 'no-store' if status >= 400 else None
                assert (response.status, response.getheader('Cache-Control')) == (status, wanted), \
                    (method, path, response.status, response.getheader('Cache-Control'))
                if status == 200:
                    assert response.getheader('Content-Type') == 'text/html' and response.getheader('Last-Modified')
        finally:
            server.terminate()
            server.wait()
    print('file-server: ok')


if __name__ == '__main__':
    main()
