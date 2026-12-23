#!/usr/bin/env python3
"""Copy quiz.src.js into portal.tpl.html inside the app's closure (it uses CHAT, chatPutRetry, chatLiveJson, curUser…)."""
import pathlib
R = pathlib.Path(__file__).resolve().parent.parent
tpl = R / "portal.tpl.html"; h = tpl.read_text(encoding="utf-8")
src = (R / "quiz.src.js").read_text(encoding="utf-8").strip()
S, E = "/* ===== QUIZ START ===== */", "/* ===== QUIZ END ===== */"
if S in h:
    a = h.index(S); b = h.index(E) + len(E); h = h[:a].rstrip("\n") + "\n" + h[b:].lstrip("\n")
end = h.rindex("</script>"); close = h.rindex("\n})();", 0, end)
h = h[:close] + "\n" + src + "\n" + h[close:]
tpl.write_text(h, encoding="utf-8"); print("quiz injected inside the app closure:", len(src)//1024, "KB")
