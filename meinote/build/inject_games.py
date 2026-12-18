#!/usr/bin/env python3
"""Copy games.src.js (hidden Chess / Dama / Tic-tac-toe + leaderboard) into portal.tpl.html,
inside the app's closure so it can use the chat engine (CHAT, chatHash, chatPutRetry, nickMap…)."""
import pathlib
R = pathlib.Path(__file__).resolve().parent.parent
tpl = R / "portal.tpl.html"; h = tpl.read_text(encoding="utf-8")
src = (R / "games.src.js").read_text(encoding="utf-8").replace("if(typeof module!==\"undefined\"&&module.exports) module.exports=GAMES_ENGINE;\n", "").strip()
S, E = "/* ===== GAMES START ===== */", "/* ===== GAMES END ===== */"
if S in h:                                   # drop the old copy, wherever it is
    a = h.index(S); b = h.index(E) + len(E); h = h[:a].rstrip("\n") + "\n" + h[b:].lstrip("\n")
end = h.rindex("</script>")
close = h.rindex("\n})();", 0, end)          # the app closure's last line
h = h[:close] + "\n" + src + "\n" + h[close:]
tpl.write_text(h, encoding="utf-8"); print("games injected inside the app closure:", len(src)//1024, "KB")
