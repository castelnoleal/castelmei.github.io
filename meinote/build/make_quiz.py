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
URLRE = re.compile(r"https?://[^\s)\]]+")
def add(q, a, pool, cat, d, src, n=4, x="", kb=None, url=""):
    a = clean(a); q = clean(q)
    seen = {a.lower()}; opts = []
    pool = [clean(x) for x in pool]; rnd.shuffle(pool)
    for o_ in pool:
        if o_ and o_.lower() not in seen and len(o_) < 400: seen.add(o_.lower()); opts.append(o_)
        if len(opts) >= n: break
    if len(opts) < 2 or not a: return
    item = {"id": qid(q, a), "q": q, "a": a, "o": opts, "c": cat, "d": d, "s": src}
    if x: item["x"] = clean(x)[:420]
    if kb: item["k"] = kb
    if url: item["u"] = url
    Q.append(item)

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
    K = {"t": n}
    G = f"Send via: {via[n] or '—'} · Processed by: {who[n] or '—'} · Timeframe: {tf[n] or '—'}."
    add(f"Which MeiNote template group is “{n}” under?", t["group"], groups, "Templates", 1, n, x=f"“{n}” is filed under {t['group']} in MeiNote's template list.", kb=K)
    if via[n] and len({v for v in via.values() if v}) > 2:
        add(f"How is the “{n}” request sent?", via[n], [v for k, v in via.items() if v and v != via[n]], "Routing", 2, n, x=f"The routing guide on “{n}” says — {G}", kb=K)
    if who[n]: add(f"Who processes the “{n}” request?", who[n], [v for k, v in who.items() if v and v != who[n]], "Routing", 2, n, x=f"The routing guide on “{n}” says — {G}", kb=K)
    if tf[n]: add(f"What is the expected timeframe for “{n}”?", tf[n], [v for k, v in tf.items() if v and v != tf[n]], "Routing", 3, n, x=f"The routing guide on “{n}” says — {G}", kb=K)
    # a field that only this template asks for
    fields = [clean(re.sub(r"\[\[.*?\]\]|\$", "", l)).rstrip(":").strip() for l in t["text"].split("\n") if "[[" in l and ":" in l]
    fields = [f for f in fields if 6 <= len(f) <= 70]
    others = {clean(re.sub(r"\[\[.*?\]\]|\$", "", l)).rstrip(":").strip() for o in T if o is not t for l in o["text"].split("\n")}
    uniq = [f for f in fields if f not in others]
    for f in uniq[:2]:
        add(f"Which template asks for “{f}”?", n, [o["name"] for o in T if o["group"] == t["group"] and o is not t] + [o["name"] for o in T if o is not t], "Templates", 3, n, x=f"“{f}” is a field only the “{n}” template asks for.", kb=K)
    sp = re.search(r"Special Types:\s*\n((?:.+\n?)+)", t["guide"])
    if sp:
        items = [clean(x) for x in sp.group(1).split("\n") if clean(x) and "=" not in x]
        if len(items) > 3:
            pick = rnd.choice(items)
            add(f"Which of these is a SPECIAL debt type for “{n}”?", pick, ["Credit cards", "Personal loans", "Collection accounts", "Department store cards", "Retail cards"], "Templates", 2, n, x=f"The guide on “{n}” lists these special types: {', '.join(items[:8])}{'…' if len(items) > 8 else ''}. Regular cards and loans aren't special.", kb=K)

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
        u = (URLRE.findall(a["text"]) or [""])[0]
        for term, d in defs:
            add(f"What does “{term}” mean?", d, [x[1] for x in defs if x[0] != term], "Terms & statuses", 2, a["title"], x=f"{term} — {d}", kb={"a": a["id"]}, url=u)
            add(f"Which term matches this: “{d[:220]}”", term, [x[0] for x in defs if x[0] != term], "Terms & statuses", 3 if len(defs) > 8 else 2, a["title"], x=f"That's the definition of “{term}” in {a['title']}.", kb={"a": a["id"]}, url=u)
# contact info
for a in A:
    if not a["title"].startswith("Contact Information"): continue
    who_ = a["title"].split(" - ", 1)[-1]
    kv = [(clean(k), clean(v)) for k, v in re.findall(r"^([A-Za-z][A-Za-z ()/&.-]{2,60}):\s*(.+)$", a["text"], re.M)]
    phones = [v for k, v in kv if re.search(r"\d{3}-\d{3}-\d{4}", v)]
    for k, v in kv:
        if re.search(r"\d{3}-\d{3}-\d{4}", v):
            allp = [v2 for a2 in A if a2["title"].startswith("Contact") for v2 in re.findall(r"\d{3}-\d{3}-\d{4}", a2["text"])]
            add(f"{who_}: what is the {k}?", v, [p for p in allp if p != v] + ["888-555-0142", "877-660-7427", "888-688-3219"], "Contacts & hours", 3, a["title"], x=f"{a['title']} lists — {k}: {v}.", kb={"a": a["id"]})
        elif "Hours" in k:
            add(f"{who_}: what are the {k}?", v, [v2 for k2, v2 in kv if "Hours" in k2 and v2 != v], "Contacts & hours", 3, a["title"], x=f"{a['title']} lists — {k}: {v}.", kb={"a": a["id"]})
        elif "@" in v:
            add(f"{who_}: which email is the {k.lower()}?", v, [x for a2 in A for x in re.findall(r"[\w.]+@[\w.]+", a2["text"]) if x != v] + ["support@nationaldebtrelief.com", "help@safeguardlaw.com"], "Contacts & hours", 2, a["title"], x=f"{a['title']} lists — {k}: {v}.", kb={"a": a["id"]})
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
            add(f"Which {label} does this come from? “{snippet}”", topic(a), [t for t in titles if t != topic(a)], cat, 2 if len(lines) > 1 else 3, a["title"], x=f"This line is part of the “{topic(a)}” {label}.", kb={"a": a["id"]}, url=(URLRE.findall(a["text"]) or [""])[0])
# ---------- Required Items (structured) ----------
RI = NEW.RIS
for rid, name, level, means, steps, auto in RI:
    names = [r[1] for r in RI if r[1] != name]; KB = {"a": rid}
    XS = f"{name}: {means} First step — {steps[0]} Auto-close: {auto}."
    add(f"Which Required Item means: “{means}”", name, names, "Required Items", 2, "Required Item - " + name, x=XS, kb=KB)
    add(f"Does the “{name}” RI auto-close?", "Yes" if auto.startswith("Yes") else "No", ["Yes", "No", "Only after 30 days", "Only when a supervisor closes it"], "Required Items", 1, "Required Item - " + name, n=3, x=f"{name} — auto-close: {auto}." + (" Don't close it manually; refresh the DS page." if auto.startswith("Yes") else " Leave it open until the document/decision comes in."), kb=KB)
    add(f"Which level is the “{name}” RI?", level.split(" (")[0], ["DS Level", "CC Level", "CE CS Legal", "Banking Level"], "Required Items", 2, "Required Item - " + name, n=3, x=f"{name} is a {level} RI. DS Level RIs affect the whole program; CC Level RIs affect one creditor account; CE CS Legal RIs are legal items.", kb=KB)
    add(f"What is the FIRST thing to do for the “{name}” RI?", steps[0], [r[4][0] for r in RI if r[1] != name and r[4][0] != steps[0]], "Required Items", 3, "Required Item - " + name, x=XS, kb=KB)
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
FX = {   # why each hand-written answer is right, and where to read more
 "Before ending every call": ("Agents must review every open RI on the DS file before ending each call, tell the client what's needed, and ask for it within one business day.", "ri-overview"),
 "Within how long should clients submit": ("The RI guide asks clients to send required documents within one business day.", "ri-overview"),
 "What should you do with an RI that auto-closes": ("Auto-closing RIs close on their own; closing them manually is wrong. Refresh the DS page to see the new status.", "ri-overview"),
 "Where do you transfer a client with a 60/90": ("CS Voice doesn't handle 60/90 Day Affordability – Omni; transfer to the Welcome Calls queue for the Experience Team.", "ri-6090-omni"),
 "Where do you transfer a client with a Summons": ("A lawsuit/summons is time-sensitive: ask for all legal paperwork, then transfer to the Legal CS queue.", "ri-summons"),
 "How can you recognize the NDR 'ATC w/out": ("The NDR version of the ATC without Cease and Desist language has “NN” in the bottom right corner.", "ri-atc-nocd"),
 "How can you recognize the NDR Creditor Escalation": ("The NDR Creditor Escalation ATC is marked “CE-0425” in the bottom right corner.", "ri-ce-atc"),
 "Why might a Discover account": ("Capital One now handles settlements for some Discover accounts, so those clients may need the Capital One ATC.", "ri-discover-capone"),
 "Where can clients get an ATC notarized": ("The ATC – Notarized script suggests banks, UPS stores and libraries, which often offer notary services.", "ri-atc-notary"),
 "A STIP Agreement must be sent": ("The client prints the Stipulation Agreement, signs it and mails it to the law office by certified mail.", "ri-stip"),
 "For an Unidentified Legal Doc RI": ("If the client knows the creditor, note it in the call log — but leave the RI open for Negotiations to match it.", "ri-unid-legal"),
 "A client says an email 'from NDR'": ("Suspicious emails posing as NDR are escalated as suspected fraud/phishing with the Suspected Fraud Contact Reporting Form — not the standard complaint process.", "tp-fraud-claim"),
 "Which template do you use once fraud": ("Once the manager confirms fraud, respond with the “Fraudulent E-mail Posing as NDR” template.", "tp-fraud-claim"),
 "A client threatens to report NDR to the AG": ("Fraud accusations with AG, BBB or BAR threats go through the suspected fraud/phishing escalation, not the standard complaint procedure.", "tp-fraud-claim"),
 "Why can NDR say it doesn't charge upfront": ("NDR follows FTC rules: no upfront fees. The fee is in the monthly deposit and is earned only after a settlement is approved and paid.", "tp-fraud-claim"),
 "When does NDR earn its fee": ("The fee is earned only after NDR settles an account, the client approves it, and the payment is made to the creditor.", "tp-fraud-claim"),
 "Approximate savings to quote when adding debt (before": ("The add-debt talking points quote about 45% / 50% average savings before fees.", "tp-add-debt-why"),
 "Approximate savings to quote when adding debt INCLUDING": ("Including fees, the talking point quotes about 20% / 15% savings.", "tp-add-debt-why"),
 "If the balance being added is OVER 10%": ("Over 10% of the enrolled balance needs a PS refresh, so the CC stays “Pending Enrollment”.", "guide-addendum"),
 "Which accounts must NEVER have their CC status": ("Reach Financial accounts: attach the addendum and email RF, but never change the CC status.", "guide-addendum"),
 "What reminder do you set when sending an addendum": ("In Adobe E-Sign: Options → Set Reminder → Every other day.", "guide-addendum"),
 "When sending an addendum, what status": ("After sending, put the CC in “Pending Enrollment” with a note not to close the RI until it's signed.", "guide-addendum"),
 "When you close a 'Program Adjustment' RI": ("Closing a Program Adjustment RI means the pending enrolled account must move to “Active” or “Not Audit”.", "guide-addendum"),
 "Close the 'Pending Signed Program Adjustment": ("Close it with the reason “Addendum received”.", "guide-addendum"),
 "Who manages a client's Dedicated Savings": ("Each client's DSA is managed by either Global Holdings (GH) or BetrLink.", "ref-dictionary"),
 "How can an NSF post": ("NSFs may post as “Insufficient Funds,” “Payment Stopped,” or “Error.”", "ref-dictionary"),
 "What should NDR never disclose": ("NDR should not disclose the escrow (trust account) amount to any creditor.", "ref-dictionary"),
 "How long is a Temporary Payment Plan": ("Temporary Payment Plan Agreements are usually set for six months at a time.", "ref-dictionary"),
 "What type of debt can NDR settle": ("NDR settles unsecured debt — loans not backed by collateral.", "ref-dictionary"),
 "A client insists on a senior representative": ("That's a non-legal complaint (escalation): try to de-escalate; if they still insist, notify a Captain or Supervisor.", "ref-dictionary"),
 "A client threatens a bad review": ("Threats of BBB/AG complaints, legal action or bad reviews are legal complaints: submit a new complaint on the DS page for Reputation Management.", "ref-dictionary"),
 "What takes the highest priority": ("The NSF guidelines say to resolve the NSF first, unless a banking update and/or PSR is needed.", "lib-nsf-guidelines"),
}
def fx_for(q):
    for k, v in FX.items():
        if q.startswith(k): return v
    return ("", None)
for q, a, o, c, d in F:
    x, aid = fx_for(q); add(q, a, o, c, d, "MeiNote articles", x=x, kb={"a": aid} if aid else None)

# ---------- scenarios: pick the right talking point or action ----------
TPS = {a["id"]: topic(a) for a in A if a["title"].startswith(("Talking Point - ", "Script - ", "Disclosure - "))}
def tp_pool(exclude): return [t for i, t in TPS.items() if t != exclude]
SC_TP = [   # (scenario, article id of the right talking point, why)
 ("A client says: “You people are a scam — why am I paying you anything?”", "tp-fraud-claim", "Fraud accusations: show empathy, explain NDR's FTC-compliant fee (no upfront fees; earned only after a settlement is approved and paid) and probe for the root cause."),
 ("A client got a strange email asking for their bank login that claims to be from NDR.", "tp-fraud-claim", "Possible phishing: escalate with the Suspected Fraud Contact Reporting Form, wait for your manager's findings, and use the “Fraudulent E-mail Posing as NDR” template if confirmed."),
 ("A client asks why they should enroll their other credit card too.", "tp-add-debt-why", "Adding all qualified debts strengthens the hardship case, speeds settlements and can get better offers."),
 ("A client is upset about an extra fee after a settlement and asks what it's for.", "tp-fees-negotiation-fee-ndr-legal-fee-slg", "The Negotiation Fee (NDR) / Legal Fee (SLG) talking point explains the fee charged for a completed settlement."),
 ("A client asks why money is being taken back after their creditor was paid early.", "tp-fees-advance-repayments", "Advance Repayments: NDR advanced funds to complete a settlement; repayments come from future deposits."),
 ("A client worries enrolling will hurt their credit score.", "tp-general-credit-score", "The Credit Score talking point acknowledges the concern and explains the long-term focus on resolving debt."),
 ("A client says creditors are still calling them every day.", "tp-general-creditors-keep-on-calling-me", "“Creditors keep on calling me” covers the calls and what the client can do."),
 ("A client says: “I thought you'd start negotiating the day I signed up.”", "tp-general-i-thought-that-you-re-supposed-to-start-", "That talking point explains why negotiations don't start on day one (funds need to build first)."),
 ("A client's deposit cleared at their bank but isn't showing in their account yet.", "tp-general-why-it-takes-time-to-reflect-the-deposit", "Deposits can take up to five business days to reflect."),
 ("A client wants to stop a deposit that's already pending.", "tp-general-cant-stop-the-deposit", "Once pending, a deposit is in the bank's processing and can't be stopped."),
 ("A client asks to stop getting promotional emails.", "tp-general-opting-out-from-promotional-emails", "There's a specific talking point for opting clients out of promotional emails."),
 ("A client asks why their program is taking so long and says the term wasn't explained.", "tp-general-why-is-my-program-taking-so-long-the-pro", "That talking point acknowledges the concern and walks through the program timeline."),
 ("A client refuses to verify their identity before you discuss the account.", "tp-verification-client-refuses-to-complete-verifica", "Reassure them verification protects their account, using the verification refusal talking point."),
 ("A client asks why they have to sign a STIP.", "tp-legal-what-s-the-stip-for-why-do-i-have-to-sign-", "The STIP talking point explains it confirms settlement terms and payment schedule with the law office."),
 ("A client wants to add an account that's already in legal status.", "tp-legal-unable-to-add-account-that-is-on-legal-sta", "Accounts in legal status can't be added — use that talking point to explain it with empathy."),
 ("A client insists on speaking to your supervisor.", "tp-escalation-manager-supervisor-request-onset", "Use the Manager/Supervisor request talking point: understand the concern first, then follow the escalation steps."),
 ("A client only wants to talk to the rep they spoke with last time.", "tp-escalation-previous-rep-onset", "The Previous rep talking point handles requests for a specific earlier representative."),
 ("A client says the last agent gave them wrong information.", "tp-escalation-wrong-info-provided-from-previous-int", "That talking point acknowledges the mistake and focuses on correcting it."),
 ("A client asks why they need to sign a new ATC form.", "tp-form-atc-any-form", "The ATC talking point explains the form authorizes NDR to speak and negotiate on their behalf."),
 ("A caller wants to ask about a job application at NDR.", "tp-qa-update-caller-has-ndr-hr-related-inquiry-e-g-", "HR-related calls get the NDR HR contact info per the QA update talking point."),
 ("You call a client because a new account appeared on their credit report that may qualify.", "tp-add-debt-add-debt-credit-report-refresh", "Use the Credit Report Refresh add-debt spiel."),
 ("There's a pending request to review a possible account from the scrub list.", "tp-add-debt-add-debt-scrub-list", "The Scrub List spiel is for pending scrub-list account reviews."),
 ("You reach a client about an account that already has a settlement offer if enrolled.", "tp-add-debt-add-debt-has-offer", "Use the Add debt – Has Offer talking point."),
 ("A client's original debt balance turned out higher, so a PS refresh is needed.", "tp-general-balance-adjustment-ps-refresh-required", "That's the Balance Adjustment PS Refresh Required talking point."),
 ("You have to tell a client news they won't like about their settlement.", "tp-general-delivering-bad-news-or-transparency-of-t", "Use the Delivering bad news / transparency talking point."),
 ("A family member calls to say the client has passed away.", "lib-deceased-client", "Use the Deceased Client Notification script."),
 ("A client says they can no longer continue the program and wants out.", "lib-transfer-retention", "Use the Transfer to Retention script."),
 ("A client asks whether they should file for bankruptcy.", "lib-legal-help-desk-ndr", "That's legal advice — NDR isn't a law firm. Use the Legal Help Desk disclosure."),
 ("Before making a permanent change to a client's deposits.", "lib-ps-refresh-advisory", "Read the PS Refresh Advisory before making permanent changes."),
 ("A client asks you to remove a creditor from the program.", "lib-creditor-removal", "Read the Creditor Removal disclosure: there's no guarantee the account can be re-enrolled."),
 ("You answer a call but nobody speaks.", "lib-ghost-spiel", "Use the Ghost Call script."),
]
for sc, aid, why in SC_TP:
    if aid in TPS:
        add(f"Scenario: {sc} Which talking point or script do you use?", TPS[aid], tp_pool(TPS[aid]), "Scenarios", 2, "Scenario", x=why, kb={"a": aid})
SC_ACT = [  # (scenario, right action, wrong actions, why, article id)
 ("A client's creditor needs a hand-signed authorization before NDR can negotiate.", "Explain the wet ATC, ask them to sign and return it within one business day, and leave the RI open", ["Close the RI — the client said they'll sign later", "Transfer to Legal CS", "Tell them an e-signature is fine", "Submit a complaint"], "ATC – Wet New: explain, have them sign and return within one business day, leave the RI open until it's received.", "ri-atc-wet"),
 ("A client says they were served with court papers yesterday.", "Reassure them, ask for all the legal paperwork right away, and transfer to the Legal CS queue", ["Tell them to ignore it until a settlement", "Close their Summons RI", "Transfer to Welcome Calls", "Give legal advice on how to respond"], "Summons: stay calm, ask for paperwork immediately, transfer to Legal CS.", "ri-summons"),
 ("The DS shows a 60/90 Day Affordability – Omni RI.", "Don't handle it yourself — transfer to the Welcome Calls queue (Experience Team)", ["Set up a new deposit schedule yourself", "Close the RI after the call", "Transfer to Legal CS", "Submit an NSF ticket"], "CS Voice agents transfer 60/90 Affordability RIs to Welcome Calls.", "ri-6090-omni"),
 ("A client's addendum adds debts worth 15% of their enrolled balance.", "Attach it but leave the CC in Pending Enrollment — a PS refresh is needed", ["Change the CC to Active", "Reject the addendum", "Change the CC to Not Audit", "Email Reach Financial"], "Over 10% of the enrolled balance needs a PS refresh, so the CC stays Pending Enrollment.", "guide-addendum"),
 ("A signed addendum comes back for a Reach Financial account.", "Attach it, update the RI and tracker, email RF — and don't change the CC status", ["Change the CC to Active", "Change the CC to Removed", "Close it with no notes", "Send it back to the client"], "Never change the CC status of a Reach Financial account.", "guide-addendum"),
 ("A client says: “Their law office wants me to sign this agreement and mail it.”", "Explain the STIP, then have them print, sign and send it by certified mail right away", ["Tell them to email it to CS", "Tell them it's optional", "Sign it on their behalf", "Close the STIP RI"], "STIP Needed: print, sign and send to the law office via certified mail — it's time-sensitive.", "ri-stip"),
 ("A client accuses NDR of fraud and says they'll report you to the BBB.", "Escalate it as a suspected fraud/phishing case", ["Handle it through the standard complaint procedure", "End the call", "Transfer to Retention", "Offer a fee refund"], "Fraud accusations with AG/BBB/BAR threats are escalated as suspected fraud/phishing, not standard complaints.", "tp-fraud-claim"),
 ("A client threatens to leave a bad online review unless things improve.", "Submit a new complaint on the DS page for Reputation Management", ["Ignore it unless they post it", "Transfer to Retention", "Escalate as phishing", "Close the call politely"], "Threatening a bad review is a legal complaint — submit it for Reputation Management.", "ref-dictionary"),
 ("A client has an NSF, an add-debt request and a settlement to approve.", "Resolve the NSF first (unless a banking update/PSR is needed)", ["Approve the settlement first", "Do the add-debt request first", "Handle them in the order the client asks", "Escalate everything to a supervisor"], "The NSF guidelines say the NSF is always resolved first.", "lib-nsf-guidelines"),
 ("A creditor asks NDR how much is in the client's trust account.", "Don't disclose the escrow amount", ["Share the exact balance", "Share an estimate", "Ask the client's permission, then share it", "Send a statement"], "NDR should not disclose the escrow amount to any creditor.", "ref-dictionary"),
]
for sc, a2, wrong, why, aid in SC_ACT:
    add(f"Scenario: {sc} What should you do?", a2, wrong, "Scenarios", 2, "Scenario", x=why, kb={"a": aid})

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
