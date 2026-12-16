#!/usr/bin/env python3
"""Copy the Feedback button, Help/CasTools button, CasTools pins and the screenshot fallback
from the skin base (index_openers_ilovechrissandra.html) into the standard schedule files,
re-coloured from the pink skin to the standard blue. Safe to run again (skips files already done)."""
import pathlib
R = pathlib.Path(__file__).resolve().parent.parent
BASE = (R / "index_openers_ilovechrissandra.html").read_text(encoding="utf-8")
TARGETS = ["index_openers.html", "index_midshift.html", "index_closers.html"]
RECOLOR = [("#db2777", "#2563eb"), ("#831843", "#1e3a8a")]   # pink accent / pink-900 -> standard blue

def between(text, start, end_marker):
    a = text.index(start); b = text.index(end_marker, a); return text[a:b]

OLD_COMPASS = '<button onclick="toggleHtmlViewer()"\nclass="text-blue-200 hover:text-white text-xl"\ntitle="Open CasTools KB Navigator">\n<i class="fas fa-compass"></i>\n</button>'
NEW_FEEDBACK = between(BASE, '<button onclick="openFeedbackForm()"', '</button>') + '</button>'
OLD_SHOT = '    } catch (e) {\n\n        console.error(e);\n\n        showToast?.(\n            "❌ Screenshot cancelled",\n            "danger"\n        );\n    }\n}'
NEW_SHOT_START = '    } catch (e) {\n        // Screen capture is often blocked'
OLD_HDR_START = '<div class="bg-blue-900 text-white px-4 py-2 flex justify-between items-center">\n<span class="font-semibold">MeiNote Version 5.0 by Castel | Project Empower</span>'
NEW_HDR_START = '<div class="bg-blue-900 text-white px-4 py-2 flex justify-between items-center">\n<span class="font-semibold">CasTools — KB Navigator</span>'
IFRAME = '<iframe id="htmlFrame"'
NEW_SCRIPT = between(BASE, '<!-- ===== Help bubble (CasTools), Feedback form, CasTools pins ===== -->', '\n\n</body>')
BODY_END = '})();\n</script>\n\n</body>\n</html>'

for f in TARGETS:
    p = R / f; h = p.read_text(encoding="utf-8")
    if "openFeedbackForm" in h:
        print(f, "already has the features — skipped"); continue
    # 1) compass -> feedback button
    assert h.count(OLD_COMPASS) == 1; h = h.replace(OLD_COMPASS, NEW_FEEDBACK)
    # 2) history bubble moves left so the Help button takes the corner
    h = h.replace("#meiHistoryBtn{position:fixed;right:22px;bottom:22px;", "#meiHistoryBtn{position:fixed;right:84px;bottom:22px;", 1)
    # 3) screenshot fallback (catch block + noteSnapshot), taken from the base and re-coloured
    after_old = h[h.index(OLD_SHOT) + len(OLD_SHOT): h.index(OLD_SHOT) + len(OLD_SHOT) + 80]
    s = BASE.index(NEW_SHOT_START); e = BASE.index(after_old, s)
    new_shot = BASE[s:e].rstrip("\n")
    new_shot = new_shot[:new_shot.rindex("}") + 1]
    for a, b in RECOLOR: new_shot = new_shot.replace(a, b)
    assert h.count(OLD_SHOT) == 1; h = h.replace(OLD_SHOT, new_shot)
    # 4) CasTools viewer header with "Pin this page" + pinned bar
    hs = h.index(OLD_HDR_START); he = h.index(IFRAME, hs)
    bs = BASE.index(NEW_HDR_START); be = BASE.index(IFRAME, bs)
    h = h[:hs] + BASE[bs:be] + h[he:]
    # 5) Help bubble + Feedback form + pins script before </body>
    script = NEW_SCRIPT
    for a, b in RECOLOR: script = script.replace(a, b)
    assert h.count(BODY_END) == 1
    h = h.replace(BODY_END, '})();\n</script>\n\n' + script + '\n\n</body>\n</html>')
    p.write_text(h, encoding="utf-8")
    print(f, "ported:", {k: h.count(k) for k in ["openFeedbackForm", "meiHelpBtn", "ctPinCurrent", "noteSnapshot", "right:84px"]})
