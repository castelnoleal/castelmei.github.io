#!/usr/bin/env python3
"""Merge the 'Combined HTML Workspace' (Template Generator, Talking Points, Client Conversation
Notebook) into the MeiNote LIBRARY of every schedule source file.

  python3 build/merge_workspace.py <path-to-decoded-folder>

The folder must hold templates_all.json, talkingpoints.html and notebook.html (decoded from the
workspace file). Safe to run again: existing entries are skipped, routing info isn't duplicated.
"""
import sys, re, json, html, pathlib
R = pathlib.Path(__file__).resolve().parent.parent
SRC = pathlib.Path(sys.argv[1] if len(sys.argv) > 1 else "/home/claude/ws")
FILES = ["index_openers.html", "index_midshift.html", "index_closers.html", "index_openers_ilovechrissandra.html"]

def lit(s):   # make text safe inside a JS template literal
    return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")
def slug(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")[:48]

W = {}
for t in json.load(open(SRC / "templates_all.json", encoding="utf-8")):
    W.setdefault(t["name"], t)

def routing(t):
    return (f"📨 Send via: {t['channel']}\n"
            f"👤 Processed by: {t['processor']}\n"
            f"⏱ Expected timeframe: {t['timeframe']}")

EXTRA_GUIDE = {
    "Expedite Negotiation Request": "✅ Eligibility: client has at least 25% of the original balance (OB) in savings, and has been enrolled at least 4–6 months.",
}

# MeiNote template name -> workspace template that carries its routing info
COUNTERPART = {
    "Advance Request": "Advance Request",
    "Add Debt": "Add Debt",
    "Add Debt (Multiple)": "Add Debt",
    "Consult": "Consult",
    "PSR Request": "PSR Request",
    "Remove Deposit (More than 6 Months)": "Deposit Removal Request",
    "Alert Request (ADA)": "Alert",
    "Expedite Negotiation Request": "Expedite Negotiation Request",
    "Expedite Negotiation Request (Multiple)": "Expedite Negotiation Request",
    "OTP Override - Update Client Details": "Update Client Details / OTP Override",
    "Portal Help Inbox": "Portal Help",
    "Graduation Review (Email)": "Graduation Review Request",
    "Graduation Review with Fees Remaining": "Graduation Review Request",
    "Missing Check": "Client Check Missing",
    "Internal Case - NSF": "NSF",
    "Internal Case - Refund": "Refund Request",
    "Internal Case - Bank Update": "Banking Update",
}

# brand-new templates: (MeiNote name, group, workspace name, case label for internal cases)
NEW = [
    ("Internal Case - Add Debt M/N", "OFFLINE / FORMS / DS", "Add Debt M/N", "Add Debt M/N"),
    ("Internal Case - Cancel Safeguard Legal Protection", "OFFLINE / FORMS / DS", "Cancel Safeguard Legal Protection", "Cancel Safeguard Legal Protection"),
    ("Internal Case - Custom Letter", "OFFLINE / FORMS / DS", "Custom Letter", "Custom Letter"),
    ("Internal Case - Death Certificate (Deceased Account Removal)", "OFFLINE / FORMS / DS", "Death Certificate - Deceased Account Removal", "Death Certificate - Deceased Account Removal"),
    ("Internal Case - Document Request Only", "OFFLINE / FORMS / DS", "Internal Document Request Only", "Internal Document Request Only"),
    ("Internal Case - Safeguard Legal Protection Exception", "OFFLINE / FORMS / DS", "Safeguard Legal Protection Exception", "Safeguard Legal Protection Exception"),
    ("Internal Case - Split Account / Remove Co-Client", "OFFLINE / FORMS / DS", "Split Account/Remove Co-Client", "Split Account / Remove Co-Client"),
    ("Internal Case - Online Notary Search", "OFFLINE / FORMS / DS", "Online Notary Search", "Online Notary Search"),
    ("Internal Case - Physical Mail Doc Search", "OFFLINE / FORMS / DS", "Physical Mail Doc Search", "Physical Mail Doc Search"),
    ("Internal Case - Physical Mail Request", "OFFLINE / FORMS / DS", "Physical Mail Request", "Physical Mail Request"),
    ("Cancellation Letter Request", "EMAIL (NO TIMEFRAME)", "Cancellation Letter", None),
    ("Remove / Reinstate SIF Request", "EMAIL (NO TIMEFRAME)", "Remove / Reinstate SIF Request", None),
]

def field_line(f):
    label, kind = f[0].strip(), f[1]
    if kind == "select":
        return f"{label}: [[|" + "|".join(o.replace("|", "/") for o in f[2]) + "]]"
    if kind == "textarea":
        return f"{label}: [[long]]"
    if kind == "date":
        return f"{label}: [[e.g. 11/20]]"
    return f"{label}: [[ ]]"

def build_text(name, wt, case):
    fields = [f for f in wt["fields"] if f[0].strip().lower() not in ("your name", "name")]
    body = "\n".join(field_line(f) for f in fields)
    if case:
        return f"Internal Case Request - [[name]]\n\n[{case}]\n{body}"
    return f"{name} - [[name]]\n\nHi team,\n\n{body}\n\nThank you,"

def template_block(name, group, guide, text):
    return ("{\n"
            f'  name:  "{name}",\n'
            f'  group: "{group}",\n'
            '  type:  "request",\n'
            f"  guide: `{lit(guide)}`,\n"
            f"  text: `{lit(text)}`\n"
            "},\n")

# ---------- articles: talking points ----------
def tp_articles():
    t = (SRC / "talkingpoints.html").read_text(encoding="utf-8")
    data = json.loads(re.search(r"const excelData=(\[.*?\]);", t, re.S).group(1))
    out = []
    for x in data:
        topic = x["topic"].strip()
        body = x["content"].replace("\r", "")
        body = re.sub(r"(?m)^\s*[•·]\s*", "- ", body)          # bullets -> MeiNote list lines
        body = re.sub(r"\n{3,}", "\n\n", body).strip()
        out.append({"id": "tp-" + slug(x["category"] + "-" + topic), "type": "script",
                    "title": f"Talking Point - {x['category'].strip()}: {topic}", "text": body})
    return out

# ---------- articles: notebook pages ----------
NB_META = {
    "ack": ("script", "Script - Acknowledgment Statements"),
    "emp": ("script", "Script - Empathy Statements"),
    "ndr-slg": ("reference", "Reference - Common Terms (NDR vs SLG)"),
    "delinquency-days": ("reference", "Reference - Delinquency Days"),
    "settlement-level-statuses": ("reference", "Reference - Settlement Level Statuses"),
    "account-statuses": ("reference", "Reference - Account Statuses"),
}
def html_to_text(h):
    def table(m):
        rows = re.findall(r"(?s)<tr[^>]*>(.*?)</tr>", m.group(0))
        cells = [[re.sub(r"\s+", " ", html.unescape(re.sub(r"<[^>]+>", "", c))).strip()
                  for c in re.findall(r"(?s)<t[hd][^>]*>(.*?)</t[hd]>", r)] for r in rows]
        if not cells: return ""
        lines = []
        if re.search(r"(?i)<thead", m.group(0)):          # real header row: "Term — Col1: x | Col2: y"
            head = cells[0]
            for r in cells[1:]:
                parts = [f"{head[i]}: {r[i]}" for i in range(1, min(len(r), len(head)))]
                lines.append(f"- {r[0]} — " + " | ".join(parts))
        else:                                            # term / definition rows
            for r in cells:
                lines.append(f"- {r[0]}: " + " ".join(c for c in r[1:] if c) if len(r) > 1 else f"- {r[0]}")
        return "\n\n" + "\n".join(lines) + "\n\n"
    h = re.sub(r"(?s)<table.*?</table>", table, h)
    h = re.sub(r"(?s)<h[1-6][^>]*>(.*?)</h[1-6]>", lambda m: "\n\n" + m.group(1).upper() + "\n", h)
    h = re.sub(r"(?s)<li[^>]*>(.*?)</li>", lambda m: "\n- " + m.group(1), h)
    h = re.sub(r"<br\s*/?>", "\n", h)
    h = re.sub(r"(?s)</?(p|div|ul|ol)[^>]*>", "\n\n", h)
    h = html.unescape(re.sub(r"<[^>]+>", "", h))
    h = "\n".join(l.strip() for l in h.split("\n"))
    h = re.sub(r"\n(- [^\n]*)\n\n(?=- )", r"\n\1\n", h)     # keep list items together
    h = re.sub(r"(\n- [^\n]*)\n\n(?=- )", r"\1\n", h)
    return re.sub(r"\n{3,}", "\n\n", h).strip()
def nb_articles():
    h = (SRC / "notebook.html").read_text(encoding="utf-8")
    out = []
    for m in re.finditer(r"\{id:'([^']+)',title:'([^']*)',subtitle:'([^']*)',content:`(.*?)`\}", h, re.S):
        pid, title, sub, content = m.groups()
        typ, ttl = NB_META.get(pid, ("reference", "Reference - " + title))
        text = html_to_text(content)
        if sub.strip(): text = sub.strip() + "\n\n" + text
        out.append({"id": "nb-" + pid, "type": typ, "title": ttl, "text": text})
    return out

def article_block(a):
    return ("{\n"
            f'  id:    "{a["id"]}",\n'
            f'  type:  "{a["type"]}",\n'
            f'  title: "{a["title"].replace(chr(34), "&quot;")}",\n'
            f"  text: `{lit(a['text'])}`\n"
            "},\n")

ARTICLES = tp_articles() + nb_articles()

def merge_library(lib):
    stats = {"routing": 0, "new_t": 0, "new_a": 0}
    # 1) routing info (+ extra guidance) into matching templates' guides
    def add_guide(m):
        name, group, typ, guide = m.group(1), m.group(2), m.group(3), m.group(4)
        if name in COUNTERPART and "Processed by:" not in guide:
            extra = routing(W[COUNTERPART[name]])
            base = name.replace(" (Multiple)", "")
            if base in EXTRA_GUIDE: extra += "\n" + EXTRA_GUIDE[base]
            guide = extra + ("\n\n" + guide if guide.strip() else "")
            stats["routing"] += 1
        return f'name:  "{name}",\n  group: "{group}",\n  type:  "{typ}",\n  guide: `{guide}`'
    lib = re.sub(r'name:  "([^"]+)",\n  group: "([^"]+)",\n  type:  "([^"]+)",\n  guide: `((?:[^`\\]|\\.)*)`', add_guide, lib)
    # 2) new templates appended to the templates array
    existing = set(re.findall(r'name:  "([^"]+)"', lib))
    blocks = ""
    for name, group, wname, case in NEW:
        if name in existing: continue
        wt = W[wname]
        blocks += template_block(name, group, routing(wt), build_text(name, wt, case)); stats["new_t"] += 1
    end_t = "},\n],\n\narticles: ["
    assert lib.count(end_t) == 1, "templates array end not found"
    lib = lib.replace(end_t, "},\n" + blocks + "],\n\narticles: [", 1)
    # 3) new articles appended to the articles array
    ids = set(re.findall(r'id:    "([^"]+)"', lib))
    ablocks = "".join(article_block(a) for a in ARTICLES if a["id"] not in ids)
    stats["new_a"] = sum(1 for a in ARTICLES if a["id"] not in ids)
    end_a = "},\n]\n\n};"
    assert lib.rstrip().endswith(end_a.rstrip()) or lib.count(end_a) == 1, "articles array end not found"
    k = lib.rfind(end_a)
    lib = lib[:k] + "},\n" + ablocks + "]\n\n};" + lib[k + len(end_a):]
    return lib, stats

if __name__ == "__main__":
    for f in FILES:
        p = R / f; h = p.read_text(encoding="utf-8")
        a = h.find("/* ----- LIBRARY START ----- */"); b = h.find("/* ----- LIBRARY END ----- */")
        lib, st = merge_library(h[a:b])
        p.write_text(h[:a] + lib + h[b:], encoding="utf-8")
        print(f"{f:40s} routing+{st['routing']}  templates+{st['new_t']}  articles+{st['new_a']}")
