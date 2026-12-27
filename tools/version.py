#!/usr/bin/env python3
"""Schimbă numărul de versiune în index.html (APP_VERSION și ?v=N) și version.json.

Folosire: python3 tools/version.py 13
"""
import pathlib
import re
import sys

root = pathlib.Path(__file__).resolve().parent.parent
if len(sys.argv) != 2 or not sys.argv[1].isdigit():
    sys.exit("Folosire: python3 tools/version.py N")

v = sys.argv[1]
p = root / "index.html"
s = p.read_text(encoding="utf-8")
s2 = re.sub(r'window\.APP_VERSION = "\d+"', 'window.APP_VERSION = "%s"' % v, s)
s2 = re.sub(r"\?v=\d+", "?v=%s" % v, s2)
if s2 == s:
    sys.exit("index.html nu s-a schimbat (lipsește APP_VERSION sau ?v=N)")
p.write_text(s2, encoding="utf-8")
(root / "version.json").write_text('{"v": "%s"}\n' % v, encoding="utf-8")
print("Versiunea a devenit", v)
