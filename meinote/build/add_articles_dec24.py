#!/usr/bin/env python3
"""Adds the Dec-24 content (fraud-claim handling, add-debt talking points, addendum guide,
dictionary of terms, Required Items scripts) to the LIBRARY of every schedule source file.
Idempotent: articles already present (same id) are replaced. Login credentials are deliberately left out."""
import pathlib, re
R = pathlib.Path(__file__).resolve().parent.parent
FILES = ["index_openers.html", "index_midshift.html", "index_closers.html", "index_openers_ilovechrissandra.html"]
def lit(s): return s.replace("\\", "\\\\").replace("`", "\\`").replace("${", "\\${")

A = []
def art(id, type, title, text): A.append(dict(id=id, type=type, title=title, text=text.strip()))

art("tp-fraud-claim", "script", "Talking Point - Complaints: Client says NDR is a fraud", """
When a client accuses NDR of being fraudulent, stay empathetic, professional and reassuring.

1. SHOW EMPATHY AND ACKNOWLEDGE THEIR CONCERN
Validate the client's feelings without admitting wrongdoing:
"[Client Name], I hear your frustration. NDR is on your side — let's take one item at a time and you will feel that you're moving forward once we've made progress on these items."

2. ADDRESS COMMON FRAUD-RELATED CONCERNS WITH FACTS
• Fees seem suspicious / upfront charges:
"Due to the fact that we are in compliance with the FTC, we do not charge our clients any upfront fees. Our fee for service is already included in your monthly deposit. We do not earn our fee until after we successfully settle an account, you approve the settlement, and payment on that settlement has been made to the creditor."
• Worried about legal action or scam-related threats:
Probe for the source — harassing phone calls? A pre-legal document? Online reviews? Then address it, explaining NDR's prioritization process for legal accounts.
• Received a suspicious email or message posing as NDR:
Escalate as a suspected fraud / phishing case — NOT through the standard complaint procedure. Use the Suspected Fraud Contact Reporting Form and wait for your manager's findings before taking further action. If confirmed as fraud, respond with the "Fraudulent E-mail Posing as NDR" template.

3. PROBE FOR THE ROOT CAUSE
• Is the client referencing a specific account?
• Are they concerned about fees or how their funds are being used?
• Are accounts taking too long to settle?
• Have they been contacted by an aggressive creditor or received a suspicious communication?

4. ESCALATE IF NECESSARY
If the client still expresses distrust and it isn't resolved, escalate the case with detailed notes to a Supervisor for review. The Supervisor decides the best course of action.

5. IF THE CLIENT MAKES THREATS (AG, BBB, BAR)
If the fraud accusation comes with threats to report NDR to the Attorney General (AG), Better Business Bureau (BBB) or Bar Association (BAR), escalate it as a suspected fraud or phishing case rather than through the standard complaint procedure.
""")

art("tp-add-debt-why", "script", "Talking Point - Add Debt: Why add all qualified debts", """
1. INCLUDING ALL DEBT STRENGTHENS THE CLIENT'S CASE
"To enhance the efficiency and success of the program, we advise that all your qualified unsecured debts are entered into the program. Including all creditors into the program helps support your overall financial hardship and makes it more visible."

2. IT SPEEDS UP THE SETTLEMENT PROCESS
Adding more debt means more accounts can be settled in a shorter period of time:
• Obtain deals sooner due to available funds
• Speed up the overall process of the program
• Receive better settlement offers
• Settle multiple accounts simultaneously

3. YOU'VE ALREADY PAID SIGNIFICANT INTEREST — LET US WORK FOR YOU
"At this point, you have likely paid your creditors a significant amount of interest and, in some cases, even paid back more than the original amount you borrowed. Not all debtors can pay back the full amount borrowed plus years of interest. Our goal is to pay back the creditors and/or debt collectors an amount they are satisfied with while also saving you as much as possible."

4. WE SHARE THE SAME GOAL
Let the client know NDR shares the same goal of getting them the best offer in the shortest amount of time. Reinforcing this alignment builds trust.

5. ESTIMATED SAVINGS ARE SIGNIFICANT
"You could save approximately [45% / 50%] on average before fees, or [20% / 15%] including fees." Emphasize both short-term and long-term savings when adding new debt into the program.

6. NDR HAS RELATIONSHIPS WITH CREDITORS
Enrollment gives access to NDR's established relationships with creditors, which help get favorable settlement offers. Clients acting on their own would not benefit from these relationships.

7. CREDITORS WILL EVENTUALLY NEGOTIATE
"Creditors do work with us — they're not simply going to pick up our call and say 'OK, let's negotiate.' They will first want to try to intimidate you to continue paying interest. Once they see that their tactics aren't working, they then come to us to negotiate. This works in your favor anyway, as you are accumulating funds for us to negotiate with during that time."

8. SETTLEMENTS REQUIRE MUTUAL ACCEPTANCE
"The terms of a settlement must be accepted by both parties, so you can rest assured that the creditor understands your legitimate financial hardship and is ready to forgive a portion of your debt and move on."

9. CLIENTS CAN TRACK THEIR PROGRESS
Remind clients they can monitor all enrolled accounts in the NDR Mobile App or client portal.

10. THE PROGRAM IS PERSONALIZED AND FLEXIBLE
The program is built around the client's needs. If their financial situation changes, NDR will always work with them to adjust — for adding new debt just as for deposit adjustments.
""")

art("guide-addendum", "guide", "Guide - Addendum: Sending and processing (Adobe E-Sign)", """
LOGIN: Adobe E-Sign — use the NDR or SLG addendum account (ask your supervisor for the login; credentials are not stored in MeiNote).

PART I — SENDING THE ADDENDUM
1. Log in to Adobe E-Sign with the correct account (NDR accounts → NDR addendums login; SLG accounts → SLG addendums login).
2. Select "Request E-Signatures."
3. Confirm the NDR account with the DS #.
4. Find the client's email on the DS and enter it under "Enter recipient email."
5. "Add Files" → "Recent Templates" → choose the template (Add or Remove) → "Attach."
6. In "Message", remove the default text and paste the right message:
   • Not Scrub – Client Request: "Attached you will find a document that confirms the accounts you would like to add or remove to your debt settlement program. Please electronically sign as soon as possible. No changes can be made to your enrolled creditors until we have a signed copy of the attached document on file. If you have any questions reach out to our Client Success team."
   • Scrub: "We located an account that is eligible to be added to your debt settlement program. If you would like it to be added please electronically sign the attached document so it can be processed accordingly."
7. "Options" → "Set Reminder" → "Every other day."
8. "Signature Fields" → change RECIPIENTS from "Signer" to "National Debt Relief" → "Edit" → enter the creditor info in "Default Value" → change RECIPIENTS back to "Signer."
9. Send the addendum.
10. Update the Tracker, set the RI, and notate the account: "Addendum sent to the client via e-sign."
11. Put the CC in "Pending Enrollment" status with the note: "Waiting for client to send us the document signed. Addendum sent via e-sign. Do not close RI until received."

PART II — PROCESSING A SIGNED ADDENDUM
1. Log in to Adobe E-Sign → "Manage" → "Completed."
2. Hover over the received addendum → "Open."
3. Download to PDF (right side, under "Actions").
4. Find the client's account by their email address (shown under "Recipient" in "Actions").
5. Review the addendum carefully before attaching — creditor name, account number and balance must be accurate.
6. Process it by scenario:

IF THE TOTAL BALANCE BEING ADDED IS OVER 10% OF THE CLIENT'S ENROLLED BALANCE
• Do NOT change the CC status from "Pending Enrollment" to "Active."
• Attach the addendum (confirm creditor name, account number, original amount).
• Notes — Title: CC number + Addendum to Add | Body: "Addendum signed attached / Balance over 10%, PS refresh needed / Updated RI and tracker."
• Update the "Add Debt" RI (if on file) and the "Pending Signed Program Adjustment Addendum" RI with reason: "Addendum signed attached / Balance over 10%, PS refresh needed."
• Tracker: CC status stays "Pending Enrollment" (Column D), date received (Column I), Completed = "NO" (Column J), reason "Balance over 10%, PSR needed" (Column K).

IF IT'S A REACH FINANCIAL (RF) ACCOUNT
• Do NOT change the CC status — never change the CC status of a Reach Financial account.
• Attach the addendum.
• Notes — Title: CC number + Addendum to Add / Addendum to Remove | Body: "Addendum signed attached / Transferred to RF / Updated RI and Tracker."
• Update the "Add Debt" or "Account Removal" RI, and the Tracker.
• Email the account information to the RF contacts (Alexis Lawson and Lydia LaMar), noting the addendum is already attached.

AFTER PROCESSING
• Notate the file — Title: CC number + Addendum to Add (or Remove) | Body: "Addendum signed attached / DS updated / RI closed / tracker updated."
• Close the "Pending Signed Program Adjustment Addendum" RI matching the CC number with reason: "Addendum received."
• When CS Voice closes a "Program Adjustment" RI, the pending enrolled account must be moved to "Active" or "Not Audit."
• Go to the Creditors List tab on the DS and locate the account CC on the addendum.
""")

art("ref-dictionary", "reference", "Reference - Dictionary and Definition of Terms", """
DEBT SETTLEMENT & NEGOTIATION TERMS
Accepted Settlement — A settlement offer that has been agreed to by the creditor and client/NDR.
Authorization to Communicate (ATC) — Permission for NDR or another authorized party to communicate with a creditor on the client's behalf.
Available Balance — The amount currently available in the client's Dedicated Savings Account.
Balance in Full (BIF) — When the creditor has accepted payment of the full balance owed as resolution of the debt and is not willing to settle for a lower amount.
Collection Agency — A company that attempts to collect a past-due debt on behalf of a creditor or debt buyer.
Counteroffer — A revised settlement amount or payment arrangement proposed by either the creditor or NDR during negotiation.
Creditor Payment — A payment made from the client's Dedicated Savings Account toward an approved settlement.
Current Balance — The most recent balance reported by the creditor or collection agency.
Debt Buyer — A company that purchases unpaid debts from another creditor or lender.
Delinquency — A failure to pay an outstanding debt.
Enrollment Balance — The balance of the debt at the time it was enrolled into the program.
Settlement Percentage — The percentage of the enrolled balance that the creditor agrees to accept as settlement.
Term Settlement — A settlement where the agreed amount is paid over multiple scheduled payments.
Third-Party Creditor — Any company that handles the client's account other than the original/first-party creditor.
Trust Account (Escrow Account) — The account where clients deposit funds monthly; these funds are used to pay off settled debt. NDR should not disclose the escrow amount to any creditor.
Temporary Payment Plan Agreement — A temporary arrangement made with creditors to reflect a client's change in circumstances, usually set for six months at a time.
Unsecured Debt — Any loan not backed by collateral. This is the type of debt NDR is able to settle.
Void/Expired Settlement — A settlement that is no longer valid due to missed payments, lack of funds, or creditor cancellation.
Waiver — A document that records the waiving of a right or claim, clearing a company or person of future liability.
Weighted SIF % — The Settlement in Full percentage across a client's entire DS (Debt Settlement) file.
Wet ATC — An Authorization to Communicate that requires a handwritten (physical) signature.

NDR CLIENT SUCCESS-SPECIFIC TERMS
Case — Any physical or electronic communication between a client and Client Success. Electronic communications go to CS Email Specialists; physical mail is uploaded into DS by the document processing team.
Complaint (Legal) — A situation where a client threatens to take further action such as filing a complaint with the BBB/Attorney General, taking legal action, or leaving a bad review. Requires a new complaint submission on the client's DS page for Reputation Management.
Complaint (Non-Legal) — Any instance where a client is dissatisfied with NDR service and demands to speak with a senior representative (often called an escalation). Attempt to de-escalate; if the client insists on a senior rep, notify a Captain or Supervisor.
Dedicated Savings Account (DSA) — The bank account where a client's deposits are held, used to pay the client's creditors. Each enrolled client has their own personal DSA, managed by either Global Holdings (GH) or BetrLink.
Non-Sufficient Funds (NSF) — Any scheduled deposit that does not clear into the DSA because the client does not have enough money in their personal bank account. NSFs may post as "Insufficient Funds," "Payment Stopped," or "Error."
QA Surveys — The total number of calls graded by Quality for a team member. These help ensure each client interaction is lawful, transparent, and satisfying.
Ready for Queue — The Client Success Voice (SCV) status indicating a team member is available to receive inbound client interactions. Higher adherence to this status improves performance incentive eligibility.
Required Items — An alert placed on a client's account whenever NDR/SLG needs more information — either documentation or verbal confirmation/authorization. These are usually critical to moving forward with negotiations or settlements.
""")

art("ri-overview", "script", "Required Item - What RIs are + agent responsibilities", """
WHAT ARE REQUIRED ITEMS (RIs)?
RIs are alerts placed on a client's DS file (DS Level) or on a specific creditor account (CC Level) whenever NDR/SLG needs additional information or action. They appear automatically above the navigation tabs in Salesforce as soon as they are created.
• DS Level RIs affect the client's program as a whole.
• CC Level RIs affect a specific creditor account.

GENERAL AGENT RESPONSIBILITIES FOR ALL RIs
1. Review all open RIs on the client's DS file before ending every call.
2. Inform the client of each open RI and what is needed.
3. Encourage the client to submit any required documentation within one business day.
4. Provide the client with the appropriate CS email address and phone number.
5. Leave the RI open until the documentation is received or the client makes a decision.
6. For RIs that auto-close — do NOT manually close them. Refresh the DS page to view the updated status.
""")
RIS = [
 ("ri-6090-omni","60/90 Day Affordability – Omni","DS Level","The client has been contacted by mail, email, and phone for 60 or 90 days of missed deposits.",
  ["Do not address this RI yourself as a CS Voice agent.","Transfer the call to the Welcome Calls queue to be handled by an Experience Team agent.",
   "Say: \"I'd like to get you connected with a specialist on our Experience Team who can best assist you with your deposit schedule. One moment please.\""],"No"),
 ("ri-90-cx","90 Day Affordability – CX Only","DS Level","The client has been sent emails and mail regarding 90 days of missed deposits.",
  ["Do not address this RI yourself as a CS Voice agent.","Transfer the call to the Welcome Calls queue for an Experience Team agent."],"No"),
 ("ri-atc-wet","ATC – Wet New","CC Level (ATC/POA)","The creditor is requesting a hand-signed (wet) Authorization to Communicate for NDR/SLG to speak on the client's behalf.",
  ["Explain the purpose — \"Your creditor is requesting a physical signature on a document that authorizes us to speak and negotiate on your behalf.\"","Instruct the client to sign and return the ATC within one business day.","Provide the CS email or upload instructions via the mobile app/portal.","Leave the RI open until the signed document is received."],"No"),
 ("ri-atc-notary","ATC – Notarized","CC Level (ATC/POA)","The creditor requires a notarized ATC before NDR/SLG can communicate on the client's behalf.",
  ["Explain — \"Your creditor requires that this authorization document be notarized — meaning you'll need to have it signed in front of a notary public.\"","Advise the client to sign, notarize, and return within one business day.","Suggest local options (banks, UPS, libraries often offer notary services).","Leave the RI open until the notarized document is received."],"No"),
 ("ri-atc-nocd","ATC w/out Cease and Desist Language","CC Level (ATC/POA)","The client must sign a creditor-specific ATC that does not include Cease and Desist language (identifiable by \"NN\" in the bottom right corner of the NDR version).",
  ["Explain — \"This particular creditor requires a version of the authorization form that does not include cease and desist language. This is specific to their process.\"","Instruct the client to sign and return within one business day."],"No"),
 ("ri-capone","Cap One ATC","CC Level (ATC/POA)","The client (and co-client, if applicable) must sign a Capital One-specific ATC. Capital One now handles settlements for some Discover accounts as well.",
  ["Explain — \"Capital One requires a specific authorization form before we can negotiate on your behalf for this account.\"","Note that a Discover account may also require this form, since Capital One handles some Discover settlements.","Instruct the client to sign and return within one business day."],"No"),
 ("ri-discover-capone","Discover – Capital One ATC","CC Level (ATC/POA)","Clients enrolling Discover and/or Capital One accounts must sign the Capital One ATC, as Capital One now handles settlements for some Discover accounts.",
  ["Same as the Cap One ATC process: explain, then have the client sign and return within one business day."],"No"),
 ("ri-ce-atc","Creditor Escalation ATC","CC Level (ATC/POA)","A creditor-specific ATC is needed. The NDR version is identifiable by \"CE-0425\" in the bottom right corner.",
  ["Explain — \"One of your creditors has escalated their request for a specific authorization form before we can proceed with negotiations.\"","Instruct the client to sign and return within one business day."],"No"),
 ("ri-summons","Summons Needed – Transfer to 'Legal CS' Queue","CE CS Legal","CE Negotiations has found that a creditor filed a lawsuit against the client, or the client has notified NDR that they were served.",
  ["Stay calm and reassuring — \"I understand this can feel overwhelming. Please know that we have a system in place to help prevent this from escalating.\"","Ask the client to send in all legal paperwork as soon as possible — \"Due to the time-sensitive nature of this, we need you to send us the paperwork right away so our team can review next steps.\"","Transfer the client to the Legal CS queue."],"Yes — when the creditor reaches a status of Not Included or Removed"),
 ("ri-no-summons","No Summons Needed","CE CS Legal","The client has been sued, but no summons documentation has been received by NDR yet.",
  ["Advise the client to send in the legal paperwork they received immediately.","Explain — \"We need to review the documentation to determine what the best next steps are. Please send this in as soon as possible.\""],"Yes — with Not Included and Removed status"),
 ("ri-stip","STIP Needed (Stipulation Agreement)","CE CS Legal","The file contains a copy of a signed Stipulation Agreement that has been sent to a law office and needs the client's physical signature to send it via certified mail.",
  ["Explain — \"Your account has reached a stage where your creditor's law office requires a signed Stipulation Agreement. This is a formal payment arrangement document.\"","Instruct the client to print the document, sign it, and send it to the Law Office via certified mail.","Emphasize urgency — \"This is time-sensitive, so please take care of this as soon as possible.\""],"No"),
 ("ri-unid-legal","Unidentified Legal Doc","CE CS Legal","The client sent in legal paperwork, but NDR's team cannot yet match it to a specific enrolled creditor account.",
  ["Acknowledge receipt — \"We have received the legal document you sent in.\"","Explain the hold — \"Our team does not yet have enough information to match this document to a specific account. Our Negotiations department is currently working to locate which account it belongs to.\"","If the client knows which creditor the document belongs to — notate that in the call log but do not close the RI."],"No"),
]
for rid, name, level, means, steps, auto in RIS:
    art(rid, "script", "Required Item - " + name, f"LEVEL: {level}\n\nWHAT IT MEANS\n{means}\n\nHOW TO DISCUSS IT\n" +
        "\n".join(f"Step {i+1}: {s}" for i, s in enumerate(steps)) + f"\n\nAUTO-CLOSE: {auto}")

def block(a):
    return ("{\n" f'  id:    "{a["id"]}",\n' f'  type:  "{a["type"]}",\n'
            f'  title: "{a["title"].replace(chr(34), "&quot;")}",\n' f"  text: `{lit(a['text'])}`\n" "},\n")

def main():
    for fn in FILES:
        p = R / fn; h = p.read_text(encoding="utf-8")
        a = h.index("/* ----- LIBRARY START ----- */"); b = h.index("/* ----- LIBRARY END ----- */")
        lib = h[a:b]
        for x in A:   # drop an older copy of the same article
            lib = re.sub(r'\{\s*id:\s*"' + re.escape(x["id"]) + r'",.*?`\s*\n\},\n', "", lib, flags=re.S)
        k = lib.index("articles: [") + len("articles: [")
        lib = lib[:k] + "\n" + "".join(block(x) for x in A) + lib[k:].lstrip("\n")
        p.write_text(h[:a] + lib + h[b:], encoding="utf-8")
        print(fn, "articles:", lib.count('  type:  "'))

if __name__ == "__main__":
    main()
