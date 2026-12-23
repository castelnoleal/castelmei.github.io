#!/usr/bin/env python3
"""Builds the MeiNote Quiz question bank (offline/quiz-bank.json) from everything in MeiNote:
templates (routing, who processes, timeframes, groups, fields), every library article (talking points,
scripts, disclosures, references, guides), the dictionary/status lists, contact info and the Required Items.
Run after editing the library:  python3 build/make_quiz.py   (build_offline.py runs it too)."""
import re, json, random, hashlib, pathlib, sys
R = pathlib.Path(__file__).resolve().parent.parent
sys.path.insert(0, str(R / "build"))
import sync_castools as SC
import add_articles_dec24 as NEW

rnd = random.Random(7)
Q = []
def qid(*parts): return hashlib.md5("|".join(parts).encode()).hexdigest()[:10]
def clean(s): return re.sub(r"\s+", " ", s).strip()
def add(q, a, pool, cat, d, src, n=4):
    a = clean(a); q = clean(q)
    seen = {a.lower()}; opts = []
    pool = [clean(x) for x in pool]; rnd.shuffle(pool)
    for x in pool:
        if x and x.lower() not in seen and len(x) < 400: seen.add(x.lower()); opts.append(x)
        if len(opts) >= n: break
    if len(opts) < 2 or not a: return
    Q.append({"id": qid(q, a), "q": q, "a": a, "o": opts, "c": cat, "d": d, "s": src})

# ---------- templates ----------
h = (R / "index_openers.html").read_text(encoding="utf-8")
tl = h[h.index("templates: ["):h.index("articles: [")]
T = []
for blk in re.findall(r"\{\s*name:.*?\n\}", tl, re.S):
    g = lambda k: (re.search(k + r':\s*"([^"]*)"', blk) or [None, ""])[1]
    gt = lambda k: (re.search(k + r":\s*`((?:[^`\\]|\\.)*)`", blk, re.S) or [None, ""])[1]
    T.append(dict(name=g("name"), group=g("group"), type=g("type"), guide=SC.unlit(gt("guide")), text=SC.unlit(gt("text"))))
T = [t for t in T if t["name"]]
def gl(t, key):
    m = re.search(key + r":\s*(.+)", t["guide"]); return clean(m.group(1)) if m else ""
via = {t["name"]: gl(t, "Send via") for t in T}; who = {t["name"]: gl(t, "Processed by") for t in T}; tf = {t["name"]: gl(t, "Expected timeframe") for t in T}
groups = sorted({t["group"] for t in T})
for t in T:
    n = t["name"]
    add(f"Which MeiNote template group is “{n}” under?", t["group"], groups, "Templates", 1, n)
    if via[n] and len({v for v in via.values() if v}) > 2:
        add(f"How is the “{n}” request sent?", via[n], [v for k, v in via.items() if v and v != via[n]], "Routing", 2, n)
    if who[n]: add(f"Who processes the “{n}” request?", who[n], [v for k, v in who.items() if v and v != who[n]], "Routing", 2, n)
    if tf[n]: add(f"What is the expected timeframe for “{n}”?", tf[n], [v for k, v in tf.items() if v and v != tf[n]], "Routing", 3, n)
    # a field that only this template asks for
    fields = [clean(re.sub(r"\[\[.*?\]\]|\$", "", l)).rstrip(":").strip() for l in t["text"].split("\n") if "[[" in l and ":" in l]
    fields = [f for f in fields if 6 <= len(f) <= 70]
    others = {clean(re.sub(r"\[\[.*?\]\]|\$", "", l)).rstrip(":").strip() for o in T if o is not t for l in o["text"].split("\n")}
    uniq = [f for f in fields if f not in others]
    for f in uniq[:2]:
        add(f"Which template asks for “{f}”?", n, [o["name"] for o in T if o["group"] == t["group"] and o is not t] + [o["name"] for o in T if o is not t], "Templates", 3, n)
    sp = re.search(r"Special Types:\s*\n((?:.+\n?)+)", t["guide"])
    if sp:
        items = [clean(x) for x in sp.group(1).split("\n") if clean(x) and "=" not in x]
        if len(items) > 3:
            add(f"Which of these is a SPECIAL debt type for “{n}”?", rnd.choice(items), ["Credit cards", "Personal loans", "Collection accounts", "Department store cards", "Retail cards"], "Templates", 2, n)

# ---------- articles ----------
A = SC.library_articles()
byType = {}
for a in A: byType.setdefault(a["type"], []).append(a)
def topic(a):
    t = a["title"]
    for p in ("Talking Point - ", "Script - ", "Disclosure - ", "Reference - ", "Guide - ", "Required Item - "): t = t.replace(p, "")
    return t
# definition lists:  "- Term: definition"  or  "Term — definition"
for a in A:
    defs = []
    for line in a["text"].split("\n"):
        m = re.match(r"^\s*-?\s*([A-Z“\"][^:—\n]{1,48}?)\s*(?:—|:)\s+(.{12,})$", line.strip())
        if m and not re.match(r"^(https?|KB|Note|NOTE|Step \d|Title|Body|LEVEL|AUTO-CLOSE|Email|Fax|Address|Toll|Creditor Hotline|WC Hotline)", m.group(1)):
            defs.append((clean(m.group(1)).strip("“”\""), clean(m.group(2))))
    if len(defs) >= 4:
        for term, d in defs:
            add(f"What does “{term}” mean?", d, [x[1] for x in defs if x[0] != term], "Terms & statuses", 2, a["title"])
            add(f"Which term matches this: “{d[:220]}”", term, [x[0] for x in defs if x[0] != term], "Terms & statuses", 3 if len(defs) > 8 else 2, a["title"])
# contact info
for a in A:
    if not a["title"].startswith("Contact Information"): continue
    who_ = a["title"].split(" - ", 1)[-1]
    kv = [(clean(k), clean(v)) for k, v in re.findall(r"^([A-Za-z][A-Za-z ()/&.-]{2,60}):\s*(.+)$", a["text"], re.M)]
    phones = [v for k, v in kv if re.search(r"\d{3}-\d{3}-\d{4}", v)]
    for k, v in kv:
        if re.search(r"\d{3}-\d{3}-\d{4}", v):
            allp = [v2 for a2 in A if a2["title"].startswith("Contact") for v2 in re.findall(r"\d{3}-\d{3}-\d{4}", a2["text"])]
            add(f"{who_}: what is the {k}?", v, [p for p in allp if p != v] + ["888-555-0142", "877-660-7427", "888-688-3219"], "Contacts & hours", 3, a["title"])
        elif "Hours" in k:
            add(f"{who_}: what are the {k}?", v, [v2 for k2, v2 in kv if "Hours" in k2 and v2 != v], "Contacts & hours", 3, a["title"])
        elif "@" in v:
            add(f"{who_}: which email is the {k.lower()}?", v, [x for a2 in A for x in re.findall(r"[\w.]+@[\w.]+", a2["text"]) if x != v] + ["support@nationaldebtrelief.com", "help@safeguardlaw.com"], "Contacts & hours", 2, a["title"])
# "which talking point / script / disclosure is this line from?"
for kind, label, cat in (("Talking Point - ", "talking point", "Talking points"), ("Script - ", "script", "Scripts"), ("Disclosure - ", "disclosure", "Disclosures"), ("Required Item - ", "Required Item", "Required Items")):
    group = [a for a in A if a["title"].startswith(kind)]
    titles = [topic(a) for a in group]
    for a in group:
        lines = [clean(x) for x in re.findall(r"“([^”\n]{50,})”|\"([^\"\n]{50,})\"", a["text"]) for x in x if x]
        lines = [l for l in lines if l[0].isupper() and "HOW TO DISCUSS" not in l and "Step " not in l] or \
                [clean(l) for l in a["text"].split("\n") if len(clean(l)) > 70 and not l.strip().startswith(("http", "KB", "LEVEL", "Step"))]
        rnd.shuffle(lines)
        for ln in lines[:3]:
            snippet = ln if len(ln) < 230 else ln[:227] + "…"
            add(f"Which {label} does this come from? “{snippet}”", topic(a), [t for t in titles if t != topic(a)], cat, 2 if len(lines) > 1 else 3, a["title"])
# ---------- Required Items (structured) ----------
RI = NEW.RIS
for rid, name, level, means, steps, auto in RI:
    names = [r[1] for r in RI if r[1] != name]
    add(f"Which Required Item means: “{means}”", name, names, "Required Items", 2, "Required Item - " + name)
    add(f"Does the “{name}” RI auto-close?", "Yes" if auto.startswith("Yes") else "No", ["Yes", "No", "Only after 30 days", "Only when a supervisor closes it"], "Required Items", 1, "Required Item - " + name, n=3)
    add(f"Which level is the “{name}” RI?", level.split(" (")[0], ["DS Level", "CC Level", "CE CS Legal", "Banking Level"], "Required Items", 2, "Required Item - " + name, n=3)
    add(f"What is the FIRST thing to do for the “{name}” RI?", steps[0], [r[4][0] for r in RI if r[1] != name and r[4][0] != steps[0]], "Required Items", 3, "Required Item - " + name)
# ---------- hand-written facts ----------
F = [
 ("Before ending every call, what should you do with RIs?", "Review all open RIs on the client's DS file", ["Close every RI that is older than 30 days", "Only review RIs on the creditor you discussed", "Ask a supervisor to review them", "Nothing — RIs are handled by Negotiations"], "Required Items", 1),
 ("Within how long should clients submit required documentation?", "One business day", ["Three business days", "One week", "48 hours from the next statement", "Before the next deposit"], "Required Items", 1),
 ("What should you do with an RI that auto-closes?", "Leave it — refresh the DS page to see the updated status", ["Close it manually after the call", "Escalate it to a supervisor", "Delete and recreate it", "Transfer the client to Banking"], "Required Items", 2),
 ("Where do you transfer a client with a 60/90 Day Affordability – Omni RI?", "Welcome Calls queue (Experience Team)", ["Legal CS queue", "Retention", "Banking", "Negotiations"], "Required Items", 1),
 ("Where do you transfer a client with a Summons Needed RI?", "Legal CS queue", ["Welcome Calls queue", "Retention", "Reputation Management", "Banking"], "Required Items", 1),
 ("How can you recognize the NDR 'ATC w/out Cease and Desist' form?", "\"NN\" in the bottom right corner", ["\"CE-0425\" in the bottom right corner", "A red header", "\"CD\" in the top left corner", "It has no signature line"], "Required Items", 3),
 ("How can you recognize the NDR Creditor Escalation ATC?", "\"CE-0425\" in the bottom right corner", ["\"NN\" in the bottom right corner", "\"ESC-01\" on the first page", "A notary seal", "The Capital One logo"], "Required Items", 3),
 ("Why might a Discover account need the Capital One ATC?", "Capital One now handles settlements for some Discover accounts", ["Discover was closed down", "Discover only accepts notarized forms", "All Discover accounts are in legal", "Capital One is the client's bank"], "Required Items", 2),
 ("Where can clients get an ATC notarized?", "Banks, UPS or libraries often offer notary services", ["Only at an NDR office", "At the creditor's branch", "Notarization isn't needed", "Only online through the NDR app"], "Required Items", 1),
 ("A STIP Agreement must be sent to the Law Office how?", "Printed, signed and sent via certified mail", ["Emailed to the CS team", "Faxed to the creditor", "Uploaded in the app only", "Signed through Adobe E-Sign"], "Required Items", 2),
 ("For an Unidentified Legal Doc RI, the client says which creditor it's for. What do you do?", "Notate it in the call log but don't close the RI", ["Close the RI", "Transfer to Legal CS", "Create a new Summons RI", "Tell them to resend it"], "Required Items", 3),
 ("A client says an email 'from NDR' looks fake. How do you handle it?", "Escalate it as suspected fraud/phishing with the Suspected Fraud Contact Reporting Form", ["Submit a standard complaint", "Tell them to ignore it", "Transfer to Retention", "Forward it to the creditor"], "Complaints", 2),
 ("Which template do you use once fraud is confirmed on an email posing as NDR?", "Fraudulent E-mail Posing as NDR", ["Suspected Fraud Escalation", "Complaint Submission", "Escalation Request", "Account Security Notice"], "Complaints", 3),
 ("A client threatens to report NDR to the AG, BBB or BAR while calling it a fraud. How is it escalated?", "As a suspected fraud or phishing case", ["Through the standard complaint procedure", "To Retention", "No escalation is needed", "To Banking"], "Complaints", 3),
 ("Why can NDR say it doesn't charge upfront fees?", "It complies with the FTC — fees are earned only after a settlement is approved and paid", ["Fees are charged by the creditor", "Fees are waived for all clients", "The bank pays the fees", "Fees are only charged at graduation"], "Complaints", 2),
 ("When does NDR earn its fee?", "After settling an account, the client approves it, and payment is made to the creditor", ["At enrollment", "Every month with the deposit", "When the first deposit clears", "When the creditor agrees to talk"], "Complaints", 2),
 ("Approximate savings to quote when adding debt (before fees)?", "About 45% / 50% on average", ["About 10%", "About 75%", "About 90%", "Exactly 30%"], "Add debt", 2),
 ("Approximate savings to quote when adding debt INCLUDING fees?", "About 20% / 15%", ["About 50%", "About 5%", "About 70%", "About 35%"], "Add debt", 3),
 ("If the balance being added is OVER 10% of the enrolled balance, what happens to the CC status?", "It stays \"Pending Enrollment\" — a PS refresh is needed", ["Change it to Active", "Change it to Not Audit", "Remove the account", "Change it to Completed"], "Addendum", 2),
 ("Which accounts must NEVER have their CC status changed when processing an addendum?", "Reach Financial (RF) accounts", ["Capital One accounts", "Discover accounts", "Accounts in legal", "Medical debt"], "Addendum", 2),
 ("What reminder do you set when sending an addendum?", "Every other day", ["Daily", "Weekly", "Every 3 days", "No reminder"], "Addendum", 2),
 ("When sending an addendum, what status does the CC go into?", "Pending Enrollment", ["Active", "Not Audit", "Open", "Completed"], "Addendum", 2),
 ("When you close a 'Program Adjustment' RI, the pending account must be moved to…", "Active or Not Audit", ["Completed", "Removed", "Pending Client Approval", "RTP"], "Addendum", 3),
 ("Close the 'Pending Signed Program Adjustment Addendum' RI with which reason?", "Addendum received", ["Client approved", "Done", "PS refresh completed", "Signed and sent"], "Addendum", 3),
 ("Who manages a client's Dedicated Savings Account (DSA)?", "Global Holdings (GH) or BetrLink", ["The creditor", "NDR's Banking team only", "The client's own bank", "Safeguard Law Group"], "Terms & statuses", 2),
 ("How can an NSF post?", "\"Insufficient Funds,\" \"Payment Stopped,\" or \"Error\"", ["\"Pending\" or \"Cleared\"", "\"Returned to creditor\"", "\"Overdraft fee\"", "\"Late payment\""], "Terms & statuses", 2),
 ("What should NDR never disclose to a creditor?", "The escrow (trust account) amount", ["The client's name", "The enrolled balance", "The account number", "That the client is enrolled"], "Terms & statuses", 2),
 ("How long is a Temporary Payment Plan Agreement usually set for?", "Six months at a time", ["One month", "Two years", "Until graduation", "30 days"], "Terms & statuses", 2),
 ("What type of debt can NDR settle?", "Unsecured debt", ["Secured debt", "Mortgages", "Auto loans", "Tax debt"], "Terms & statuses", 1),
 ("A client insists on a senior representative. What kind of complaint is it and what do you do?", "Non-legal — try to de-escalate, then notify a Captain or Supervisor", ["Legal — submit a BBB complaint", "Legal — transfer to Legal CS", "Not a complaint — end the call", "Non-legal — transfer to Retention"], "Complaints", 2),
 ("A client threatens a bad review or to file with the BBB. What must you do?", "Submit a new complaint on the client's DS page for Reputation Management", ["Nothing unless they actually file", "Transfer to Retention", "Email the creditor", "Close their RIs"], "Complaints", 2),
 ("What takes the highest priority when there are multiple alerts and RIs?", "Resolving the NSF (unless a banking update and/or PSR is needed)", ["The oldest RI", "Add debt requests", "Settlement approvals", "Updating the address"], "Guidelines", 2),
]
for q, a, o, c, d in F: add(q, a, o, c, d, "MeiNote articles")

# drop near-duplicate questions and very long answers
uniq = {}
for x in Q: uniq.setdefault(x["id"], x)
bank = list(uniq.values())
out = R / "offline" / "quiz-bank.json"
out.write_text(json.dumps({"v": hashlib.md5(json.dumps(bank).encode()).hexdigest()[:8], "questions": bank}, ensure_ascii=False, separators=(",", ":")), encoding="utf-8")
import collections
print(f"Quiz bank: {len(bank)} questions -> {out.relative_to(R)} ({out.stat().st_size//1024} KB)")
print("  by category:", dict(collections.Counter(x["c"] for x in bank)))
print("  by difficulty:", dict(collections.Counter(x["d"] for x in bank)))
