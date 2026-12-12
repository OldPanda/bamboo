#!/usr/bin/env python3
"""Fetch only the pinned, official DuckDB extension during an explicit build."""

import gzip
import hashlib
import io
import pathlib
import platform
import subprocess

targets = {
    ("Darwin", "arm64"): (
        "osx_arm64",
        "883b9f2626acd76c4fbe30aa452101465ad0e46adc1fe26b6c36447743b3ba17",
    ),
    ("Linux", "x86_64"): (
        "linux_amd64",
        "b66f800b84197768a9cc4d65c293d824c94f37f04b3d640c970d2e79aad8f7b0",
    ),
    ("Windows", "amd64"): (
        "windows_amd64_mingw",
        "02e6990a3592acc8f8363b0ae0b6598e280899a33d6b8bb1a8d4b4d307bb008e",
    ),
}
try:
    extension_platform, sha = targets[(platform.system(), platform.machine().lower())]
except KeyError:
    raise SystemExit("Unsupported native extension platform") from None
target = pathlib.Path("build/extensions/httpfs.duckdb_extension")
if target.exists() and hashlib.sha256(target.read_bytes()).hexdigest() == sha:
    raise SystemExit(0)
url = f"https://extensions.duckdb.org/v2.0.1/{extension_platform}/httpfs.duckdb_extension.gz"
compressed_limit = (
    24 * 1024 * 1024
    if extension_platform == "windows_amd64_mingw"
    else 16 * 1024 * 1024
)
expanded_limit = (
    96 * 1024 * 1024
    if extension_platform == "windows_amd64_mingw"
    else 32 * 1024 * 1024
)
compressed = subprocess.run(
    [
        "curl",
        "--fail",
        "--location",
        "--proto",
        "=https",
        "--proto-redir",
        "=https",
        "--max-time",
        "60",
        "--max-filesize",
        str(compressed_limit),
        url,
    ],
    check=True,
    stdout=subprocess.PIPE,
).stdout
if len(compressed) > compressed_limit:
    raise SystemExit("Extension download exceeds limit")
with gzip.GzipFile(fileobj=io.BytesIO(compressed)) as stream:
    blob = stream.read(expanded_limit + 1)
if len(blob) > expanded_limit:
    raise SystemExit("Uncompressed extension exceeds limit")
if hashlib.sha256(blob).hexdigest() != sha:
    raise SystemExit("Extension checksum mismatch")
target.parent.mkdir(parents=True, exist_ok=True)
temp = target.with_suffix(".tmp")
temp.write_bytes(blob)
temp.replace(target)
print(f"Verified DuckDB 2.0.1 httpfs for {extension_platform}")
