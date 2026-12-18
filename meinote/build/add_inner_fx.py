#!/usr/bin/env python3
"""Put build/inner_fx.html (shift-timer effects + hidden games search) into every MeiNote variant, before </body>.
Re-running replaces the block, so edit build/inner_fx.html and run this again."""
import pathlib
R = pathlib.Path(__file__).resolve().parent.parent
FX = (R / "build" / "inner_fx.html").read_text(encoding="utf-8").strip()
S, E = "<!-- ===== MEINOTE FX START ===== -->", "<!-- ===== MEINOTE FX END ===== -->"
for f in ["index_openers.html", "index_midshift.html", "index_closers.html", "index_openers_ilovechrissandra.html"]:
    p = R / f; h = p.read_text(encoding="utf-8")
    if S in h:
        a = h.index(S); b = h.index(E) + len(E); h = h[:a] + FX + h[b:]
    else:
        k = h.rindex("</body>"); h = h[:k] + FX + "\n\n" + h[k:]
    p.write_text(h, encoding="utf-8"); print(f, "fx ok")
