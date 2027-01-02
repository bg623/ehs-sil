// This test must never access the real bucket or production URLs.
import test from 'node:test';
import { strict as assert } from 'node:assert';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const check = String.raw`
import importlib.util
import io
import tempfile
from pathlib import Path
from email.message import Message
from unittest.mock import patch

spec = importlib.util.spec_from_file_location('release', 'scripts/oss-release-28c85d8.py')
app = importlib.util.module_from_spec(spec)
spec.loader.exec_module(app)

def forbidden(*args, **kwargs):
    raise AssertionError('No real CLI or HTTP calls allowed in tests')

app.oss = forbidden
app.urlopen = forbidden
files = app.release_bytes()
assert len(files) == 17
assert list(files)[-1] == 'index.html'
assert all(path == 'index.html' or path.startswith(('articles/', 'tools/', 'js/', 'css/', 'data/')) for path in files)
previous = {key: ('old-' + key).encode() for key, old, _ in app.MANIFEST if old}
assert len(previous) == 15
assert set(files)-set(previous) == {'js/field-finder.js','css/field-finder.css'}
app.MANIFEST = tuple((k, app.blob_id(previous.get(k)), new) for k, _, new in app.MANIFEST)

class FakeStorage:
    def __init__(self):
        self.items = previous.copy()
        self.writes = []
        self.failure = None
        self.during = None

    def read(self, key, phase):
        if self.during == key and phase == 'recheck':
            self.items[key] = b'changed-by-editor'
        return self.items.get(key)

    def write(self, key, data, restoring=False):
        assert key in files
        self.items[key] = data
        self.writes.append(key)
        if not restoring and key == self.failure:
            raise RuntimeError('interrupted')

def expect_stop(storage, reason):
    try:
        app.publish(storage, files, write=True)
    except RuntimeError as err:
        assert reason in str(err), err
        return
    raise AssertionError('Expected an early stop')

with tempfile.TemporaryDirectory() as work:
    try:
        app.Storage('unapproved/path', Path(work))
        raise AssertionError('Unexpected bucket path')
    except ValueError:
        pass

s = FakeStorage()
app.publish(s, files)
assert not s.writes
s.items['index.html'] = b'drift'
expect_stop(s, 'Nothing written')
assert not s.writes

s = FakeStorage()
s.during = 'tools/index.html'
expect_stop(s, 'Concurrent change')
assert s.items['tools/index.html'] == b'changed-by-editor'
assert all(s.items[k] == v for k,v in previous.items() if k != s.during)

s = FakeStorage()
s.failure = 'index.html'
expect_stop(s, 'interrupted')
assert all(s.items[k] == v for k,v in previous.items())
s.failure = None
s.writes.clear()
app.publish(s, files, write=True)
assert s.items == files
assert len(s.writes) == len(previous) and s.writes[-1] == 'index.html'
s.writes.clear()
app.publish(s, files, write=True)
assert not s.writes

class Response(io.BytesIO):
    status = 200

def response(req, timeout):
    key = req.full_url.split(app.ORIGIN)[1].split('?')[0] or 'index.html'
    obj = Response(files[key])
    obj.headers = Message()
    obj.headers['Content-Type'] = app.MIME[Path(key).suffix] + '; charset=utf-8'
    return obj

with patch.object(app, 'urlopen', response):
    app.public_check(files)
`;

test('Release 28c85d8 verifies its exact source, refuses drift, restores old content and resumes with the home page last', () => {
    const run = spawnSync('python3', ['-B', '-c', check], {
        cwd: fileURLToPath(new URL('../', import.meta.url)), encoding:'utf-8', timeout:30000
    });
    assert.equal(run.status, 0, run.stderr || run.error?.message);
    assert.match(run.stdout, /Public URLs verified: 26 \/ 26/);
});
