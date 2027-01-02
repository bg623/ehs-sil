"""One-off static release of EHS-SIL PR 42. Run from an authenticated Cloud Shell.

Default is read-only. --publish writes only the allowlist. It never removes
objects, touches bucket configuration, or reads or exports account credentials.
"""
import argparse
import concurrent.futures
import hashlib
import os
from pathlib import Path
import re
import subprocess
import tempfile
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[1]
ORIGIN = "https://ehs-sil.com/"
ENDPOINT = "oss-cn-hangzhou.aliyuncs.com"
MIME = {".json": "application/json", ".js": "text/javascript", ".mjs": "text/javascript",
        ".css": "text/css", ".html": "text/html"}

# Relative object key, original and approved Git blob IDs. Empty = new object.
# Source commits 6cb3915db6b6ebaabd0ba52ecf6ed541d19427fe -> 28c85d8adabba2551abf9a0c94ddb3eae410c50b
MANIFEST = (
    ("data/regulations.json", "689f84455bb4cb7ccce3b41d1da11d0ce8a8173e", "f0a6c006b1b6c264594b575ade962f8c4987ad03"),
    ("data/training-matrix/catalog-v0.3.json", "b0d45bcfbb3571ac1be052d3754297ce902d1ba2", "c1e63863b354e0a608196c649a5e97426980d21e"),
    ("css/field-finder.css", "", "5f8c52bdb56df18f79703ca4cb577f51f98be75a"),
    ("js/field-finder.js", "", "1d6d43dfd3f1fa1738f9bc67bbbec28f9a404bc3"),
    ("js/training-matrix-engine.mjs", "96c21fc2e82b320c126baa559568d42daaf89886", "719b00065dff9bcf9a54cc843f9a69932ba34cb3"),
    ("js/training-matrix-export.mjs", "4eebd40d32e5070fabf2941427dd8fc001007580", "6800d2a5d8196434930e4fc8201c45614a0be426"),
    ("js/training-matrix-app.mjs", "02d94777b17341a82458fc3f1f36fde0cfbb588a", "eda2a601da10652b3cb99d65113551b44861d0f7"),
    ("js/tool-guidance.js", "d29de95de485f624edaaa8fbf0db5e45a570f456", "c65aa32cdf7eddd734637ec5e53b821e8fc84754"),
    ("tools/index.html", "9e135ad422defd85156ef0539e7ce3fe170e52ab", "145a89ff094f76d36a63726be7d65f86cced8b93"),
    ("tools/regulations.html", "269b03efdff1ae4c80ea833966d6c473313a6056", "e6ec70b64506ee1bdebe09a912ec3edf555c543b"),
    ("tools/training-matrix.html", "7acec6929a0c1d9f167472eb2433b9173bd46d5a", "1233c0cab3248c120ddf3021adfd72d8fe6dd53c"),
    ("articles/ehs-training-matrix-development-guide.html", "4c6a6c21bf78323a6c7f3d760b5d653d740cc803", "fb3dc4375a2fb9444315822f97c5b366791c133a"),
    ("articles/iso-14001-environmental-management-system-12-elements-guide.html", "a4afd983c2d6056e819918ed10534477f535b359", "aef0c0f473756e568fda9e852c1f1b7da0b9aa8d"),
    ("articles/mac-manual-handling-assessment-guide.html", "1b6730739c1069ae7c5bc04d7974ed8ad0bcaa9f", "a4417a805b38146fcb3ee035a45eebb05ba9d3a4"),
    ("articles/near-miss-risk-observation-actual-incident-classification-guide.html", "86807d7b6516cc16b484bc167575b26930c2262c", "c7854aeeb3ed79d9247388c9c4af1caaa9533364"),
    ("articles/index.html", "8935d20c9beda43fd048ef2d0662f3f91867a439", "98ef1201105dbc7e6480517e0464cf9c6bd30018"),
    ("index.html", "e752dd8b490228612338f449acb010f3bd73d660", "bfd41fa0a6081500877f2d8124dda3c8303305e5"),
)


def blob_id(payload):
    if payload is None:
        return ""
    return hashlib.sha1(b"blob %d\0" % len(payload) + payload).hexdigest()


def release_bytes():
    content = {}
    for key, _, expected in MANIFEST:
        src = ROOT / key
        if key in content or src.is_symlink() or ROOT not in src.resolve().parents:
            raise ValueError("Invalid local path: " + key)
        content[key] = src.read_bytes()
        if blob_id(content[key]) != expected:
            raise ValueError("Unexpected local version: " + key)
    if len(content) != 17 or MANIFEST[-1][0] != "index.html":
        raise ValueError("Unexpected release manifest")
    return content


def oss(*args, missing_ok=False):
    result = subprocess.run(["aliyun", "oss", *args, "-e", ENDPOINT],
                            stdin=subprocess.DEVNULL, stdout=subprocess.PIPE,
                            stderr=subprocess.STDOUT, timeout=100)
    if result.returncode:
        if missing_ok and b"NoSuchKey" in result.stdout:
            return False
        reason = re.search(rb"NoSuchKey|AccessDenied|NoSuchBucket|SecurityTokenExpired|InvalidArgument|InvalidEndpoint|InvalidAccessKeyId", result.stdout)
        raise RuntimeError("OSS " + (reason.group().decode() if reason else "command failed"))
    return True


class Storage:
    def __init__(self, bucket, directory):
        if not re.fullmatch(r"[a-z0-9][a-z0-9-]{1,61}[a-z0-9]", bucket):
            raise ValueError("Supply the OSS bucket name only")
        self.base = "oss://" + bucket + "/"
        self.directory = directory

    def read(self, key, phase):
        local = self.directory / phase / key
        local.parent.mkdir(exist_ok=True, parents=True)
        if not oss("cp", self.base + key, str(local), "-f", missing_ok=True):
            return None
        return local.read_bytes()

    def write(self, key, data, restoring=False):
        file = self.directory / ("restore" if restoring else "upload") / key
        file.parent.mkdir(exist_ok=True, parents=True)
        file.write_bytes(data)
        meta = "Content-Type:" + MIME[file.suffix] + "; charset=utf-8#Cache-Control:no-cache"
        oss("cp", str(file), self.base + key, "-f", "--meta=" + meta)


def publish(storage, content, write=False):
    def snapshot(row):
        key = row[0]
        return key, storage.read(key, "before")
    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        before = dict(pool.map(snapshot, MANIFEST))
    pending = []
    for key, old_blob, new_blob in MANIFEST:
        if blob_id(content[key]) != new_blob:
            raise ValueError("Unreviewed source: " + key)
        if before[key] == content[key]:
            continue
        if blob_id(before[key]) != old_blob:
            raise RuntimeError("Unexpected production version. Nothing written: " + key)
        pending.append(key)
    print("Preflight passed. Pending:", len(pending), "Already current:", len(content)-len(pending), flush=True)
    if not write:
        return
    attempted = []
    try:
        for key in pending:
            if storage.read(key, "recheck") != before[key]:
                raise RuntimeError("Concurrent change: " + key)
            attempted.append(key)
            storage.write(key, content[key])
            if storage.read(key, "after") != content[key]:
                raise RuntimeError("Write verification failed: " + key)
            print("OSS verified", key, flush=True)
        for key, _, _ in MANIFEST:
            if storage.read(key, "final") != content[key]:
                raise RuntimeError("Final verification failed: " + key)
    except BaseException:
        for key in reversed(attempted):
            if before[key] is None:
                print("New asset retained if present:", key, flush=True)
                continue
            try:
                current = storage.read(key, "recovery-check")
                if current == before[key]:
                    continue
                if current != content[key]:
                    raise RuntimeError("Concurrent change")
                storage.write(key, before[key], restoring=True)
                if storage.read(key, "restored") != before[key]:
                    raise RuntimeError("Restore failed")
                print("Restored prior content:", key, flush=True)
            except Exception:
                print("MANUAL REVIEW:", key, flush=True)
        raise
    print("All 17 OSS objects verified.", flush=True)


def public_check(content):
    paths = [(k, k) for k in content] + [("", "index.html")]
    paths.extend((k + "?v=20261231", k) for k in content if k.startswith(("css/", "js/", "data/")))

    def verify(pair):
        path, key = pair
        req = Request(ORIGIN + path, headers={"Accept-Encoding": "identity", "Cache-Control": "no-cache"})
        try:
            with urlopen(req, timeout=30) as resp:
                media = MIME[Path(key).suffix]
                allowed = {media}
                if media == "text/javascript":
                    allowed.add("application/javascript")
                if resp.status != 200 or resp.headers.get_content_type() not in allowed:
                    return path + " status or MIME mismatch"
                if resp.read(len(content[key])+1) != content[key]:
                    return (path or "/") + " public bytes differ"
        except Exception as exc:
            return (path or "/") + " " + type(exc).__name__
        return None

    with concurrent.futures.ThreadPoolExecutor(max_workers=4) as pool:
        failures = list(filter(None, pool.map(verify, paths)))
    print("Public URLs verified:", len(paths)-len(failures), "/", len(paths))
    if failures:
        raise RuntimeError("Public verification incomplete. Inspect OSS and cache before retrying.\n" + "\n".join(failures))


if __name__ == "__main__":
    os.umask(0o077)
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--bucket")
    action = parser.add_mutually_exclusive_group()
    action.add_argument("--publish", action="store_true")
    action.add_argument("--verify-public", action="store_true")
    action.add_argument("--verify-local", action="store_true")
    args = parser.parse_args()
    files = release_bytes()
    print("Verified local release:", len(files), "objects", flush=True)
    if args.verify_public:
        public_check(files)
    elif not args.verify_local:
        if not args.bucket:
            parser.error("--bucket required for OSS checks or publication")
        backup = Path(tempfile.mkdtemp(prefix="ehs-release-28c85d8-"))
        print("Temporary pre-release copies:", backup, flush=True)
        publish(Storage(args.bucket, backup), files, write=args.publish)
        if args.publish:
            public_check(files)
