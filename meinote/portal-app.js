/* MEINOTE_PORTAL_APP */
(function(){
try{var _s=document.createElement('style');_s.textContent="\n:root{--ink:#0f172a;--ink2:#334155;--muted:#64748b;--line:#e2e8f0;--line2:#cbd5e1;--soft:#f1f5f9;--blue:#1d4ed8;--blue2:#2563eb;--bluedk:#1e3a8a;--red:#dc2626;--green:#15803d}\n*{box-sizing:border-box}\nhtml,body{height:100%}\nbody{margin:0;font:15px/1.6 Inter,\"Segoe UI\",system-ui,sans-serif;color:var(--ink);background:linear-gradient(135deg,#0f172a,#1e3a8a)}\nbutton,input,select{font:inherit}\nbutton{cursor:pointer;border:0;border-radius:12px;font-weight:600}\n[hidden]{display:none!important}\n.wrap{min-height:100%;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}\n.card{background:#fff;border-radius:22px;max-width:420px;width:100%;box-shadow:0 30px 70px rgba(0,0,0,.45);overflow:hidden}\n.card.admwide{max-width:960px}\n.adm-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;align-items:start}\n@media(max-width:760px){.adm-grid{grid-template-columns:1fr;gap:0}}\n.annrow{display:flex;gap:8px;align-items:flex-start;border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin-bottom:6px}\n.annrow .m{flex:1;min-width:0;font-size:13px;color:var(--ink2);white-space:pre-wrap;word-break:break-word}\n.annrow .mt{display:block;color:var(--muted);font-size:11px;margin-top:2px}\n.annrow .btn,.acrow .btn{width:auto;flex:0 0 auto;margin-top:0}\n.acrow{display:flex;gap:6px;align-items:center;margin-bottom:6px}\n.settings{margin-top:14px;border:1px solid var(--line);border-radius:12px;background:var(--soft);padding:0 12px}\n.settings>summary{cursor:pointer;list-style:none;padding:11px 2px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}\n.settings>summary::-webkit-details-marker{display:none}\n.settings>summary::before{content:\"\\2699  \"}\n.settings[open]{padding-bottom:12px}\n/* account cards (admin dashboard) */\n.acc{border:1px solid var(--line);border-radius:12px;background:var(--soft,#f8fafc);padding:10px 12px;margin-bottom:8px}\n.acc-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.acc-dot{width:9px;height:9px;border-radius:50%;flex:0 0 auto;box-shadow:0 0 0 2px #fff}\n.acc-eid{font-weight:700;font-size:13px}\n.acc-nick{color:var(--muted);font-size:12px}\n.acc-role{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#7c3aed;border:1px solid #ddd6fe;background:#f5f3ff;border-radius:6px;padding:1px 6px}\n.acc-role.super{color:#b91c1c;border-color:#fecaca;background:#fef2f2}\n.acc-badge{margin-left:auto;font-size:11px;color:var(--muted);white-space:nowrap}\n.acc-a{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:9px}\n.acc-a .acd{flex:1;min-width:130px;padding:6px}\n.acc-ver{font-size:12px;color:var(--muted);flex:1}\n.btn.mini{width:auto;padding:5px 10px;font-size:12px;margin:0}\n.btn.mini.danger{color:var(--red)}\n.btn.mini.on{background:#dcfce7;color:#15803d;border-color:#86efac}\n#clThreadTitle span{font-weight:700}\n.top{background:linear-gradient(135deg,var(--bluedk),var(--blue2));color:#fff;padding:22px 24px}\n.top h1{margin:0;font-size:22px;font-weight:600;letter-spacing:.14em}\n.top h1 b{color:#93c5fd}\n.top p{margin:4px 0 0;color:#bfdbfe;font-size:12.5px}\n.body{padding:20px 24px 24px}\n.tabs{display:flex;gap:4px;background:var(--soft);border-radius:12px;padding:4px;margin-bottom:16px}\n.tabs button{flex:1;background:none;color:var(--ink2);padding:8px;border-radius:9px}\n.tabs button.on{background:#fff;color:var(--blue);box-shadow:0 1px 3px rgba(15,23,42,.12)}\nlabel{display:block;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin:12px 0 4px}\ninput,select{width:100%;background:#f8fafc;border:1px solid var(--line2);border-radius:12px;padding:10px 12px;color:var(--ink)}\ninput:focus,select:focus{outline:none;box-shadow:0 0 0 4px rgba(37,99,235,.18)}\n.btn{width:100%;background:var(--blue);color:#fff;padding:11px;margin-top:16px}\n.btn:hover{background:var(--bluedk)}\n.btn.sec{background:var(--soft);color:var(--ink);border:1px solid var(--line2)}\n.btn.sec:hover{background:var(--line)}\n.btn.grn{background:var(--green)}\n.msg{font-size:13px;min-height:18px;margin-top:10px}\n.msg.err{color:var(--red)}.msg.ok{color:var(--green)}\n.link{display:block;text-align:center;margin-top:14px;font-size:12.5px;color:var(--muted);cursor:pointer;background:none;width:100%}\n.link:hover{color:var(--blue)}\n.hint{font-size:12px;color:var(--muted);margin-top:4px}\n.adm textarea{width:100%;min-height:64px;background:#f8fafc;border:1px solid var(--line2);border-radius:12px;padding:10px 12px;font:inherit;resize:vertical}\n.chk{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13.5px;color:var(--ink2)}\n.chk input{width:16px;height:16px}\n.rowbtns{display:flex;gap:8px;margin-top:16px}\n.rowbtns .btn{margin-top:0}\n/* mei fullscreen */\n#screen-mei{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;background:#0f172a}\n.meibar{display:flex;align-items:center;gap:12px;padding:8px 14px;background:linear-gradient(135deg,var(--bluedk),var(--blue2));color:#fff;flex:0 0 auto}\n.meibar b{font-weight:600;letter-spacing:.08em}\n.meibar .who{font-size:12px;color:#bfdbfe}\n.meibar .sp{flex:1}\n.meibar button{background:rgba(255,255,255,.14);color:#fff;padding:6px 12px;font-size:13px}\n.meibar button:hover{background:rgba(255,255,255,.26)}\n#meiFrame{flex:1;border:0;width:100%;background:#fff}\n/* announcement toasts (over everything) */\n#toasts{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:8px;width:min(420px,calc(100% - 24px));pointer-events:none}\n.toast{pointer-events:auto;background:#fff;color:var(--ink);border-left:5px solid var(--blue);border-radius:14px;box-shadow:0 18px 45px rgba(0,0,0,.35);padding:12px 34px 12px 14px;position:relative;animation:tin .25s ease}\n.toast b{display:block;font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:var(--blue);margin-bottom:3px}\n.toast .x{position:absolute;top:6px;right:9px;background:none;border:0;color:#94a3b8;font-size:17px;cursor:pointer}\n@keyframes tin{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}\n/* messages (hidden chat) */\n#chatEmojiPop{position:absolute;bottom:calc(100% + 6px);left:8px;z-index:5;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 40px rgba(15,23,42,.25);padding:8px;width:min(310px,80vw)}\n#chatEmojiPop[hidden]{display:none}\n#chatEmojiPop .et{display:flex;gap:4px;margin-bottom:6px;border-bottom:1px solid var(--line);padding-bottom:6px}\n#chatEmojiPop .et button{border:0;background:none;font-size:17px;padding:3px 6px;border-radius:7px;cursor:pointer}#chatEmojiPop .et button.on{background:var(--soft)}\n#chatEmojiPop .eg{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;max-height:190px;overflow:auto}\n#chatEmojiPop .eg button{border:0;background:none;font-size:21px;padding:4px 0;border-radius:8px;cursor:pointer}#chatEmojiPop .eg button:hover{background:var(--soft)}\n.bgv{color:var(--muted);font-weight:500;margin-left:4px}\n#screen-bg input[type=range]{width:100%;accent-color:var(--blue2)}\n.bgprev{position:relative;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#f8fafc;border:1px solid var(--line);box-shadow:inset 0 0 0 1px rgba(15,23,42,.04)}\n.bgprev .pv-h{position:absolute;left:0;right:0;top:0;height:15%;background:linear-gradient(135deg,#0f172a,#2563eb)}\n.bgprev .pv-l{position:absolute;left:4%;top:21%;width:52%;bottom:6%;display:flex;flex-direction:column;gap:6%}\n.bgprev .pv-r{position:absolute;right:4%;top:21%;width:34%;bottom:6%;display:flex;flex-direction:column;gap:6%}\n.bgprev i{display:block;height:9%;border-radius:6px;background:#e2e8f0}.bgprev i.tall{flex:1}.bgprev b{display:block;height:9%;border-radius:6px;background:#2563eb}\n.bglayer{position:absolute;inset:0;pointer-events:none;background-repeat:no-repeat}\n#chatLogPanel,#fbPanel{position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}\n.fbitem{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:8px;background:var(--soft)}\n.fbitem.done{opacity:.55}\n.fbitem .fbh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px}\n.fbcat{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:2px 7px;border-radius:999px;background:#e0edff;color:var(--blue2)}\n.fbcat.fix{background:#fee2e2;color:#b91c1c}.fbcat.feature{background:#dcfce7;color:#15803d}.fbcat.reco{background:#fef3c7;color:#92400e}\n.fbitem .fbtxt{font-size:14px;color:var(--ink);white-space:pre-wrap;word-break:break-word}\n.fbitem .fbmeta{font-size:11px;color:var(--muted)}\n.fbitem .fba{display:flex;gap:6px;margin-top:8px}\n/* Messages: a medium floating window (not a full-screen overlay), with a people list on the side for quick switching */\n#chatPanel{position:fixed;inset:auto 16px 16px auto;z-index:2147483600;background:none;display:block;padding:0}\n#chatPanel .chatcard{width:min(760px,94vw);height:min(560px,82vh)}\n.chat2{flex-direction:row}\n.chatside{display:flex;flex-direction:column;width:208px;flex:0 0 208px;border-right:1px solid var(--line);min-height:0}\n.chatside .chatconvos{max-height:none;flex:1;border-bottom:0}\n.chatmain{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0}\n#chatThreadWrap:not([hidden]) + #chatEmpty{display:none}\n@media(max-width:600px){ #chatPanel{inset:8px} #chatPanel .chatcard{width:auto;height:auto} .chat2{flex-direction:column} .chatside{width:auto;flex:0 0 auto;border-right:0;border-bottom:1px solid var(--line)} .chatside .chatconvos{max-height:30vh} }\n.chatcard{background:#fff;border-radius:18px;width:min(560px,100%);max-height:86vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.5)}\n.chathead{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,var(--bluedk),var(--blue2));color:#fff;padding:12px 16px}\n.chathead b{font-size:15px;flex:1;letter-spacing:.04em}\n.chathead .x{background:rgba(255,255,255,.18);color:#fff;border-radius:9px;padding:3px 11px;font-size:17px;line-height:1}\n.chatbody{display:flex;flex-direction:column;min-height:0;flex:1}\n.chatnew{display:flex;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)}\n.chatnew input{flex:1}\n.chatnew button,.chatsend button{flex:0 0 auto;width:auto;margin:0}\n.chatconvos{max-height:130px;overflow:auto;padding:6px 10px;border-bottom:1px solid var(--line)}\n.convo{display:block;width:100%;text-align:left;background:var(--soft);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin:4px 0;font-weight:600;font-size:13px}\n.convo.on{background:#e0edff;border-color:var(--blue2)}\n.convo .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);margin-left:6px;vertical-align:middle}\n.chatmsgs{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:6px;background:#f8fafc;min-height:140px}\n.bub{max-width:78%;padding:8px 11px;border-radius:14px;font-size:14px;line-height:1.4;word-break:break-word;white-space:pre-wrap}\n.bub i{display:block;font-size:10px;opacity:.6;font-style:normal;margin-top:3px}\n.bub.me{align-self:flex-end;background:var(--blue2);color:#fff;border-bottom-right-radius:4px}\n.bub.them{align-self:flex-start;background:#fff;border:1px solid var(--line);border-bottom-left-radius:4px}\n.chatsend{display:flex;gap:8px;padding:10px 14px;border-top:1px solid var(--line)}\n.chatsend input{flex:1}\n.logmsg{border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin-bottom:6px;font-size:13px;color:var(--ink2);white-space:pre-wrap;word-break:break-word}\n.logmsg b{color:var(--ink)}.logmsg i{font-style:normal;color:var(--muted);font-size:11px}\n";document.head.appendChild(_s);}catch(e){}
var _a=document.getElementById('app'); if(_a){ _a.innerHTML="<div class=\"wrap\" id=\"wrap\">\n\n  <!-- ===== AUTH ===== -->\n  <div class=\"card\" id=\"screen-auth\">\n    <div class=\"top\"><h1><b>Mei</b>Note</h1><p>Sign in to open your MeiNote</p></div>\n    <div class=\"body\">\n      <div class=\"tabs\"><button id=\"tabLogin\" class=\"on\">Log in</button><button id=\"tabReg\">Create account</button></div>\n\n      <div id=\"paneLogin\">\n        <label for=\"liEid\">EID</label><input id=\"liEid\" autocomplete=\"username\" placeholder=\"Your EID\">\n        <label for=\"liPw\">Password</label><input id=\"liPw\" type=\"password\" autocomplete=\"current-password\">\n        <button class=\"btn\" id=\"btnLogin\">Log in</button>\n        <p class=\"msg\" id=\"liMsg\"></p>\n        <p style=\"margin:6px 0 0;text-align:center\"><a href=\"#\" id=\"liForgot\" style=\"font-size:13px;color:var(--blue2);font-weight:600\">Forgot password?</a></p>\n        <div id=\"liForgotBox\" hidden style=\"margin-top:10px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--soft);font-size:13px\"></div>\n        <button class=\"link\" id=\"toAdmin\">Admin access</button>\n        <div id=\"buildTag\" style=\"text-align:center;margin-top:10px;opacity:.55;font-size:10px;letter-spacing:.03em\"></div>\n      </div>\n\n      <div id=\"paneReg\" hidden>\n        <label for=\"rgEid\">EID (your username)</label><input id=\"rgEid\" placeholder=\"Your EID\"><div class=\"hint\">Use your EID. This is your username.</div>\n        <label for=\"rgSched\">Your schedule</label>\n        <select id=\"rgSched\">\n          <option value=\"openers\">Openers \u00b7 09:00 \u2013 18:30</option>\n          <option value=\"midshift\">Midshifters A \u00b7 10:00 \u2013 19:30</option>\n          <option value=\"midshiftb\">Midshifters B \u00b7 10:30 \u2013 20:00</option>\n          <option value=\"closers\">Closers \u00b7 11:30 \u2013 21:00</option>\n        </select>\n        <div class=\"hint\">You can change this later \u2014 click your name at the top of MeiNote.</div>\n        <label for=\"rgPw\">Create a password</label><input id=\"rgPw\" type=\"password\" autocomplete=\"new-password\">\n        <label for=\"rgPw2\">Repeat password</label><input id=\"rgPw2\" type=\"password\" autocomplete=\"new-password\">\n        <button class=\"btn\" id=\"btnReg\">Create account</button>\n        <p class=\"msg\" id=\"rgMsg\"></p>\n      </div>\n\n      <div id=\"paneAdmin\" hidden>\n        <label for=\"adKey\">Admin key</label><input id=\"adKey\" type=\"password\" placeholder=\"Secret admin key\">\n        <button class=\"btn\" id=\"btnAdmin\">Log in as admin</button>\n        <p class=\"msg\" id=\"adMsg\"></p>\n        <button class=\"link\" id=\"backFromAdmin\">\u2190 Back to agent login</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- ===== ADMIN PANEL ===== -->\n  <div class=\"card adm admwide\" id=\"screen-adminpanel\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Admin</h1><p>Announcements &amp; settings</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n\n      <div>\n        <label for=\"apSendTxt\">Send an announcement to all MeiNote users</label>\n        <textarea id=\"apSendTxt\" placeholder=\"Type the announcement\u2026\"></textarea>\n        <div class=\"adm-grid\">\n          <div><label for=\"apSendSched\">Who sees it</label>\n            <select id=\"apSendSched\"><option value=\"all\">Everyone</option><option value=\"openers\">Openers only</option><option value=\"midshift\">Midshifters (A and B)</option><option value=\"midshiftb\">Midshifters B only</option><option value=\"closers\">Closers only</option></select></div>\n          <div><label for=\"apSendDur\">Show for</label>\n            <select id=\"apSendDur\"><option value=\"20\">20 seconds</option><option value=\"60\">1 minute</option><option value=\"300\">5 minutes</option><option value=\"1800\">30 minutes</option><option value=\"0\">Until I remove it</option></select></div>\n        </div>\n        <label class=\"chk\"><input type=\"checkbox\" id=\"apSendClose\" checked> Agents can close it</label>\n        <button class=\"btn\" id=\"apSend\">Send announcement now</button>\n        <p class=\"msg\" id=\"apSendMsg\"></p>\n        <label style=\"margin-top:12px\">Current announcements <span id=\"apAnnCount\" style=\"color:var(--muted);font-weight:500\"></span></label>\n        <div id=\"apAnnList\" style=\"max-height:30vh;overflow:auto\"></div>\n      </div>\n\n      <div>\n        <div class=\"rowbtns\"><button class=\"btn\" id=\"apAccounts\">Accounts &amp; access</button><button class=\"btn sec\" id=\"apChatLog\">Message log</button><button class=\"btn sec\" id=\"apFeedback\">Feedback <span id=\"apFbCount\" style=\"color:var(--muted);font-weight:500\"></span></button><button class=\"btn sec\" id=\"apBg\">Backgrounds</button><button class=\"btn sec\" id=\"apGreet\">Greetings</button></div>\n        <div class=\"rowbtns\"><button class=\"btn sec\" id=\"apMei\" hidden>\u2190 Back to MeiNote</button><button class=\"btn sec\" id=\"apLogout\">Log out</button></div>\n        <details class=\"settings\">\n          <summary>Settings</summary>\n          <label for=\"apToken\">Passcode \u2014 entered once, lets this computer send announcements and save changes (it stays here, never handed out)</label><input id=\"apToken\" type=\"password\" placeholder=\"Your passcode\">\n          <label for=\"apReg\" class=\"chk\"><input type=\"checkbox\" id=\"apReg\"> Allow agents to create new accounts</label>\n          <label for=\"apKey\">Change admin key (optional)</label><input id=\"apKey\" type=\"password\" placeholder=\"Leave blank to keep current\">\n          <label for=\"apRaw\">Update source</label><input id=\"apRaw\" placeholder=\"https://\u2026\">\n          <label for=\"apChatToken\">Chat passcode \u2014 turns on agent-to-agent messaging (one time)</label><input id=\"apChatToken\" type=\"password\" placeholder=\"Chat passcode\">\n          <button class=\"btn sec\" id=\"apChatEnable\">Enable messaging for everyone</button>\n          <div class=\"rowbtns\"><button class=\"btn sec\" id=\"apSave\">Save on this computer</button><button class=\"btn grn\" id=\"apExport\">Export portal \u25be</button></div>\n          <p class=\"msg\" id=\"apMsg\"></p>\n        </details>\n      </div>\n\n    </div></div>\n  </div>\n\n  <!-- ===== ACCOUNTS & ACCESS ===== -->\n  <div class=\"card adm admwide\" id=\"screen-accounts\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Accounts</h1><p>Who can access, their version, password resets</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n      <div>\n        <label>Registered / authorized EIDs <span id=\"acCount\" style=\"color:var(--muted);font-weight:500\"></span></label>\n        <input id=\"acSearch\" placeholder=\"Search EID or nickname\u2026\" style=\"margin-bottom:8px\">\n        <label class=\"chk\" style=\"margin:0 0 8px\"><input type=\"checkbox\" id=\"acChatOnly\"> Show only accounts with chat active</label>\n        <div id=\"acList\" style=\"max-height:52vh;overflow:auto\"></div>\n      </div>\n      <div>\n        <div id=\"acAdminCtrls\">\n          <label class=\"chk\"><input type=\"checkbox\" id=\"acMode\"> Only allow the EIDs listed (otherwise anyone can sign up)</label>\n          <label for=\"acNewEid\" style=\"margin-top:12px\">Add an EID</label>\n          <input id=\"acNewEid\" placeholder=\"EID\">\n          <label for=\"acNewDesign\">Version for this EID</label>\n          <select id=\"acNewDesign\"></select>\n          <button class=\"btn sec\" id=\"acAdd\">Add to list</button>\n        </div>\n        <div class=\"rowbtns\"><button class=\"btn grn\" id=\"acSave\">Save</button><button class=\"btn sec\" id=\"acBack\">\u2190 Back</button></div>\n        <p class=\"msg\" id=\"acMsg\"></p>\n        <p class=\"hint\" id=\"acHint\">Reset sends that agent to \u201ccreate a new password\u201d next login. Changes reach agents on their own within seconds.</p>\n      </div>\n    </div></div>\n  </div>\n\n  <div class=\"card adm admwide\" id=\"screen-greet\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Greetings</h1><p>Customize the greeting agents see when they open MeiNote \u2014 for everyone or for specific EIDs</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n      <div>\n        <label for=\"grTarget\">Who is this greeting for?</label>\n        <select id=\"grTarget\"></select>\n        <div class=\"rowbtns\" style=\"margin-top:6px\"><input id=\"grNewEid\" placeholder=\"Add an EID\u2026\" inputmode=\"numeric\" style=\"flex:1\"><button type=\"button\" class=\"btn sec mini\" id=\"grAddEid\">Add EID</button></div>\n        <label class=\"chk\" style=\"display:flex;gap:8px;align-items:center;margin-top:10px\"><input type=\"checkbox\" id=\"grOn\" style=\"width:18px;height:18px\"> Use this greeting</label>\n        <label for=\"grTitle\">Title</label>\n        <input id=\"grTitle\" placeholder=\"{part}, {name}!\">\n        <label for=\"grBody\">Message</label>\n        <textarea id=\"grBody\" rows=\"4\" placeholder=\"Welcome back \u2014 have a productive shift.\"></textarea>\n        <div class=\"hint\">You can use: <b>{name}</b> (nickname or EID) \u00b7 <b>{nick}</b> \u00b7 <b>{eid}</b> \u00b7 <b>{part}</b> (Good morning/afternoon/evening) \u00b7 <b>{day}</b> (Monday\u2026) \u00b7 <b>{date}</b> \u00b7 <b>{schedule}</b> \u00b7 <b>{start}</b> \u00b7 <b>{end}</b></div>\n        <div class=\"adm-grid\" style=\"grid-template-columns:1fr 1fr;gap:10px\">\n          <div><label for=\"grEmoji\">Icon</label><input id=\"grEmoji\" maxlength=\"4\" placeholder=\"\ud83d\udc4b\"></div>\n          <div><label for=\"grColor\">Color</label><input id=\"grColor\" type=\"color\" value=\"#15803d\" style=\"height:40px;padding:2px\"></div>\n          <div><label for=\"grStyle\">Style</label><select id=\"grStyle\"><option value=\"toast\">Small pop-up (corner)</option><option value=\"banner\">Banner across the top</option><option value=\"card\">Big card in the middle</option></select></div>\n          <div><label for=\"grDur\">Stays on screen</label><select id=\"grDur\"><option value=\"6\">6 seconds</option><option value=\"9\">9 seconds</option><option value=\"15\">15 seconds</option><option value=\"30\">30 seconds</option><option value=\"0\">Until closed</option></select></div>\n        </div>\n        <label class=\"chk\" style=\"display:flex;gap:8px;align-items:center;margin-top:8px\"><input type=\"checkbox\" id=\"grOnce\" style=\"width:18px;height:18px\"> Show only once a day</label>\n        <label class=\"chk\" style=\"display:flex;gap:8px;align-items:center\"><input type=\"checkbox\" id=\"grFx\" style=\"width:18px;height:18px\"> Add confetti \ud83c\udf89</label>\n        <div class=\"adm-grid\" style=\"grid-template-columns:1fr 1fr;gap:10px\" id=\"grDates\">\n          <div><label for=\"grFrom\">Show from (optional)</label><input id=\"grFrom\" type=\"date\"></div>\n          <div><label for=\"grUntil\">Until (optional)</label><input id=\"grUntil\" type=\"date\"></div>\n        </div>\n        <div class=\"hint\" id=\"grDatesHint\">Leave the dates empty to always show it. Handy for birthdays or welcome weeks.</div>\n        <div class=\"rowbtns\" style=\"margin-top:12px\"><button type=\"button\" class=\"btn\" id=\"grSave\">Save greetings</button><button type=\"button\" class=\"btn sec\" id=\"grPreview\">Preview</button><button type=\"button\" class=\"btn sec\" id=\"grDel\" hidden>Remove this EID's greeting</button><button type=\"button\" class=\"btn sec\" id=\"grBack\">\u2190 Back</button></div>\n        <div class=\"msg\" id=\"grMsg\"></div>\n      </div>\n      <div>\n        <label>Custom greetings</label>\n        <div id=\"grList\" class=\"hint\" style=\"display:flex;flex-direction:column;gap:6px\"></div>\n        <div class=\"hint\" style=\"margin-top:12px\">An agent with their own greeting sees that one (within its dates). Everyone else sees the default greeting. Changes reach agents the next time they open MeiNote.</div>\n      </div>\n    </div></div>\n  </div>\n  <div class=\"card adm admwide\" id=\"screen-bg\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Backgrounds</h1><p>Put a soft, see-through picture over any MeiNote design</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n      <div>\n        <label for=\"bgTarget\">Design</label>\n        <select id=\"bgTarget\"></select>\n        <p class=\"hint\" style=\"margin-top:4px\">\u201cAll designs\u201d is used unless a design has its own background.</p>\n        <label for=\"bgFile\" style=\"margin-top:10px\">Picture</label>\n        <input type=\"file\" id=\"bgFile\" accept=\"image/*\">\n        <p class=\"hint\" id=\"bgFileInfo\">No picture set for this design.</p>\n        <label for=\"bgOp\" style=\"margin-top:10px\">Picture strength <span id=\"bgOpV\" class=\"bgv\"></span> <span class=\"bgv\">(low = faint, high = solid)</span></label>\n        <input type=\"range\" id=\"bgOp\" min=\"3\" max=\"100\" step=\"1\">\n        <label for=\"bgZoom\">Zoom <span id=\"bgZoomV\" class=\"bgv\"></span></label>\n        <input type=\"range\" id=\"bgZoom\" min=\"20\" max=\"300\" step=\"1\">\n        <label for=\"bgX\">Left \u2194 right <span id=\"bgXV\" class=\"bgv\"></span></label>\n        <input type=\"range\" id=\"bgX\" min=\"0\" max=\"100\" step=\"1\">\n        <label for=\"bgY\">Up \u2195 down <span id=\"bgYV\" class=\"bgv\"></span></label>\n        <input type=\"range\" id=\"bgY\" min=\"0\" max=\"100\" step=\"1\">\n        <label for=\"bgFit\">Fit</label>\n        <select id=\"bgFit\"><option value=\"cover\">Fill the screen</option><option value=\"contain\">Show the whole picture</option><option value=\"tile\">Repeat as a pattern</option></select>\n        <label class=\"chk\"><input type=\"checkbox\" id=\"bgHideFlowers\"> Hide the design's drifting flowers</label>\n      </div>\n      <div>\n        <label>Preview</label>\n        <div id=\"bgPreview\" class=\"bgprev\"><div class=\"pv-h\"></div><div class=\"pv-l\"><i></i><i></i><i></i><b></b></div><div class=\"pv-r\"><i></i><i class=\"tall\"></i></div><div id=\"bgPrevLayer\" class=\"bglayer\"></div></div>\n        <div class=\"rowbtns\"><button class=\"btn grn\" id=\"bgSave\">Save</button><button class=\"btn sec\" id=\"bgReset\">Reset position</button><button class=\"btn sec\" id=\"bgRemove\">Remove</button><button class=\"btn sec\" id=\"bgBack\">\u2190 Back</button></div>\n        <p class=\"msg\" id=\"bgMsg\"></p>\n        <p class=\"hint\">Agents see it the next time MeiNote refreshes (within a couple of minutes, or when they reopen). The picture never blocks clicks. Only use pictures you have the rights to share.</p>\n      </div>\n    </div></div>\n  </div>\n\n</div>\n\n<!-- ===== MEINOTE FULLSCREEN (agent) ===== -->\n<div id=\"screen-mei\" hidden>\n  <div class=\"meibar\"><b id=\"meiTitle\">MEINOTE</b><span class=\"who\" id=\"meiWho\"></span><span class=\"sp\"></span><button id=\"meiQuiz\" style=\"margin-right:8px\" title=\"Test yourself on MeiNote content\">\ud83e\udde0 Quiz</button><button id=\"meiAdmin\" hidden style=\"margin-right:8px\">\u2699 Admin</button><button id=\"meiLogout\">Log out</button></div>\n  <iframe id=\"meiFrame\" title=\"MeiNote\" allow=\"display-capture; clipboard-write; clipboard-read\"></iframe>\n</div>\n\n<div id=\"toasts\"></div>\n\n<!-- ===== MESSAGES (agent, hidden \u2014 opened only by searching \"chat\" in MeiNote) ===== -->\n<div id=\"chatPanel\" hidden>\n  <div class=\"chatcard\">\n    <div class=\"chathead\"><b>Messages</b><button type=\"button\" class=\"x\" id=\"chatClose\" aria-label=\"Close\">&times;</button></div>\n    <div class=\"chatbody chat2\">\n      <div class=\"chatside\">\n        <div class=\"chatnew\"><input id=\"chatNewEid\" placeholder=\"EID to message\u2026\" inputmode=\"numeric\"><button class=\"btn\" id=\"chatStart\">Start</button></div>\n        <div class=\"chatconvos\" id=\"chatConvos\"></div>\n      </div>\n      <div class=\"chatmain\">\n        <div id=\"chatThreadWrap\" hidden style=\"display:flex;flex-direction:column;min-height:0;flex:1\">\n          <div style=\"padding:8px 14px;font-size:12px;color:var(--muted);border-bottom:1px solid var(--line)\" id=\"chatWith\"></div>\n          <div class=\"chatmsgs\" id=\"chatMsgs\"></div>\n          <div class=\"chatsend\" style=\"position:relative\"><button type=\"button\" id=\"chatEmojiBtn\" title=\"Emoji\" aria-label=\"Insert emoji\" style=\"border:0;background:none;font-size:21px;cursor:pointer;padding:0 6px\">\ud83d\ude0a</button><input id=\"chatInput\" placeholder=\"Type a message\u2026\"><button class=\"btn\" id=\"chatSendBtn\">Send</button><div id=\"chatEmojiPop\" hidden></div></div>\n          <p class=\"msg err\" id=\"chatMsg\" style=\"padding:0 14px;min-height:0\"></p>\n        </div>\n        <div id=\"chatEmpty\" style=\"flex:1;display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:13px;padding:24px;text-align:center\">Pick a conversation on the left, or start one with an EID.</div>\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- ===== MESSAGE LOG (admin only) ===== -->\n<div id=\"chatLogPanel\" hidden>\n  <div class=\"chatcard\">\n    <div class=\"chathead\"><b>Message log</b><button type=\"button\" class=\"x\" id=\"clClose\" aria-label=\"Close\">&times;</button></div>\n    <div class=\"chatbody\">\n      <div class=\"chatconvos\" id=\"clList\" style=\"max-height:38vh\"></div>\n      <div id=\"clThread\" hidden style=\"flex:1;min-height:0;display:flex;flex-direction:column\">\n        <div style=\"padding:8px 14px;font-weight:600;border-bottom:1px solid var(--line)\" id=\"clThreadTitle\"></div>\n        <div class=\"chatmsgs\" id=\"clMsgs\" style=\"background:#fff\"></div>\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- ===== FEEDBACK (admin only) ===== -->\n<div id=\"fbPanel\" hidden>\n  <div class=\"chatcard\">\n    <div class=\"chathead\"><b>Feedback from agents</b><button type=\"button\" class=\"x\" id=\"fbClose\" aria-label=\"Close\">&times;</button></div>\n    <div class=\"chatbody\">\n      <div id=\"fbList\" style=\"padding:10px 14px;overflow:auto;max-height:80vh\"></div>\n    </div>\n  </div>\n</div>\n\n<!-- ===== NICKNAME ===== -->\n<div id=\"nickModal\" hidden style=\"position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px\">\n  <div class=\"chatcard\" style=\"max-width:380px\">\n    <div class=\"chathead\"><b>Your profile</b><button type=\"button\" class=\"x\" id=\"nickClose\" aria-label=\"Close\">&times;</button></div>\n    <div style=\"padding:16px\">\n      <label for=\"nickInput\" style=\"color:var(--muted)\">Nickname \u2014 we\u2019ll greet you with this when you log in</label>\n      <input id=\"nickInput\" placeholder=\"Nickname\">\n      <label class=\"chk\" style=\"display:flex;align-items:center;gap:8px;margin-top:10px;color:var(--ink)\"><input type=\"checkbox\" id=\"nickHide\" style=\"width:18px;height:18px\"> Show my nickname instead of my EID</label>\n      <div class=\"hint\" style=\"margin-top:2px\">Others see your nickname in chat and on leaderboards. Admins can still see your EID.</div>\n      <div style=\"display:flex;align-items:center;gap:12px;margin-top:12px\">\n        <span id=\"nickPicPrev\"></span>\n        <div style=\"display:flex;flex-direction:column;gap:6px\">\n          <label class=\"btn sec mini\" style=\"cursor:pointer;margin:0\">\ud83d\udcf7 Choose profile picture<input type=\"file\" id=\"nickPic\" accept=\"image/*\" hidden></label>\n          <button type=\"button\" class=\"btn sec mini\" id=\"nickPicDel\">Remove picture</button>\n        </div>\n      </div>\n      <div class=\"hint\">Your picture is shown to other agents (chat, leaderboards). It's shrunk to a small square.</div>\n      <label for=\"nickSched\" style=\"color:var(--muted);margin-top:12px;display:block\">Your schedule \u2014 sets your shift countdown and reminders</label>\n      <select id=\"nickSched\">\n          <option value=\"openers\">Openers \u00b7 09:00 \u2013 18:30</option>\n          <option value=\"midshift\">Midshifters A \u00b7 10:00 \u2013 19:30</option>\n          <option value=\"midshiftb\">Midshifters B \u00b7 10:30 \u2013 20:00</option>\n          <option value=\"closers\">Closers \u00b7 11:30 \u2013 21:00</option>\n      </select>\n      <div class=\"hint\" id=\"nickSchedHint\">Your design stays the same when you change your schedule.</div>\n      <button class=\"btn\" id=\"nickSave\" style=\"margin-top:12px\">Save</button>\n    </div>\n  </div>\n</div>"; }

(function(){
"use strict";
var CFG = JSON.parse(document.getElementById("portal-cfg").textContent);
var MEI = JSON.parse(document.getElementById("portal-mei").textContent);
var LS_USERS="meinote.portal.users", LS_SESS="meinote.portal.session", LS_CFG="meinote.portal.localcfg", LS_SEEN="meinote.portal.seen";
var SCHED={openers:"OPENERS · 09:00–18:30",midshift:"MIDSHIFTERS A · 10:00–19:30",midshiftb:"MIDSHIFTERS B · 10:30–20:00",closers:"CLOSERS · 11:30–21:00"};
// A skin (colour/flower) is independent of the schedule. This drives the real shift label + countdown,
// injected into whichever skin the agent is given, so any skin works on any schedule.
var SCHEDINFO={
 openers:{name:"Openers", start:"09:00", end:"18:30", legacy:"index_openers.html"},
 midshift:{name:"Midshifters A", start:"10:00", end:"19:30", legacy:"index_midshift.html"},
 midshiftb:{name:"Midshifters B", start:"10:30", end:"20:00", legacy:"index_midshift.html", std:"midshift"},
 closers:{name:"Closers", start:"11:30", end:"21:00", legacy:"index_closers.html"}
};
function schedOf(user){ var s=(user&&user.schedule)||"openers"; return SCHEDINFO[s]?s:"openers"; }
// Rewrite the skin's built-in MEINOTE config so it shows the agent's actual schedule, not the skin's baked midshift.
function applySchedule(html,user){
  var S=SCHEDINFO[schedOf(user)]; if(!S) return html;
  return html
    .replace(/shift:\s*"[^"]*"/, 'shift: "'+S.name+'"')
    .replace(/shiftStart:\s*"[^"]*"/, 'shiftStart: "'+S.start+'"')
    .replace(/shiftEnd:\s*"[^"]*"/, 'shiftEnd: "'+S.end+'"')
    .replace(/legacyPage:\s*"[^"]*"/, 'legacyPage: "'+S.legacy+'"');
}

try{ var lc=JSON.parse(localStorage.getItem(LS_CFG)); if(lc){ for(var k in lc) if(lc[k]!=null) CFG[k]=lc[k]; } }catch(e){}

function $(id){return document.getElementById(id);}
function jset(k,v){try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
function jget(k,d){try{var v=JSON.parse(localStorage.getItem(k));return v==null?d:v;}catch(e){return d;}}
function hex(buf){return [].map.call(new Uint8Array(buf),function(x){return x.toString(16).padStart(2,"0");}).join("");}
function djb2(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))>>>0;return h.toString(16);}
async function shaLike(stored,s){ return (String(stored||"").indexOf("j:")===0) ? "j:"+djb2(s) : sha(s); }
async function sha(s){ if(window.crypto&&crypto.subtle){try{return "s:"+hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s)));}catch(e){}} return "j:"+djb2(s); }
async function sha256hex(s){ return hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(s))); }
function randSalt(){ return hex(crypto.getRandomValues(new Uint8Array(12)).buffer); }
/* ---------- cloud sign-in: the same EID + password works on any PC ----------
   A slow PBKDF2 verifier (never the password) is kept in the agent's account-directory record. */
var PV_ITER=150000;
async function pbkdf2hex(pw,saltHex,iter){
  var key=await crypto.subtle.importKey("raw",new TextEncoder().encode(pw),"PBKDF2",false,["deriveBits"]);
  var salt=new Uint8Array(saltHex.match(/../g).map(function(h){return parseInt(h,16);}));
  return hex(await crypto.subtle.deriveBits({name:"PBKDF2",hash:"SHA-256",salt:salt,iterations:iter||PV_ITER},key,256));
}
async function makeVerifier(pw,epoch){ var s=hex(crypto.getRandomValues(new Uint8Array(16)).buffer); return {s:s,i:PV_ITER,h:await pbkdf2hex(pw,s,PV_ITER),e:epoch||0,t:Date.now()}; }
async function checkVerifier(pv,pw){ try{ return !!(pv&&pv.s&&pv.h) && (await pbkdf2hex(pw,pv.s,pv.i||PV_ITER))===pv.h; }catch(e){ return false; } }
async function acctPath(eid){ return "accounts/"+(await chatHash("acct:"+String(eid).toLowerCase()))+".json"; }
async function cloudAccount(eid){                 // the agent's shared account record (null if none / offline)
  var p=await acctPath(eid), d=await chatRawJson(p);
  if(!d || !d.pv){ try{ if(await loadChatToken()){ var r=await chatApiGet(p); if(r && !r.error && r.json) d=r.json; } }catch(e){} }  // raw can lag a few minutes
  return d||null;
}
function cloudPvValid(cl,rec){ return !!(cl && cl.pv && cl.pv.h) && (cl.pv.e||0) >= ((rec&&rec.pwepoch)||0); }   // an admin reset makes the old one stale
async function saveVerifier(user,pw){             // publish the verifier so other PCs can sign in
  if(!window.crypto || !crypto.subtle) return false;
  var pv; try{ pv=await makeVerifier(pw,user.pwepoch||0); }catch(e){ return false; }
  var ok=await pushVerifier(user,pv);
  if(!ok){ var us=jget(LS_USERS,{}), kk=user.eid.toLowerCase(); if(us[kk]){ us[kk].pvPending=pv; jset(LS_USERS,us); } }   // retried later
  return ok;
}
async function retryPendingVerifier(user){        // a backup that failed earlier (offline, blocked) is retried quietly
  var us=jget(LS_USERS,{}), u=us[String(user.eid).toLowerCase()];
  if(u && u.pvPending && !u.pvSynced) await pushVerifier(u,u.pvPending);
}
async function pushVerifier(user,pv){
  if(!CFG.chatRaw) return false;
  try{
    if(!(await loadChatToken())) return false;
    var ok=await chatPutRetry(await acctPath(user.eid), function(o){ o.eid=user.eid; o.nick=(user.nick||o.nick||""); o.schedule=(user.schedule||o.schedule); o.design=(user.design||o.design||"standard"); if(!o.created)o.created=user.created||Date.now(); o.last=Date.now(); o.chat=true; o.pv=pv; }, "account");
    if(ok){ var users=jget(LS_USERS,{}), k=user.eid.toLowerCase(); if(users[k]){ users[k].pvSynced=true; delete users[k].pvPending; jset(LS_USERS,users); } }
    return ok;
  }catch(e){ return false; }
}
function lsraw(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function lsSetRaw(k,v){try{if(v)localStorage.setItem(k,v);else localStorage.removeItem(k);}catch(e){}}
function b64enc(str){var u=new TextEncoder().encode(str),s="";for(var i=0;i<u.length;i++)s+=String.fromCharCode(u[i]);return btoa(s);}
function b64dec(b){var s=atob((b||"").replace(/\s+/g,"")),u=new Uint8Array(s.length);for(var i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new TextDecoder("utf-8").decode(u);}

/* ---------- screens ---------- */
var SCREENS=["screen-auth","screen-adminpanel","screen-accounts","screen-bg","screen-greet"];
function show(id){ SCREENS.forEach(function(s){ $(s).hidden=s!==id; }); $("wrap").hidden=false; $("screen-mei").hidden=true; }

/* ---------- announcement notifications ---------- */
var pollTimer=null, chatTimer=null, hbTimer=null, mySchedule=null, annToasts={};
function ping(){ try{var a=new (window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator(),g=a.createGain();o.connect(g);g.connect(a.destination);o.type="sine";o.frequency.value=880;g.gain.setValueAtTime(.0001,a.currentTime);g.gain.exponentialRampToValueAtTime(.35,a.currentTime+.02);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+.5);o.start();o.stop(a.currentTime+.52);}catch(e){} }
function beepTwice(){ try{ var a=new (window.AudioContext||window.webkitAudioContext)(); [0,0.26].forEach(function(off){ var o=a.createOscillator(),g=a.createGain(); o.connect(g); g.connect(a.destination); o.type="sine"; o.frequency.value=880; var t0=a.currentTime+off; g.gain.setValueAtTime(.0001,t0); g.gain.exponentialRampToValueAtTime(.4,t0+.02); g.gain.exponentialRampToValueAtTime(.0001,t0+.17); o.start(t0); o.stop(t0+.19); }); var timer=setTimeout(stop,550);
  function stop(){ clearTimeout(timer); if(a.state!=="closed") a.close().catch(function(){}); }
  return stop;
}catch(e){} }
function annDismissed(){ try{return JSON.parse(localStorage.getItem("meinote.portal.anndismiss"))||{};}catch(e){return {};} }
function markDismissed(id){ var d=annDismissed(); d[id]=1; try{localStorage.setItem("meinote.portal.anndismiss",JSON.stringify(d));}catch(e){} }
function removeAnn(id){ var r=annToasts[id]; if(r){ if(r.timer)clearTimeout(r.timer); if(r.stopSound)r.stopSound(); if(r.el&&r.el.parentNode)r.el.remove(); delete annToasts[id]; } }
function annSeen(){ try{return JSON.parse(localStorage.getItem("meinote.portal.annseen"))||{};}catch(e){return {};} }
function saveSeen(s){ try{localStorage.setItem("meinote.portal.annseen",JSON.stringify(s));}catch(e){} }
function showAnn(a, firstSeen, isNew){
  var stopSound=isNew?beepTwice():null;
  try{ if(isNew&&window.Notification&&Notification.permission==="granted") new Notification("MeiNote announcement",{body:a.message,silent:true}); }catch(e){}
  var t=document.createElement("div"); t.className="toast";
  var b=document.createElement("b"); b.textContent="Announcement"; t.appendChild(b);
  t.appendChild(document.createTextNode(a.message));
  if(a.closable){ var x=document.createElement("button"); x.className="x"; x.setAttribute("aria-label","Dismiss"); x.innerHTML="&times;"; x.onclick=function(){ markDismissed(a.id); removeAnn(a.id); }; t.appendChild(x); }
  $("toasts").appendChild(t);
  var rec={el:t,timer:null,stopSound:stopSound};
  if(stopSound){
    var mute=document.createElement("button");
    mute.type="button"; mute.textContent="Mute alert";
    mute.style.cssText="display:block;margin-top:8px;padding:4px 8px;border:1px solid currentColor;border-radius:6px";
    mute.onclick=function(){ stopSound(); rec.stopSound=null; mute.remove(); };
    t.appendChild(mute);
  }
  if(a.duration>0){ rec.timer=setTimeout(function(){ removeAnn(a.id); }, Math.max(1000,((firstSeen||Date.now())+a.duration*1000)-Date.now())); }
  annToasts[a.id]=rec;
}
function poll(){
  if(!CFG.announceRaw) return;
  fetch(CFG.announceRaw+(CFG.announceRaw.indexOf("?")<0?"?_=":"&_=")+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null;}).then(function(d){
    if(!d||!d.announcements) return;
    var now=Date.now(), dismissed=annDismissed(), seen=annSeen(), active={}, live={}, changed=false;
    d.announcements.forEach(function(a){
      if(!a||!a.id||!a.message) return;
      live[a.id]=1;
      var sch=a.schedule||"all", mySch=curUser?schedOf(curUser):"";        // match the agent's design OR their real schedule
      if(sch!=="all"&&sch!==mySchedule&&sch!==mySch&&!(sch==="midshift"&&mySch==="midshiftb")) return;
      if(a.closable && dismissed[a.id]) return;                          // this agent closed it
      var isNew=!seen[a.id];
      if(isNew){ seen[a.id]=now; changed=true; }                   // first time THIS device sees it
      if(a.duration>0 && (now-seen[a.id])>a.duration*1000) return;       // expired — timed from first view here, so a wrong device clock can't hide it
      active[a.id]=1; if(!annToasts[a.id]) showAnn(a, seen[a.id], isNew);
    });
    Object.keys(seen).forEach(function(id){ if(!live[id]){ delete seen[id]; changed=true; } });        // admin deleted it -> forget bookkeeping
    if(changed) saveSeen(seen);
    var dchg=false; Object.keys(dismissed).forEach(function(id){ if(!live[id]){ delete dismissed[id]; dchg=true; } });
    if(dchg) try{localStorage.setItem("meinote.portal.anndismiss",JSON.stringify(dismissed));}catch(e){}
    Object.keys(annToasts).forEach(function(id){ if(!active[id]) removeAnn(id); });   // removed / expired / dismissed
  }).catch(function(){});
}
function startAnnounce(schedule){
  mySchedule=schedule;
  try{ if(window.Notification&&Notification.permission==="default") Notification.requestPermission(); }catch(e){}
  if(pollTimer){clearInterval(pollTimer);pollTimer=null;} if(chatTimer){clearInterval(chatTimer);chatTimer=null;}
  poll(); pollTimer=setInterval(function(){ poll(); reconcile(); if(curShift && Date.now()-lastUpdCheck>90000){ lastUpdCheck=Date.now(); checkUpdate(curShift,curUser); refreshBackground(); } }, 4000);
  pollChat(); chatTimer=setInterval(pollChat, 2000);   // messages feel near-instant
  if(hbTimer){clearInterval(hbTimer);} hbTimer=setInterval(function(){ if(CHAT.token && curUser){ publishDirectory(curUser); retryPendingVerifier(curUser); } }, 300000);   // chat-presence heartbeat for the admin dashboard
}
function stopAnnounce(){ if(pollTimer){clearInterval(pollTimer);pollTimer=null;} if(chatTimer){clearInterval(chatTimer);chatTimer=null;} if(hbTimer){clearInterval(hbTimer);hbTimer=null;} Object.keys(annToasts).forEach(removeAnn); mySchedule=null; }

/* ---------- auth tabs ---------- */
function tab(which){
  $("tabLogin").classList.toggle("on",which==="login");
  $("tabReg").classList.toggle("on",which==="reg");
  $("paneLogin").hidden=which!=="login"; $("paneReg").hidden=which!=="reg"; $("paneAdmin").hidden=true;
  $("tabReg").style.display = CFG.allowRegister ? "" : "none";
}
$("tabLogin").onclick=function(){tab("login");};
$("tabReg").onclick=function(){tab("reg");};
$("toAdmin").onclick=function(){ $("paneLogin").hidden=true; $("paneReg").hidden=true; $("paneAdmin").hidden=false; $("adKey").focus(); };
$("backFromAdmin").onclick=function(){tab("login");};

/* ---------- access control (admin-managed list in the repo) ---------- */
/* Exclusive designs come from the server manifest (versions.json) so a NEW design
   you publish shows up and plays for agents without anyone re-downloading the portal.
   The pink one is seeded here only as an offline fallback. */
var VERSIONS={ pink:{label:"Midshift 💗 (pink)", file:"index_openers_ilovechrissandra_offline.html", bar:"MIDSHIFT 💗"} };
var DESIGNS={standard:"Standard (by schedule)", pink:"Midshift 💗 (pink)"};
function rebuildDesigns(){
  DESIGNS={standard:"Standard (by schedule)"};
  Object.keys(VERSIONS).forEach(function(k){ var v=VERSIONS[k]||{}; DESIGNS[k]=v.label||k; });  // skins are pure colour/flower; the schedule label is separate (SCHED/SCHEDINFO)
}
function lsVersions(){ try{ var j=JSON.parse(localStorage.getItem("meinote.portal.versions")); return j&&j.designs; }catch(e){ return null; } }
async function loadVersions(){
  var cached=lsVersions(); if(cached) VERSIONS=cached;
  if(CFG.versionsRaw){
    try{
      var r=await fetch(CFG.versionsRaw+(CFG.versionsRaw.indexOf("?")<0?"?_=":"&_=")+Date.now(),{cache:"no-store"});
      if(r.ok){ var j=await r.json(); if(j&&j.designs){ VERSIONS=j.designs; try{localStorage.setItem("meinote.portal.versions",JSON.stringify(j));}catch(e){} } }
    }catch(e){}
  }
  rebuildDesigns(); return VERSIONS;
}
function fileFor(shift){ if(CFG.files&&CFG.files[shift]) return CFG.files[shift]; if(VERSIONS[shift]&&VERSIONS[shift].file) return VERSIONS[shift].file; return null; }
var accessCache=null;
async function loadAccess(){
  if(!CFG.accessRaw) return null;
  try{
    var r=await fetch(CFG.accessRaw+(CFG.accessRaw.indexOf("?")<0?"?_=":"&_=")+Date.now(),{cache:"no-store"});
    if(r.ok){ var j=await r.json(); j.users=j.users||{};
      // Stale-CDN guard: raw.githubusercontent can serve a pre-save copy for a few minutes.
      // Never let an older copy clobber a newer one we already hold (e.g. a just-saved restore).
      if(accessCache && Number(accessCache.ts||0) > Number(j.ts||0)) return accessCache;
      accessCache=j; try{localStorage.setItem("meinote.portal.access",JSON.stringify(j));}catch(e){} return j; }
    if(r.status===404) return null;                 // no list yet -> open
    return accessCache || safeLocalAccess();
  }catch(e){ return accessCache || safeLocalAccess(); }
}
function safeLocalAccess(){ try{ return JSON.parse(localStorage.getItem("meinote.portal.access")); }catch(e){ return null; } }

/* ---------- register (EID + schedule + password) ---------- */
$("btnReg").onclick=async function(){
  var eid=$("rgEid").value.trim(), sched=$("rgSched").value, pw=$("rgPw").value, pw2=$("rgPw2").value, m=$("rgMsg"); m.className="msg";
  if(!eid){ m.className="msg err"; m.textContent="Enter your EID."; return; }
  if(!pw){ m.className="msg err"; m.textContent="Enter a password."; return; }
  if(pw!==pw2){ m.className="msg err"; m.textContent="Passwords don't match."; return; }
  var users=jget(LS_USERS,{}), key=eid.toLowerCase();
  if(users[key]){ m.className="msg err"; m.innerHTML="That EID already has an account on this PC — log in instead. <a href=\"#\" id=\"rgForgot\">Forgot the password?</a>"; $("rgForgot").onclick=function(e){ e.preventDefault(); $("liEid").value=eid; tab("login"); $("liForgot").click(); }; return; }
  m.className="msg"; m.textContent="Checking…";
  var acc=await loadAccess(), rec=acc&&acc.users[key];
  if(acc && acc.mode==="allowlist" && !rec){ m.className="msg err"; m.textContent="Your EID isn't authorized yet. Ask your admin to add it."; return; }
  if(!acc && !CFG.allowRegister){ m.className="msg err"; m.textContent="New sign-ups are turned off."; return; }
  var cl=null; try{ cl=await cloudAccount(eid); }catch(e){}
  if(cloudPvValid(cl,rec)){ m.className="msg err"; m.textContent="This EID already has an account. Use Log in with your existing password (it works on any PC), or ask your admin to reset it."; $("liEid").value=eid; return; }
  var design=(rec&&rec.design)||(cl&&cl.design)||"standard", pwepoch=(rec&&rec.pwepoch)||0, salt=randSalt();
  users[key]={eid:eid, nick:(cl&&cl.nick)||"", schedule:sched, design:design, pwepoch:pwepoch, salt:salt, hash:await sha(salt+"|"+pw), created:Date.now()}; jset(LS_USERS,users);
  m.textContent="Saving your account…";
  await saveVerifier(users[key],pw);          // so this EID + password also works on other PCs
  jset(LS_SESS,{eid:eid}); m.textContent=""; enterMei(users[key]);
};

/* ---------- login ---------- */
$("btnLogin").onclick=async function(){
  var eid=$("liEid").value.trim(), pw=$("liPw").value, m=$("liMsg"); m.className="msg";
  var key=eid.toLowerCase(), users=jget(LS_USERS,{}), u=users[key];
  if(!eid){ m.className="msg err"; m.textContent="Enter your EID."; return; }
  if(!u){
    // Not on this PC yet: sign in with the account saved in the shared directory.
    m.textContent="Looking up your account…";
    var acc0=await loadAccess(), rec0=acc0&&acc0.users[key], cl=null;
    try{ cl=await cloudAccount(eid); }catch(e){}
    if(acc0 && acc0.mode==="allowlist" && !rec0){ m.className="msg err"; m.textContent="Your EID isn't authorized yet. Ask your admin to add it."; return; }
    if(cloudPvValid(cl,rec0)){
      if(!(await checkVerifier(cl.pv,pw))){ m.className="msg err"; m.textContent="Wrong password."; return; }
      var salt0=randSalt();
      u={eid:cl.eid||eid, nick:cl.nick||"", schedule:cl.schedule||"openers", design:(rec0&&rec0.design)||cl.design||"standard",
         pwepoch:(rec0&&rec0.pwepoch)||0, salt:salt0, hash:await sha(salt0+"|"+pw), created:cl.created||Date.now(), pvSynced:true};
      users[key]=u; jset(LS_USERS,users); m.textContent="";
    } else {
      // No password saved online yet (older account, or reset by admin): set it up once on this PC.
      $("rgEid").value=eid; if(cl&&cl.schedule&&SCHEDINFO[cl.schedule]) $("rgSched").value=cl.schedule;
      if(pw){ $("rgPw").value=pw; $("rgPw2").value=""; }
      tab("reg"); var rm=$("rgMsg"); rm.className="msg";
      rm.textContent=(rec0||cl)?"First sign-in on this computer: confirm your schedule and password once — after this, your EID and password work on every PC."
                               :"No account found for this EID yet — create it here. It will work on every PC.";
      return;
    }
  }
  var acc=await loadAccess();
  if(acc){
    if(isRevoked(acc,key,u)){ delete users[key]; jset(LS_USERS,users); m.className="msg err"; m.textContent="Your access was removed. Create a new account to sign back in."; $("rgEid").value=eid; tab("reg"); return; }
    var rec=acc.users[key];
    if(acc.mode==="allowlist" && !rec){ delete users[key]; jset(LS_USERS,users); m.className="msg err"; m.textContent="Your access was removed. Contact your admin."; return; }
    if(rec){
      if((rec.pwepoch||0) > (u.pwepoch||0)){ delete users[key]; jset(LS_USERS,users); m.className="msg err"; m.textContent="Your admin reset your password — create a new one."; $("rgEid").value=eid; tab("reg"); return; }
      if(rec.design && rec.design!==u.design){ u.design=rec.design; users[key]=u; jset(LS_USERS,users); }
    }
  }
  if(await shaLike(u.hash,u.salt+"|"+pw)!==u.hash){ m.className="msg err"; m.innerHTML="Wrong password. <a href=\"#\" onclick=\"document.getElementById('liForgot').click();return false\">Forgot password?</a>"; return; }
  if(!u.pvSynced) saveVerifier(u,pw);         // older account: back up its sign-in so it works on other PCs too
  jset(LS_SESS,{eid:u.eid}); enterMei(u);
};
$("liPw").addEventListener("keydown",function(e){if(e.key==="Enter")$("btnLogin").click();});
$("liForgot").onclick=async function(e){
  e.preventDefault();
  var box=$("liForgotBox"), eid=$("liEid").value.trim(); box.hidden=false;
  if(!eid){ box.innerHTML="Type your EID in the box above, then tap <b>Forgot password?</b> again."; $("liEid").focus(); return; }
  box.textContent="Checking your account…";
  var key=eid.toLowerCase(), users=jget(LS_USERS,{}), local=users[key], acc=await loadAccess(), rec=acc&&acc.users[key], cl=null;
  try{ cl=await cloudAccount(eid); }catch(x){}
  if(cloudPvValid(cl,rec)){
    box.innerHTML="Your password is saved online, so only your admin can reset it. Ask them to open <b>Accounts</b>, search <b>"+esc(eid)+"</b> and press <b>Reset password</b>. Then come back here and log in — you'll be asked to set a new one.";
    return;
  }
  if(local){
    box.innerHTML="This PC has a saved account for <b>"+esc(eid)+"</b>, but it was never backed up online. You can remove it from this PC and set a new password now.<div style=\"margin-top:10px;display:flex;gap:8px\"><button class=\"btn\" id=\"liForgotGo\" style=\"margin:0\">Remove and set a new password</button><button class=\"btn sec\" id=\"liForgotNo\" style=\"margin:0\">Cancel</button></div>";
    $("liForgotNo").onclick=function(){ box.hidden=true; };
    $("liForgotGo").onclick=function(){
      var us=jget(LS_USERS,{}), old=us[key]; delete us[key]; jset(LS_USERS,us); box.hidden=true;
      $("rgEid").value=eid; if(old&&old.schedule&&SCHEDINFO[old.schedule]) $("rgSched").value=old.schedule;
      tab("reg"); var rm=$("rgMsg"); rm.className="msg ok"; rm.textContent="Choose a new password for "+eid+". It will work on every PC from now on.";
      try{$("rgPw").focus();}catch(x){}
    };
    return;
  }
  box.hidden=true; $("rgEid").value=eid; if(cl&&cl.schedule&&SCHEDINFO[cl.schedule]) $("rgSched").value=cl.schedule;
  tab("reg"); var rm=$("rgMsg"); rm.className="msg"; rm.textContent="There's no saved password for "+eid+" yet — set one here. It will work on every PC.";
};

/* ---------- admin login ---------- */
$("btnAdmin").onclick=async function(){
  var key=$("adKey").value, m=$("adMsg"); m.className="msg";
  if(!window.crypto||!crypto.subtle){ m.className="msg err"; m.textContent="Admin login needs a standard browser."; return; }
  if(await sha256hex("admin|"+key)===CFG.adminKeyHash){ jset(LS_SESS,{admin:true}); enterAdmin(); }
  else{ m.className="msg err"; m.textContent="Wrong admin key."; }
};
$("adKey").addEventListener("keydown",function(e){if(e.key==="Enter")$("btnAdmin").click();});

/* ---------- open the agent's MeiNote ---------- */
var curBlob=null, curShift=null, curUser=null;
function decodeEmbedded(shift){ var b64=MEI[shift]; if(!b64)return null; var bin=atob(b64),u=new Uint8Array(bin.length);for(var i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i); return new TextDecoder("utf-8").decode(u); }
function openMei(shift,user,html){
  curShift=shift; curUser=user;
  var sch=schedOf(user), label=SCHED[sch]||sch;                       // the real schedule label, independent of the skin
  html=applySchedule(html,user);                                      // make the skin show this schedule's name + countdown
  $("meiTitle").textContent="MEINOTE "+label.split(" ")[0];
  $("meiWho").innerHTML=whoHtml(user,label);
  $("meiWho").style.cursor="pointer"; $("meiWho").title="Your profile: nickname, picture, schedule";
  $("wrap").hidden=true; $("screen-adminpanel").hidden=true; $("screen-accounts").hidden=true; $("screen-mei").hidden=false;
  updMeiAdmin();
  // Write the page into a SAME-ORIGIN iframe (inherits the file:// secure context) instead of a blob:
  // URL (opaque origin, NOT secure) — otherwise navigator.mediaDevices is undefined and Quick Screenshot fails.
  // A page can only be written once per frame (re-writing keeps the old scripts' globals → "already declared"
  // errors), so swap in a fresh frame each time MeiNote is (re)opened.
  var old=$("meiFrame"), fr=old.cloneNode(false); fr.removeAttribute("src"); old.parentNode.replaceChild(fr,old);
  try{ var d=fr.contentWindow.document; d.open(); d.write(html); d.close(); }
  catch(e){ if(curBlob){try{URL.revokeObjectURL(curBlob);}catch(_){}} curBlob=URL.createObjectURL(new Blob([html],{type:"text/html"})); fr.src=curBlob; }
  setTimeout(signalChat, 400);
  bgAppliedSig=""; setTimeout(function(){ (bgConf?Promise.resolve():loadBackgrounds(false)).then(applyBackground); }, 450);   // admin-set background picture
}
var nickPicNew=undefined;
function nickPicShow(){ var pic=nickPicNew!==undefined?nickPicNew:(curUser&&curUser.pic); $("nickPicPrev").innerHTML=pic?'<img src="'+esc(pic)+'" style="width:64px;height:64px;border-radius:50%;object-fit:cover;box-shadow:0 0 0 3px #e2e8f0">':avatarHtml(curUser?curUser.eid:"?",64); $("nickPicDel").hidden=!pic; }
$("meiWho").onclick=function(){ if(!curUser)return; nickPicNew=undefined; $("nickInput").value=curUser.nick||""; $("nickHide").checked=!!curUser.hideEid; $("nickSched").value=schedOf(curUser); nickPicShow(); $("nickModal").hidden=false; $("nickInput").focus(); };
$("nickPic").onchange=function(){ var f=this.files&&this.files[0]; this.value=""; if(!f) return;
  var rd=new FileReader(); rd.onload=function(){ var img=new Image(); img.onload=function(){ var S=112, c=document.createElement("canvas"); c.width=c.height=S; var x=c.getContext("2d"), m=Math.min(img.width,img.height);
      x.drawImage(img,(img.width-m)/2,(img.height-m)/2,m,m,0,0,S,S); nickPicNew=c.toDataURL("image/jpeg",.82); nickPicShow(); }; img.src=rd.result; }; rd.readAsDataURL(f); };
$("nickPicDel").onclick=function(){ nickPicNew=""; nickPicShow(); };
/* ---- offline cache of the latest pulled copy (IndexedDB) ---- */
function idb(){return new Promise(function(res,rej){try{var r=indexedDB.open("meinotePortal",1);r.onupgradeneeded=function(){r.result.createObjectStore("content");};r.onsuccess=function(){res(r.result);};r.onerror=function(){rej(r.error);};}catch(e){rej(e);}});}
function idbGet(k){return idb().then(function(db){return new Promise(function(res){var t=db.transaction("content").objectStore("content").get(k);t.onsuccess=function(){res(t.result||null);};t.onerror=function(){res(null);};});}).catch(function(){return null;});}
function idbSet(k,v){return idb().then(function(db){return new Promise(function(res){var t=db.transaction("content","readwrite").objectStore("content").put(v,k);t.onsuccess=function(){res(true);};t.onerror=function(){res(false);};});}).catch(function(){return false;});}
async function getContent(shift){
  var c=await idbGet(shift); if(c&&c.html) return c.html;          // newest cached copy (auto-updates on its own)
  var emb=decodeEmbedded(shift); if(emb) return emb;               // built-in offline copy
  var url=rawURL(shift);                                           // a newly published design: pull it now (needs to be online once)
  if(url){ try{ var r=await fetch(url,{cache:"no-store"}); if(r.ok){ var t=await r.text(); if(t.indexOf("MEINOTE")>=0){ await idbSet(shift,{html:t,hash:await sha256hex(t),ts:Date.now()}); return t; } } }catch(e){} }
  return null;
}
function shiftOf(user){ if(user.design && user.design!=="standard") return user.design; var s=schedOf(user); return (SCHEDINFO[s]&&SCHEDINFO[s].std)||s; }
async function enterMei(user){
  var shift=shiftOf(user);
  var html=await getContent(shift);
  if(!html){ alert("Your schedule isn't included in this file."); return; }
  openMei(shift,user,html);
  CHAT.eid=user.eid; chatPrimed=false; chatToasted={}; chatSeenRead=loadChatSeen();   // ready messaging for this agent
  myRole=isSuper(user.eid)?"super":myRole;                                            // super-admin role doesn't depend on access.json existing
  loadChatToken().then(function(){ signalChat(); }); pollChat();
  greetUser(user);
  maybePromptNick(user);                     // ask once (after the account exists) to attach a nickname to this EID
  publishDirectory(user);                   // so the admin can see this account
  retryPendingVerifier(user);               // finish an online backup that failed earlier
  startAnnounce(shift);                     // also ticks reconcile() every 4s
  checkUpdate(shift,user);                  // pull the latest MeiNote in the background
  lastUpdCheck=Date.now();
  reconcile();                              // apply any access/version change right away
}
var GREET_DEFAULT={on:true,title:"{part}, {name}",body:"Welcome back — have a productive shift.",emoji:"",color:"#15803d",style:"toast",dur:9,once:false,fx:false};
async function loadGreetings(fresh){
  var j=null;
  if(fresh && ghAuth()){ try{ var g=await fetch(REPO_API+"greetings.json?ref="+encodeURIComponent(CFG.announceBranch||"main"),{headers:ghAuth(),cache:"no-store"}); if(g.ok){ var x=await g.json(); j=JSON.parse(b64dec(x.content)); } }catch(e){} }
  if(!j){ try{ var r=await tfetch(REPO_RAW+"greetings.json?_="+Date.now(),{cache:"no-store"},6000); if(r.ok) j=await r.json(); }catch(e){} }
  if(!j){ j=jget("meinote.portal.greetconf",null); } else jset("meinote.portal.greetconf",j);
  return (j&&typeof j==="object")?{"default":j["default"]||null,users:j.users||{}}:{"default":null,users:{}};
}
function greetFill(tpl,user){
  var d=new Date(), h=d.getHours(), si=SCHEDINFO[schedOf(user)]||{};
  var map={name:(user.nick&&user.nick.trim())||user.eid, nick:user.nick||"", eid:user.eid, part:h<12?"Good morning":(h<18?"Good afternoon":"Good evening"),
    day:d.toLocaleDateString(undefined,{weekday:"long"}), date:d.toLocaleDateString(undefined,{month:"long",day:"numeric"}), schedule:si.name||"", start:si.start||"", end:si.end||""};
  return String(tpl||"").replace(/\{(\w+)\}/g,function(m,k){ return k in map?map[k]:m; });
}
function greetActive(g){ if(!g||g.on===false) return false; var t=new Date().toISOString().slice(0,10); if(g.from&&t<g.from) return false; if(g.until&&t>g.until) return false; return true; }
async function greetUser(user){
  var conf=null; try{ conf=await loadGreetings(false); }catch(e){}
  var mine=conf&&conf.users[String(user.eid).toLowerCase()], g=greetActive(mine)?mine:(conf&&conf["default"]&&conf["default"].on!==false?conf["default"]:(conf&&conf["default"]&&conf["default"].on===false?null:GREET_DEFAULT));
  if(!g) return;
  g=Object.assign({},GREET_DEFAULT,g);
  if(g.once){ var key="meinote.portal.greeted."+String(user.eid).toLowerCase()+"."+(mine===g?"u":"d")+"."+new Date().toISOString().slice(0,10); if(lsraw(key)) return; try{ localStorage.setItem(key,"1"); }catch(e){} }
  showGreeting(g,user);
}
function showGreeting(g,user){
  var title=greetFill(g.title,user), body=greetFill(g.body,user), col=g.color||"#15803d", dur=+g.dur;
  var t=document.createElement("div"), close=function(){ if(t.parentNode) t.remove(); };
  var x='<button type="button" aria-label="Close" style="position:absolute;top:6px;right:10px;border:0;background:none;font-size:22px;cursor:pointer;color:inherit;opacity:.6">&times;</button>';
  if(g.style==="card"){
    t.style.cssText="position:fixed;inset:0;z-index:2147483100;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;padding:16px";
    t.innerHTML='<div style="position:relative;background:#fff;max-width:440px;width:100%;border-radius:22px;padding:28px 26px 22px;text-align:center;box-shadow:0 30px 80px rgba(2,6,23,.4);border-top:8px solid '+esc(col)+';animation:grPop .35s ease-out">'+x+
      (g.emoji?'<div style="font-size:52px;line-height:1">'+esc(g.emoji)+'</div>':'')+'<div style="font:900 24px Inter,sans-serif;color:'+esc(col)+';margin:8px 0 6px">'+esc(title)+'</div><div style="color:#334155;font-size:15px;line-height:1.5;white-space:pre-wrap">'+esc(body)+'</div>'+
      '<button type="button" class="btn" style="margin-top:16px;background:'+esc(col)+'">Let’s go!</button></div>';
    t.addEventListener("click",function(e){ if(e.target===t||e.target.closest("button")) close(); });
    document.body.appendChild(t);
  } else if(g.style==="banner"){
    t.style.cssText="position:fixed;left:0;right:0;top:0;z-index:2147483100;color:#fff;padding:12px 48px 12px 18px;font:600 15px Inter,sans-serif;display:flex;gap:10px;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,.2);animation:grDrop .4s ease-out;background:"+col;
    t.innerHTML=(g.emoji?'<span style="font-size:22px">'+esc(g.emoji)+'</span>':'')+'<b>'+esc(title)+'</b><span style="opacity:.95;white-space:pre-wrap">'+esc(body)+'</span>'+x;
    t.querySelector("button").onclick=close; document.body.appendChild(t);
  } else {
    t.className="toast"; t.style.borderLeftColor=col; t.style.position="relative";
    t.innerHTML='<b style="color:'+esc(col)+'">'+(g.emoji?esc(g.emoji)+" ":"")+esc(title)+'</b><span style="white-space:pre-wrap">'+esc(body)+'</span>'+x;
    t.querySelector("button").onclick=close; $("toasts").appendChild(t);
  }
  if(g.fx){ try{ var w=$("meiFrame").contentWindow; if(w&&w.meiFxPreview) w.meiFxPreview("confetti"); else if(w&&w.celebrateEnd) w.celebrateEnd(); }catch(e){} }
  if(dur>0) setTimeout(close,dur*1000);
}
(function(){ var st=document.createElement("style"); st.textContent="@keyframes grPop{from{transform:scale(.85);opacity:0}to{transform:none;opacity:1}}@keyframes grDrop{from{transform:translateY(-100%)}to{transform:none}}"; document.head.appendChild(st); })();
/* tell the MeiNote page whether messaging is on + unread count (drives its chat bubble) */
function chatUnreadCount(){ var n=0; Object.keys(chatInbox||{}).forEach(function(th){ if((chatInbox[th].ts||0)>(chatSeenRead[th]||0)) n++; }); return n; }
function bubbleHidden(){ return lsraw("meinote.portal.chatbubblehidden")==="1"; }
function signalChat(){ try{ updMeiAdmin(); var w=$("meiFrame").contentWindow; if(!w)return; w.postMessage({type:"meinote-chat-available", on:!!CHAT.token, hidden:bubbleHidden(), role:myRole},"*"); w.postMessage({type:"meinote-chat-unread", n:chatUnreadCount()},"*"); }catch(e){} }
/* account directory in the chat repo, so the admin can see every account created */
async function publishDirectory(user){
  if(!CFG.chatRaw) return;
  var tok=await loadChatToken(); if(!tok) return;
  // Save only when something changed, or to refresh "last seen" at most every 2 hours. (This used to save every
  // 5 minutes for every agent — ~1,000 saves/hour — which tripped GitHub's limit and made every save fail with 403.)
  var sig=[user.eid,user.nick||"",user.schedule||"",user.design||"standard",user.hideEid?1:0,(user.pic||"").length+":"+(user.pic||"").slice(-24)].join("|"), SK="meinote.portal.dirsig."+user.eid.toLowerCase(), prev=jget(SK,null);
  if(prev&&prev.sig===sig&&Date.now()-(prev.t||0)<2*3600000) return;
  var path="accounts/"+(await chatHash("acct:"+user.eid.toLowerCase()))+".json";
  var ok=await chatPutRetry(path, function(o){ o.eid=user.eid; o.nick=(user.nick||o.nick||""); o.schedule=(user.schedule||o.schedule); o.design=(user.design||o.design||"standard"); o.hideEid=!!user.hideEid; if(user.pic) o.pic=user.pic; else delete o.pic; if(!o.created)o.created=Date.now(); o.last=Date.now(); o.chat=true; }, "account");
  if(ok) jset(SK,{sig:sig,t:Date.now()});
}
function whoHtml(u,label){
  var id=(u.hideEid&&u.nick)?esc(u.nick):(esc(u.eid)+(u.nick?" · "+esc(u.nick):""));
  return '<span style="display:inline-flex;align-items:center;gap:7px">'+avatarHtml(u.eid,22)+'<span>'+id+" · "+esc(label)+' <span style="opacity:.6">✎</span></span></span>';
}
function nickPromptedKey(eid){ return "meinote.portal.nickprompted."+String(eid).toLowerCase(); }
function maybePromptNick(user){
  if(user.nick) return;
  if(lsraw(nickPromptedKey(user.eid))) return;          // only ask once per account
  lsSetRaw(nickPromptedKey(user.eid),"1");
  setTimeout(function(){ $("nickInput").value=""; $("nickModal").hidden=false; try{$("nickInput").focus();}catch(e){} }, 800);
}
function setNickname(nick,newSched,extra){
  var s=jget(LS_SESS,null); if(!s||!s.eid) return;
  var users=jget(LS_USERS,{}), key=s.eid.toLowerCase(), u=users[key]; if(!u) return;
  u.nick=(nick||"").trim(); if(newSched&&SCHEDINFO[newSched]) u.schedule=newSched;
  if(extra){ u.hideEid=!!extra.hideEid; if(extra.pic!==undefined){ if(extra.pic) u.pic=extra.pic; else delete u.pic; } }
  users[key]=u; jset(LS_USERS,users); curUser=u; try{ var _lb=SCHED[schedOf(u)]||schedOf(u); $("meiWho").innerHTML=whoHtml(u,_lb); }catch(e){}
  if(extra) try{ qzSetProfile(u); }catch(e){}
  if(newSched){ (async function(){ var ns=shiftOf(u), html=await getContent(ns);       // reload MeiNote so the countdown/reminders use the new hours
      if(html){ openMei(ns,u,html); startAnnounce(ns); }
      toastMsg("⏰ Schedule changed to "+SCHEDINFO[newSched].name+" ("+SCHEDINFO[newSched].start+"–"+SCHEDINFO[newSched].end+"). Your design stays the same."); })(); }
  if(curShift){ var _l=SCHED[schedOf(u)]||schedOf(u); $("meiWho").innerHTML=whoHtml(u,_l); }
  publishDirectory(u);
}
/* keep each agent in step with the admin's access list, automatically */
var reconciling=false;
// A deleted account is revoked with a timestamp: it logs out the session that existed before the delete,
// but a freshly re-created account (created after that time) is allowed back in — so a delete done "by mistake"
// is recoverable. Legacy revoked entries (value 1/true) also clear once the person re-creates their account.
function isRevoked(acc,key,u){ var rt=acc&&acc.revoked&&acc.revoked[key]; if(!rt) return false; var th=(typeof rt==="number"&&rt>1)?rt:1; return (Number(u&&u.created)||0) < th; }
async function reconcile(){
  if(reconciling) return; reconciling=true;
  try{
    var s=jget(LS_SESS,null); if(!s||!s.eid){ return; }
    var key=s.eid.toLowerCase(), acc=await loadAccess(); if(!acc){ return; }
    var users=jget(LS_USERS,{}), u=users[key]; if(!u){ return; }
    if(isRevoked(acc,key,u)){ delete users[key]; jset(LS_USERS,users); logout("Your access was removed by the admin. You can create a new account if needed."); return; }
    var nr=isSuper(u.eid)?"super":((acc.admins&&acc.admins[key])?"mini":null);
    if(nr!==myRole){ myRole=nr; signalChat(); }                                   // tell MeiNote to show/hide the admin shortcut
    var rec=acc.users[key];
    if(acc.mode==="allowlist" && !rec){ delete users[key]; jset(LS_USERS,users); logout("Your access was removed by the admin."); return; }
    if(rec){
      if((rec.pwepoch||0) > (u.pwepoch||0)){ delete users[key]; jset(LS_USERS,users); $("rgEid").value=u.eid; logout("Your admin reset your password — create a new one."); tab("reg"); return; }
      if(rec.design && rec.design!==u.design){                      // admin changed this EID's version -> switch live
        u.design=rec.design; users[key]=u; jset(LS_USERS,users);
        await loadVersions();                                       // make sure a just-published design resolves
        var ns=shiftOf(u), html=await getContent(ns);
        if(html){ openMei(ns,u,html); startAnnounce(ns); toastMsg("Your MeiNote version was updated by the admin."); }
      }
    }
  }catch(e){}finally{ reconciling=false; }
}
function toastMsg(text){
  var t=document.createElement("div"); t.className="toast"; t.style.borderLeftColor="#15803d";
  t.innerHTML='<button class="x" aria-label="Dismiss">&times;</button><b style="color:#15803d">Updated</b>';
  t.appendChild(document.createTextNode(text)); t.querySelector(".x").onclick=function(){t.remove();};
  $("toasts").appendChild(t); setTimeout(function(){ if(t.parentNode)t.remove(); },20000);
}
function liveTick(){ if(!$("screen-mei").hidden){ poll(); reconcile(); pollChat();
  if(pendingUpdate) doApplyUpdate();                                               // returned to the tab -> apply any pending MeiNote update
  if(curShift && Date.now()-lastUpdCheck>30000){ lastUpdCheck=Date.now(); checkUpdate(curShift,curUser); } } }
document.addEventListener("visibilitychange",function(){ if(!document.hidden) liveTick(); });
window.addEventListener("focus",liveTick);
function rawURL(shift){ if(!CFG.rawBase)return null; var f=fileFor(shift); if(!f)return null; return CFG.rawBase+f+(CFG.rawBase.indexOf("?")<0?"?_=":"&_=")+Date.now(); }
var lastUpdCheck=0, pendingUpdate=null, pendingTimer=null, updChecking=false;
async function checkUpdate(shift,user){
  var url=rawURL(shift); if(!url || updChecking) return; updChecking=true;
  try{
    var r=await fetch(url,{cache:"no-store"}); if(!r.ok) return;
    var txt=await r.text(); if(txt.indexOf("MEINOTE")<0) return;          // sanity: it is a MeiNote page
    var h=await sha256hex(txt), c=await idbGet(shift);
    if(!c || c.hash!==h){
      await idbSet(shift,{html:txt,hash:h,ts:Date.now()});                // newest copy cached -> used automatically next open
      if(curShift===shift && c){ pendingUpdate={shift:shift,user:user,html:txt}; applyPending(); }   // live copy is older -> apply on its own
    }
  }catch(e){}finally{ updChecking=false; }
}
/* auto-apply a freshly pulled MeiNote without anyone re-downloading the portal */
function doApplyUpdate(){ if(!pendingUpdate) return; var p=pendingUpdate; pendingUpdate=null; if(pendingTimer){clearInterval(pendingTimer);pendingTimer=null;} if(curShift===p.shift){ openMei(p.shift,p.user,p.html); toastMsg("MeiNote updated to the latest version."); } }
function applyPending(){
  if(!pendingUpdate) return;
  if(document.hidden){ doApplyUpdate(); return; }                         // they're away -> swap silently now
  if(pendingTimer) return;                                                // a countdown is already showing
  var secs=10;
  var t=document.createElement("div"); t.className="toast"; t.style.borderLeftColor="#15803d";
  var b=document.createElement("b"); b.style.color="#15803d"; b.textContent="MeiNote updated"; t.appendChild(b);
  var line=document.createElement("div"); t.appendChild(line);
  var row=document.createElement("div"); row.style.cssText="margin-top:8px;display:flex;gap:8px";
  var now=document.createElement("button"); now.textContent="Refresh now"; now.style.cssText="background:#15803d;color:#fff;padding:6px 12px;border-radius:9px;font-size:13px;border:0;font-weight:600;cursor:pointer";
  var later=document.createElement("button"); later.textContent="Keep editing"; later.style.cssText="background:#e2e8f0;color:#0f172a;padding:6px 12px;border-radius:9px;font-size:13px;border:0;font-weight:600;cursor:pointer";
  row.appendChild(now); row.appendChild(later); t.appendChild(row); $("toasts").appendChild(t);
  function cleanup(){ if(pendingTimer){clearInterval(pendingTimer);pendingTimer=null;} if(t.parentNode)t.remove(); }
  function tick(){ if(secs<=0){ cleanup(); doApplyUpdate(); return; } line.textContent="A newer version is ready — refreshing in "+secs+"s…"; secs--; }
  pendingTimer=setInterval(tick,1000); tick();
  now.onclick=function(){ cleanup(); doApplyUpdate(); };
  later.onclick=function(){ cleanup(); };                                 // stays pending; applies when they next switch back
}
$("meiLogout").onclick=function(){ logout(); };
$("meiAdmin").onclick=function(){ openAdminFromAgent(); };
$("meiQuiz").onclick=function(){ try{ qzOpen(); }catch(e){} };
function updMeiAdmin(){ var b=$("meiAdmin"); if(b) b.hidden=!(myRole==="super"||myRole==="mini"); }

function buildAudience(){
  var sel=$("apSendSched"), cur=sel.value;
  var base='<option value="all">Everyone</option><option value="openers">Openers only</option><option value="midshift">Midshifters (A and B)</option><option value="midshiftb">Midshifters B only</option><option value="closers">Closers only</option>';
  base+=Object.keys(VERSIONS).map(function(k){ return '<option value="'+esc(k)+'">'+esc((VERSIONS[k].label||k))+' only</option>'; }).join('');
  sel.innerHTML=base; sel.value=cur||"all";
}
function enterAdmin(){
  $("apSendTxt").value=""; $("apSendMsg").textContent="";
  $("apToken").value=lsraw("meinote.portal.ghtoken")||""; $("apRaw").value=CFG.rawBase||""; $("apReg").checked=!!CFG.allowRegister; $("apKey").value=""; $("apChatToken").value=lsraw("meinote.portal.chattoken")||""; $("apMsg").textContent="";
  $("apMei").hidden=!adminFromAgent;
  show("screen-adminpanel"); loadAnnList(); refreshFbCount();
  loadVersions().then(buildAudience);
}
function logout(msg){
  localStorage.removeItem(LS_SESS); stopAnnounce();
  CHAT.eid=null; closeChat();
  try{ $("meiFrame").src="about:blank"; }catch(e){}
  if(curBlob){ try{URL.revokeObjectURL(curBlob);}catch(e){} curBlob=null; }
  $("liPw").value=""; $("adKey").value=""; tab("login"); show("screen-auth");
  if(msg){ var m=$("liMsg"); m.className="msg err"; m.textContent=msg; }
}
$("apLogout").onclick=logout;
/* super-admin / mini-admin opening the dashboard from inside MeiNote (no separate admin login) */
function backToMei(){ adminFromAgent=false; $("apMei").hidden=true; $("screen-adminpanel").hidden=true; $("screen-accounts").hidden=true; $("wrap").hidden=true; if(curUser){ $("screen-mei").hidden=false; } else { show("screen-auth"); } }
function openAdminFromAgent(){ adminFromAgent=true;
  if(myRole==="super"){ enterAdmin(); }
  else if(myRole==="mini"){ openAccounts("mini"); }
}
$("apMei").onclick=backToMei;

/* ---------- admin: announcements (announce.json on the server) ---------- */
function ghAuth(){ var t=lsraw("meinote.portal.ghtoken"); return t?{Authorization:"Bearer "+t, Accept:"application/vnd.github+json"}:null; }
async function getAnnouncements(auth){
  var g=await fetch(CFG.announceApi+"?ref="+encodeURIComponent(CFG.announceBranch),{headers:auth,cache:"no-store"});
  if(g.ok){ var j=await g.json(); var data={announcements:[]}; try{data=JSON.parse(b64dec(j.content));}catch(e){} return {sha:j.sha, list:data.announcements||[]}; }
  if(g.status===404) return {sha:null, list:[]};
  return {error:g.status};
}
function putAnnouncements(auth, sha, list){
  var body={message:"MeiNote announcements", content:b64enc(JSON.stringify({announcements:list})), branch:CFG.announceBranch}; if(sha) body.sha=sha;
  return fetch(CFG.announceApi,{method:"PUT",headers:auth,body:JSON.stringify(body)});
}
$("apSend").onclick=async function(){
  var msg=$("apSendTxt").value.trim(), sched=$("apSendSched").value, dur=parseInt($("apSendDur").value,10)||0, closable=$("apSendClose").checked, out=$("apSendMsg");
  if(!msg) return;
  if($("apToken").value.trim()) lsSetRaw("meinote.portal.ghtoken",$("apToken").value.trim());
  var auth=ghAuth(); if(!auth){ out.className="msg err"; out.textContent="Enter your passcode first (in Settings)."; return; }
  out.className="msg"; out.textContent="Sending…";
  try{
    var cur=await getAnnouncements(auth);
    if(cur.error){ out.className="msg err"; out.textContent=(cur.error===401||cur.error===403)?"Wrong passcode (HTTP "+cur.error+").":"Server error "+cur.error+"."; return; }
    cur.list.push({id:"a"+Date.now(), message:msg, schedule:sched, duration:dur, closable:closable, time:Date.now()});
    if(cur.list.length>60) cur.list=cur.list.slice(-60);
    var put=await putAnnouncements(auth, cur.sha, cur.list);
    if(put.ok){ out.className="msg ok"; out.textContent="Sent to "+(sched==="all"?"everyone":sched)+" — reaches agents within a few seconds."; $("apSendTxt").value=""; renderAnnList(cur.list); }
    else{ out.className="msg err"; out.textContent=put.status===403||put.status===429?"GitHub is temporarily refusing saves (too many changes in a short time, HTTP "+put.status+"). Wait a few minutes and press Save again — nothing was lost.":"The server refused (HTTP "+put.status+") — your passcode may not have permission."; }
  }catch(e){ out.className="msg err"; out.textContent="Couldn't reach the server."; }
};
async function loadAnnList(){
  var box=$("apAnnList"); if(!box) return; box.innerHTML='<p class="hint">Loading…</p>';
  try{ var r=await fetch(CFG.announceRaw+"?_="+Date.now(),{cache:"no-store"}); renderAnnList(r.ok?((await r.json()).announcements||[]):[]); }
  catch(e){ box.innerHTML='<p class="hint">Couldn’t load the list.</p>'; }
}
function annDurText(a){ if(!a.duration) return "until removed"; return a.duration>=60?(Math.round(a.duration/60)+" min"):(a.duration+"s"); }
function renderAnnList(list){
  var box=$("apAnnList"); $("apAnnCount").textContent="("+list.length+")";
  if(!list.length){ box.innerHTML='<p class="hint">None right now.</p>'; return; }
  box.innerHTML=list.slice().reverse().map(function(a){
    return '<div class="annrow"><div class="m">'+esc(a.message)+'<span class="mt">'+esc((a.schedule==="all"||!a.schedule)?"everyone":a.schedule)+' · '+annDurText(a)+' · '+(a.closable?"closable":"forced")+'</span></div>'
      +'<button type="button" data-del="'+esc(a.id)+'" class="btn sec" style="padding:5px 9px;font-size:12px;color:var(--red);flex:0 0 auto">Remove</button></div>';
  }).join('');
  [].forEach.call(box.querySelectorAll('[data-del]'),function(b){ b.onclick=function(){ deleteAnnouncement(b.dataset.del); }; });
}
async function deleteAnnouncement(id){
  var out=$("apSendMsg"), auth=ghAuth(); if(!auth){ out.className="msg err"; out.textContent="Enter your passcode first."; return; }
  out.className="msg"; out.textContent="Removing…";
  try{
    var cur=await getAnnouncements(auth); if(cur.error){ out.className="msg err"; out.textContent="Server error "+cur.error+"."; return; }
    cur.list=cur.list.filter(function(a){ return a.id!==id; });
    var put=await putAnnouncements(auth, cur.sha, cur.list);
    if(put.ok){ out.className="msg ok"; out.textContent="Removed."; renderAnnList(cur.list); }
    else{ out.className="msg err"; out.textContent="The server refused (HTTP "+put.status+")."; }
  }catch(e){ out.className="msg err"; out.textContent="Couldn't reach the server."; }
}

/* ---------- admin: save / export settings ---------- */
function applyAdminFields(cb){
  CFG.rawBase=$("apRaw").value.trim(); CFG.allowRegister=$("apReg").checked;
  lsSetRaw("meinote.portal.ghtoken",$("apToken").value.trim());   // token stays local, never in CFG/export
  var nk=$("apKey").value.trim();
  (nk?sha256hex("admin|"+nk):Promise.resolve(CFG.adminKeyHash)).then(function(h){ CFG.adminKeyHash=h; cb&&cb(); });
}
$("apSave").onclick=function(){ applyAdminFields(function(){
  jset(LS_CFG,{rawBase:CFG.rawBase,allowRegister:CFG.allowRegister,adminKeyHash:CFG.adminKeyHash});
  var m=$("apMsg"); m.className="msg ok"; m.textContent="Saved on this computer. Export to hand the settings to agents.";
});};
$("apExport").onclick=function(){ applyAdminFields(function(){
  document.getElementById("portal-cfg").textContent=JSON.stringify(CFG);
  tab("login"); show("screen-auth");
  var html="<!DOCTYPE html>\n"+document.documentElement.outerHTML;
  var a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([html],{type:"text/html"}));
  a.download="MeiNote_Portal.html"; document.body.appendChild(a); a.click(); a.remove();
  enterAdmin(); var m=$("apMsg"); m.className="msg ok"; m.textContent="Exported. Send MeiNote_Portal.html to your agents.";
});};

/* ---------- accounts & access (admin) ---------- */
function esc(s){ return String(s==null?"":s).replace(/[&<>"]/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c];}); }
var accWork=null, accDir={}, accDelDirs=[], acReadonly=false, adminFromAgent=false, myRole=null;
function designOptions(sel){ return Object.keys(DESIGNS).map(function(k){ return '<option value="'+k+'"'+(k===sel?' selected':'')+'>'+esc(DESIGNS[k])+'</option>'; }).join(''); }
var nickMap={}, dirPv={}, dirHide={}, dirPic={}, profT={};
function meK(){ return curUser?String(curUser.eid).toLowerCase():""; }
async function ensureProfile(eid){                    // fetch one agent's public profile (cached 10 min), then refresh names on screen
  var k=String(eid||"").toLowerCase(); if(!k||!CFG.chatRaw) return; if(profT[k]&&Date.now()-profT[k]<600000) return; profT[k]=Date.now();
  try{ var d=await chatRawJson("accounts/"+(await chatHash("acct:"+k))+".json"); if(!d) return;
    var ch=(nickMap[k]||"")!==(d.nick||"")||!!dirHide[k]!==!!d.hideEid||(dirPic[k]||"")!==(d.pic||"");
    nickMap[k]=d.nick||nickMap[k]||""; dirHide[k]=!!d.hideEid; dirPic[k]=d.pic||"";
    if(ch) profRefresh(); }catch(e){}
}
var _profT=null; function profRefresh(){ clearTimeout(_profT); _profT=setTimeout(function(){ try{ if(!$("chatPanel").hidden){ renderConvos(); if(chatOpenThread){ if(chatOpenWith) $("chatWith").innerHTML="Chat with "+nameHtml(chatOpenWith); $("chatMsgs")._html=""; renderThreadNow(); } } }catch(e){} },150); }
function avatarHtml(eid,size){
  var k=String(eid||"").toLowerCase(), pic=(k===meK()&&curUser&&curUser.pic)||dirPic[k], n=(k===meK()&&curUser&&curUser.nick)||nickMap[k]||String(eid||"?"); size=size||22;
  if(pic) return '<img src="'+esc(pic)+'" alt="" style="width:'+size+'px;height:'+size+'px;border-radius:50%;object-fit:cover;vertical-align:middle;flex:none">';
  var hue=0; for(var i=0;i<k.length;i++) hue=(hue*31+k.charCodeAt(i))%360;
  return '<span style="display:inline-flex;align-items:center;justify-content:center;width:'+size+'px;height:'+size+'px;border-radius:50%;background:hsl('+hue+' 60% 55%);color:#fff;font-weight:800;font-size:'+Math.round(size*.45)+'px;vertical-align:middle;flex:none">'+esc(String(n).charAt(0).toUpperCase())+'</span>';
}
function nameHtml(eid){ return '<span style="display:inline-flex;align-items:center;gap:6px">'+avatarHtml(eid,20)+'<span>'+esc(nickOf(eid))+'</span></span>'; }
async function loadDirectory(){
  var out={}; await loadChatToken(); var auth=chatAuth(); if(!auth||!CFG.chatApi) return out;
  try{
    var r=await tfetch(CFG.chatApi+"accounts?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:auth,cache:"no-store"},10000);
    if(!r.ok) return out;
    var files=(await r.json()).filter(function(f){ return /\.json$/.test(f.name); });
    var reads=await Promise.all(files.map(function(f){ return chatRawJson("accounts/"+f.name).then(function(d){ return {f:f,d:d}; }); }));   // parallel, not one-by-one
    reads.forEach(function(x){ var d=x.d; if(d&&d.eid){ var k=d.eid.toLowerCase(); out[k]={eid:d.eid, nick:d.nick||"", schedule:d.schedule||"", design:d.design||"standard", created:d.created, last:d.last, chat:!!d.chat, _file:x.f.name}; nickMap[k]=d.nick||""; dirPv[k]=!!(d.pv&&d.pv.h); dirHide[k]=!!d.hideEid; dirPic[k]=d.pic||""; profT[k]=Date.now(); } });
  }catch(e){}
  return out;
}
function nickOf(eid){ if(!eid) return ""; var k=String(eid).toLowerCase(), n=nickMap[k], hide=dirHide[k];
  if(k===meK()&&curUser){ n=curUser.nick||n; hide=!!curUser.hideEid; }
  if(!n&&!profT[k]) ensureProfile(eid);
  return n?(hide?n:(n+" ("+eid+")")):String(eid); }
function chatDeleteFile(fname){ var auth=chatAuth(); if(!auth) return Promise.resolve();
  return fetch(CFG.chatApi+"accounts/"+fname+"?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:auth,cache:"no-store"}).then(function(g){
    if(!g.ok) return; return g.json().then(function(j){ return fetch(CFG.chatApi+"accounts/"+fname,{method:"DELETE",headers:auth,body:JSON.stringify({message:"remove account",sha:j.sha,branch:(CFG.chatBranch||"main")})}); }); }).catch(function(){});
}
$("apAccounts").onclick=function(){ openAccounts(); };
function applyAccReadonly(){
  $("acAdminCtrls").hidden=acReadonly; $("acSave").hidden=acReadonly;
  $("acHint").textContent=acReadonly?"You can view the team and start a chat with anyone.":"Reset sends that agent to “create a new password” next login. Changes reach agents on their own within seconds.";
  var top=document.querySelector("#screen-accounts .top h1"); if(top) top.innerHTML=acReadonly?"<b>Mei</b>Note · Team":"<b>Mei</b>Note · Accounts";
}
async function openAccounts(mode){
  acReadonly = (mode==="mini");
  $("acMsg").className="msg"; $("acMsg").textContent="Loading…";
  show("screen-accounts"); applyAccReadonly();
  var res=await Promise.all([loadVersions(), loadAccess(), loadDirectory()]);   // run concurrently — much faster
  var acc=res[1]; accDir=res[2]||{};
  accWork={mode:(acc&&acc.mode)||"open",
    users:acc&&acc.users?JSON.parse(JSON.stringify(acc.users)):{},
    revoked:(acc&&acc.revoked)?JSON.parse(JSON.stringify(acc.revoked)):{},
    admins:(acc&&acc.admins)?JSON.parse(JSON.stringify(acc.admins)):{}};
  accDelDirs=[];
  Object.keys(accDir).forEach(function(k){
    if(!accWork.users[k]) accWork.users[k]={eid:accDir[k].eid, design:accDir[k].design||"standard", pwepoch:0};
    accWork.users[k].nick=accDir[k].nick; accWork.users[k]._dir=true;
  });
  $("acMode").checked=accWork.mode==="allowlist"; $("acNewDesign").innerHTML=designOptions("standard"); $("acMsg").textContent="";
  renderAcc();
}
function relTime(ts){ if(!ts) return "—"; var s=Math.floor((Date.now()-ts)/1000);
  if(s<60) return "just now"; var m=Math.floor(s/60); if(m<60) return m+"m ago"; var h=Math.floor(m/60); if(h<24) return h+"h ago"; return Math.floor(h/24)+"d ago"; }
function chatStatus(k){
  var d=accDir[k];
  if(!d || !d.chat) return {on:false, active:false, dot:"#cbd5e1", label:"chat not activated"};
  var last=d.last||0;
  if((Date.now()-last) < 135*60000) return {on:true, active:true, dot:"#16a34a", label:"active in the last 2 hours"};
  return {on:true, active:false, dot:"#f59e0b", label:"chat on · last seen "+relTime(last)};
}
var BUILD="2027.01.02-d";    // bump each release; shown on the login screen so you can confirm the self-update landed
try{ var _bt=document.getElementById("buildTag"); if(_bt) _bt.textContent="build "+BUILD; }catch(e){}
var APP_SUPERS=["439055"];   // built into the app code so it works even on an older shell whose CFG predates superAdmins
function isSuper(eid){ var e=String(eid); return (APP_SUPERS.indexOf(e)>=0) || (CFG.superAdmins && CFG.superAdmins.indexOf(e)>=0); }
function renderAcc(){
  var all=Object.keys(accWork.users).sort(), box=$("acList");
  var q=($("acSearch").value||"").trim().toLowerCase();
  var chatOnly=$("acChatOnly")&&$("acChatOnly").checked;
  var keys=all.filter(function(k){ var u=accWork.users[k];
    if(q && !(k.indexOf(q)>=0 || (u.nick&&u.nick.toLowerCase().indexOf(q)>=0))) return false;
    if(chatOnly && !chatStatus(k).on) return false;
    return true; });
  var chatOnN=all.filter(function(k){ return chatStatus(k).on; }).length;
  var activeN=all.filter(function(k){ return chatStatus(k).active; }).length;
  $("acCount").textContent="("+all.length+" "+(all.length===1?"account":"accounts")+" · "+chatOnN+" on chat · "+activeN+" active in the last 2 h)";
  if(!all.length){ box.innerHTML='<p class="hint">No accounts yet. Agents show up here once they sign in — or add an EID below.</p>'; return; }
  if(!keys.length){
    var raw=($("acSearch").value||"").trim();
    if(!chatOnly && !acReadonly && /^[A-Za-z0-9._-]{3,}$/.test(raw)){
      box.innerHTML='<div class="acc" style="background:#fffbeb"><div class="acc-h"><span class="acc-eid">'+esc(raw)+'</span><span class="acc-badge">not in the list</span></div>'
        +'<p class="hint" style="margin:6px 0 8px">This EID hasn\'t reached the shared list — its account is probably saved only on the agent\'s own PC. Resetting makes them set a new password the next time they log in there (and from then on it works on every PC).</p>'
        +'<div class="acc-a"><button type="button" class="btn sec mini on" id="acResetMissing">Reset password for '+esc(raw)+'</button>'
        +'<button type="button" class="btn sec mini" id="acAddMissing">Just add to the list</button></div></div>';
      $("acResetMissing").onclick=function(){ var k=raw.toLowerCase(); var u=accWork.users[k]||{eid:raw,design:"standard",pwepoch:0}; u.pwepoch=(u.pwepoch||0)+1; accWork.users[k]=u; $("acMsg").className="msg"; $("acMsg").textContent="Reset "+raw+" — saving…"; renderAcc(); $("acSave").click(); };
      $("acAddMissing").onclick=function(){ var k=raw.toLowerCase(); if(!accWork.users[k]) accWork.users[k]={eid:raw,design:"standard",pwepoch:0}; renderAcc(); $("acMsg").className="msg"; $("acMsg").textContent="Added "+raw+". Press Save to keep it."; };
      return;
    }
    box.innerHTML='<p class="hint">'+(chatOnly?"No accounts with chat active match.":"No EID or nickname matches that search.")+'</p>'; return;
  }
  box.innerHTML=keys.map(function(k){ var u=accWork.users[k], st=chatStatus(k);
    var revd = accWork.revoked && accWork.revoked[k];
    var role = isSuper(u.eid)?'<span class="acc-role super">Admin</span>':((accWork.admins&&accWork.admins[k])?'<span class="acc-role">Team admin</span>':'');
    role += dirPv[k] ? '<span class="acc-role" style="background:#dcfce7;color:#15803d" title="Can sign in on any computer">☁ any PC</span>' : '<span class="acc-role" style="background:#f1f5f9;color:#64748b" title="Not backed up yet — it saves the next time they log in with their password">this PC only</span>';
    var head='<div class="acc-h"><i class="acc-dot" title="'+esc(revd?"blocked — restore to let them back in":st.label)+'" style="background:'+(revd?'#ef4444':st.dot)+'"></i>'
      +'<span class="acc-eid">'+esc(u.eid||k)+'</span>'
      +(u.nick?'<span class="acc-nick">'+esc(u.nick)+'</span>':'')
      +role+'<span class="acc-badge"'+(revd?' style="color:var(--red);font-weight:700"':'')+'>'+(revd?"blocked":esc(st.on?(st.active?"chat on":"idle"):"no chat"))+'</span></div>';
    var acts;
    if(acReadonly){
      acts='<div class="acc-a"><span class="acc-ver">'+esc(DESIGNS[u.design]||u.design||"Standard")+'</span>'
        +'<button type="button" data-msg="'+esc(k)+'" class="btn sec mini">Message</button></div>';
    } else {
      acts='<div class="acc-a">'
        +(revd?'<button type="button" data-restore="'+esc(k)+'" class="btn sec mini on">Restore access</button>':'')
        +'<select data-eid="'+esc(k)+'" class="acd">'+designOptions(u.design||"standard")+'</select>'
        +'<button type="button" data-chats="'+esc(k)+'" class="btn sec mini">Chats</button>'
        +'<button type="button" data-reset="'+esc(k)+'" class="btn sec mini">Reset password</button>'
        +'<button type="button" data-admin="'+esc(k)+'" class="btn sec mini'+((accWork.admins&&accWork.admins[k])?' on':'')+'">'+((accWork.admins&&accWork.admins[k])?"Remove admin":"Make team admin")+'</button>'
        +'<button type="button" data-rm="'+esc(k)+'" class="btn sec mini danger">Delete</button></div>';
    }
    return '<div class="acc"'+(revd?' style="background:#fef2f2"':'')+'>'+head+acts+'</div>';
  }).join('');
  // blocked accounts no longer in the roster (deleted and never re-created)
  if(!acReadonly){
    var gone=Object.keys(accWork.revoked||{}).filter(function(k){ return !accWork.users[k]; });
    if(gone.length){
      var bh='<div style="margin-top:12px"><div class="hint" style="font-weight:700;color:var(--muted)">Blocked (deleted) — restore to let them sign back in</div>';
      bh+=gone.map(function(k){ return '<div class="acc" style="background:#fef2f2"><div class="acc-h"><span class="acc-eid">'+esc(k)+'</span>'+(nickMap[k]?'<span class="acc-nick">'+esc(nickMap[k])+'</span>':'')+'<span class="acc-badge" style="color:var(--red);font-weight:700">blocked</span></div><div class="acc-a"><button type="button" data-restore="'+esc(k)+'" class="btn sec mini on">Restore access</button></div></div>'; }).join('');
      bh+='</div>'; box.insertAdjacentHTML("beforeend",bh);
    }
  }
  // handlers — attached after every card AND the blocked list are in the DOM
  [].forEach.call(box.querySelectorAll('.acd'),function(s){ s.onchange=function(){ accWork.users[s.dataset.eid].design=s.value; }; });
  [].forEach.call(box.querySelectorAll('[data-msg]'),function(b){ b.onclick=function(){ var e=accWork.users[b.dataset.msg].eid; backToMei(); openChat(e); startThread(e); }; });
  [].forEach.call(box.querySelectorAll('[data-chats]'),function(b){ b.onclick=function(){ openChatLog(accWork.users[b.dataset.chats].eid); }; });
  [].forEach.call(box.querySelectorAll('[data-reset]'),function(b){ b.onclick=function(){ var k=b.dataset.reset; accWork.users[k].pwepoch=(accWork.users[k].pwepoch||0)+1; b.textContent="Reset ✓"; b.disabled=true; }; });
  [].forEach.call(box.querySelectorAll('[data-admin]'),function(b){ b.onclick=function(){ var k=b.dataset.admin; accWork.admins=accWork.admins||{}; if(accWork.admins[k]) delete accWork.admins[k]; else accWork.admins[k]=1; renderAcc(); }; });
  [].forEach.call(box.querySelectorAll('[data-rm]'),function(b){ b.onclick=function(){ var k=b.dataset.rm;
      if(accDir[k]&&accDir[k]._file) accDelDirs.push(accDir[k]._file);
      accWork.revoked=accWork.revoked||{}; accWork.revoked[k]=Date.now();         // logs out the current session; a re-created account is allowed back
      delete accWork.users[k]; renderAcc(); }; });
  [].forEach.call(box.querySelectorAll('[data-restore]'),function(b){ b.onclick=function(){ delete accWork.revoked[b.dataset.restore]; b.textContent="Restored ✓ — Save to apply"; b.disabled=true; }; });
}
$("acAdd").onclick=function(){
  var eid=$("acNewEid").value.trim(); if(!eid) return; var k=eid.toLowerCase();
  if(!accWork.users[k]) accWork.users[k]={eid:eid, design:$("acNewDesign").value, pwepoch:0};
  else accWork.users[k].design=$("acNewDesign").value;
  $("acNewEid").value=""; renderAcc();
};
$("acSearch").addEventListener("input",renderAcc);
$("acChatOnly").addEventListener("change",renderAcc);
$("acMode").onchange=function(){ accWork.mode=$("acMode").checked?"allowlist":"open"; };
$("acBack").onclick=function(){ if(adminFromAgent) backToMei(); else enterAdmin(); };
function cleanAccess(a){
  var o={mode:a.mode, users:{}, revoked:a.revoked||{}, admins:a.admins||{}, ts:Date.now()};
  Object.keys(a.users).forEach(function(k){ var u=a.users[k]; o.users[k]={eid:u.eid, design:u.design||"standard", pwepoch:u.pwepoch||0}; });
  return o;
}
$("acSave").onclick=async function(){
  var out=$("acMsg"); out.className="msg"; out.textContent="Saving…";
  var clean=cleanAccess(accWork);
  if(await writeAccess(clean,out)){
    accessCache=clean; try{localStorage.setItem("meinote.portal.access",JSON.stringify(clean));}catch(e){}
    for(var i=0;i<accDelDirs.length;i++){ await chatDeleteFile(accDelDirs[i]); } accDelDirs=[];
    out.className="msg ok"; out.textContent="Saved. Agents pick this up within a few seconds.";
  }
};
async function writeAccess(acc,out){
  var token=lsraw("meinote.portal.ghtoken");
  if(!token){ out.className="msg err"; out.textContent="Enter your passcode in Settings first."; return false; }
  var auth={Authorization:"Bearer "+token, Accept:"application/vnd.github+json"};
  try{
    var sha=null, g=await fetch(CFG.accessApi+"?ref="+encodeURIComponent(CFG.announceBranch),{headers:auth,cache:"no-store"});
    if(g.ok){ var j=await g.json(); sha=j.sha; } else if(g.status===401||g.status===403){ out.className="msg err"; out.textContent="Wrong passcode (HTTP "+g.status+")."; return false; }
    var body={message:"Update access list", content:b64enc(JSON.stringify(acc)), branch:CFG.announceBranch}; if(sha) body.sha=sha;
    var put=await fetch(CFG.accessApi,{method:"PUT",headers:auth,body:JSON.stringify(body)});
    if(put.ok) return true;
    out.className="msg err"; out.textContent=put.status===403||put.status===429?"GitHub is temporarily refusing saves (too many changes in a short time, HTTP "+put.status+"). Wait a few minutes and press Save again — nothing was lost.":"The server refused (HTTP "+put.status+") — your passcode may not have permission."; return false;
  }catch(e){ out.className="msg err"; out.textContent="Couldn't reach the server."; return false; }
}

/* ==========================================================================
   MESSAGES (agent-to-agent chat) — hidden; opened only by searching "chat".
   Reads go through raw (no passcode). Sending uses a chat-only passcode that
   can ONLY touch the separate chat repo. Thread/inbox file names are hashed so
   they can't be found by guessing EIDs; the admin can read every conversation.
   ========================================================================== */
var CHAT={ token:null, eid:null };
var chatInbox={}, chatSeenRead={}, chatToasted={}, chatPrimed=false, chatOpenThread=null, chatOpenWith=null, chatOpenPair=null, chatJoined=false;
function loadChatSeen(){ try{return JSON.parse(localStorage.getItem("meinote.portal.chatseen"))||{};}catch(e){return {};} }
function saveChatSeen(){ try{localStorage.setItem("meinote.portal.chatseen",JSON.stringify(chatSeenRead));}catch(e){} }
function xorStr(str,keyB64){ var key=atob(keyB64||""),out=""; if(!key)return str; for(var i=0;i<str.length;i++)out+=String.fromCharCode(str.charCodeAt(i)^key.charCodeAt(i%key.length)); return out; }
function chatObf(tok){ try{return btoa(xorStr(tok,CFG.chatXor));}catch(e){return "";} }
function chatDeobf(s){ try{return xorStr(atob(s),CFG.chatXor);}catch(e){return "";} }
async function chatHash(s){ try{ return (await sha256hex(String(s)+"|"+(CFG.chatSalt||""))).slice(0,32); }catch(e){ return djb2(String(s)+(CFG.chatSalt||"")); } }
function pairKey(a,b){ return [String(a).toLowerCase(),String(b).toLowerCase()].sort().join("__"); }
function chatTokenLocal(){ return lsraw("meinote.portal.chattoken"); }
async function loadChatToken(){
  if(CHAT.token) return CHAT.token;
  var local=chatTokenLocal(); if(local){ CHAT.token=local; return local; }
  if(!CFG.chatRaw) return null;
  try{ var r=await tfetch(CFG.chatRaw+"key.json?_="+Date.now(),{cache:"no-store"},8000); if(r.ok){ var j=await r.json(); if(j&&j.k){ var tok=chatDeobf(j.k); if(tok){ CHAT.token=tok; lsSetRaw("meinote.portal.chattoken",tok); return tok; } } } }catch(e){}
  return null;
}
function chatAuth(){ return CHAT.token?{Authorization:"Bearer "+CHAT.token, Accept:"application/vnd.github+json"}:null; }
function tfetch(url,opts,ms){ opts=opts||{}; var ac=(typeof AbortController!=="undefined")?new AbortController():null; if(ac)opts.signal=ac.signal; var to=ac?setTimeout(function(){ try{ac.abort();}catch(e){} },ms||8000):null;
  return fetch(url,opts).then(function(r){ if(to)clearTimeout(to); return r; },function(e){ if(to)clearTimeout(to); throw e; }); }
async function chatRawJson(path){ try{ var r=await tfetch(CFG.chatRaw+path+(CFG.chatRaw.indexOf("?")<0?"?_=":"&_=")+Date.now(),{cache:"no-store"},8000); if(r.ok) return await r.json(); }catch(e){} return null; }
// Live read for things that change by the second (games): the API is always current, unlike raw (CDN-cached ~5 min).
// Conditional requests (If-None-Match) answer 304 when nothing changed, and those don't use up the token's hourly limit.
var LIVE={};
async function chatLiveJson(path){
  var auth=chatAuth(); if(!auth){ try{ await loadChatToken(); }catch(e){} auth=chatAuth(); }
  if(!auth) return chatRawJson(path);
  var c=LIVE[path], h=Object.assign({},auth); if(c&&c.etag) h["If-None-Match"]=c.etag;
  try{ var r=await tfetch(CFG.chatApi+path+"?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:h,cache:"no-store"},8000);
    if(r.status===304&&c) return JSON.parse(JSON.stringify(c.json));
    if(r.ok){ var j=await r.json(), obj=null; try{ obj=JSON.parse(b64dec(j.content)); }catch(e){} LIVE[path]={etag:r.headers.get("ETag"),json:obj}; return obj?JSON.parse(JSON.stringify(obj)):null; }
    if(r.status===404) return null;
  }catch(e){}
  return c?JSON.parse(JSON.stringify(c.json)):chatRawJson(path);
}
function chatLiveSet(path,obj){ if(LIVE[path]) LIVE[path]={etag:null,json:obj}; }
async function chatApiGet(path){ var auth=chatAuth(); if(!auth) return {error:"noauth"};
  try{ var g=await tfetch(CFG.chatApi+path+"?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:auth,cache:"no-store"},8000);
    if(g.ok){ var j=await g.json(); var obj=null; try{obj=JSON.parse(b64dec(j.content));}catch(e){} return {sha:j.sha, json:obj}; }
    if(g.status===404) return {sha:null, json:null}; return {error:g.status}; }catch(e){ return {error:"net"}; } }
function chatApiPut(path,obj,sha,msg){ var body={message:msg||"chat", content:b64enc(JSON.stringify(obj)), branch:(CFG.chatBranch||"main")}; if(sha) body.sha=sha;
  return tfetch(CFG.chatApi+path,{method:"PUT",headers:chatAuth(),body:JSON.stringify(body)},12000); }
async function chatPutRetry(path,mutate,msg){
  for(var i=0;i<4;i++){
    var cur=await chatApiGet(path); if(cur.error) return false;
    var obj=cur.json||{}; if(mutate(obj)===false) return false;   // a mutate can cancel the write
    var put; try{ put=await chatApiPut(path,obj,cur.sha,msg); }catch(e){ return false; }
    if(put.ok) return true;
    if(put.status!==409 && put.status!==422) return false;
    await new Promise(function(r){ setTimeout(r,250+Math.random()*450); });
  }
  return false;
}
function bumpInbox(eid,th,other,ts){ return chatHash("inbox:"+eid.toLowerCase()).then(function(h){
  return chatPutRetry("u/"+h+".json",function(o){ o.threads=o.threads||{}; o.threads[th]={with:other, ts:ts}; o.updated=ts; },"inbox"); }); }
async function chatWritePair(pair,msg){                                       // write into a specific conversation (pair "a__b")
  var tok=await loadChatToken(); if(!tok) return {ok:false,err:"Messaging isn't set up yet — ask your admin."};
  var th=await chatHash(pair), parts=pair.split("__"), meK=CHAT.eid.toLowerCase();
  var clean={id:msg.id,from:msg.from,to:msg.to||"",text:msg.text,ts:msg.ts};
  var okT=await chatPutRetry("t/"+th+".json",function(o){ o.a=o.a||parts[0]; o.b=o.b||parts[1]; o.messages=o.messages||[]; if(!o.messages.some(function(m){return m.id===clean.id;})) o.messages.push(clean); if(o.messages.length>500) o.messages=o.messages.slice(-500); },"msg");
  if(!okT) return {ok:false,err:"Couldn’t send — GitHub may be busy. It will retry on its own, or tap the message to retry."};
  fetchThread.t=0;
  bumpInbox(parts[0],th,parts[1],msg.ts); bumpInbox(parts[1],th,parts[0],msg.ts);   // notify both sides (background)
  return {ok:true, th:th};
}
function chatWrite(to,msg){ return chatWritePair(pairKey(CHAT.eid,to), msg); }
var chatPolling=false, chatLocal={}, chatThreadCache={}, chatReadCache={};
async function pollChat(){
  if(!CHAT.eid || !CFG.chatRaw || chatPolling) return;
  chatPolling=true;
  try{
    var ip="u/"+(await chatHash("inbox:"+CHAT.eid.toLowerCase()))+".json";
    var inbox=await chatRawJson(ip);
    chatInbox=(inbox&&inbox.threads)||{};
    Object.keys(chatInbox).forEach(function(th){
      var meta=chatInbox[th]||{};
      if(!chatPrimed){ chatToasted[th]=meta.ts||0; return; }                 // baseline on first poll — don't toast the backlog
      if((meta.ts||0)>(chatToasted[th]||0)){
        chatToasted[th]=meta.ts;
        if(th!==chatOpenThread && (meta.ts||0)>(chatSeenRead[th]||0)) chatNotify(meta["with"],th);
      }
    });
    chatPrimed=true;                                                         // prime after the FIRST poll even if the inbox was empty
    if(!$("chatPanel").hidden){ renderConvos(); if(chatOpenThread) await fetchThread(true);
      if(chatOpenThread&&Date.now()-(pollChat.retryT||0)>30000){ pollChat.retryT=Date.now(); (chatLocal[chatOpenThread]||[]).filter(function(m){ return m._failed; }).forEach(function(m){ retrySend(m.id); }); } }
    signalChat();                                                            // update the MeiNote chat bubble's unread badge
  }catch(e){}finally{ chatPolling=false; }
}
function chatNotify(withEid,th){
  ping();
  var t=document.createElement("div"); t.className="toast"; t.style.cursor="pointer"; t.style.borderLeftColor="#7c3aed";
  var b=document.createElement("b"); b.textContent="Message"; b.style.color="#7c3aed"; t.appendChild(b);
  t.appendChild(document.createTextNode("New message from "+withEid));
  t.onclick=function(){ openChat(""); startThread(withEid); t.remove(); };
  $("toasts").appendChild(t); setTimeout(function(){ if(t.parentNode)t.remove(); },15000);
}
function fmtTime(ts){ try{ return new Date(ts).toLocaleString([], {month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}); }catch(e){ return ""; } }
function openChat(prefill){ if(!CHAT.eid) return; $("chatPanel").hidden=false; $("chatNewEid").value=prefill||""; renderConvos(); if(prefill) startThread(prefill); else $("chatNewEid").focus(); }
function closeChat(){ $("chatPanel").hidden=true; chatOpenThread=null; chatOpenWith=null; chatOpenPair=null; chatJoined=false; $("chatThreadWrap").hidden=true; }
function renderConvos(){
  var box=$("chatConvos"); var ths=Object.keys(chatInbox).sort(function(a,b){return (chatInbox[b].ts||0)-(chatInbox[a].ts||0);});
  if(!ths.length){ box.innerHTML='<p class="hint" style="padding:6px">No conversations yet. Enter an EID above to start one.</p>'; return; }
  box.innerHTML=ths.map(function(th){ var m=chatInbox[th]||{}; var unread=((m.ts||0)>(chatSeenRead[th]||0));
    return '<button type="button" class="convo'+(th===chatOpenThread?' on':'')+'" data-with="'+esc(m["with"])+'" style="display:flex;align-items:center;gap:7px">'+avatarHtml(m["with"],22)+'<span style="flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis">'+esc(nickOf(m["with"]))+'</span>'+(unread?' <span class="dot"></span>':'')+'</button>'; }).join('');
  [].forEach.call(box.querySelectorAll('.convo'),function(b){ b.onclick=function(){ startThread(b.dataset["with"]); }; });
}
async function startThread(otherEid){
  otherEid=String(otherEid||"").trim(); if(!otherEid) return;
  try{ otherEid=await mbResolveChat(otherEid); }catch(e){}
  if(otherEid.toLowerCase()===CHAT.eid.toLowerCase()){ $("chatMsg").textContent="That's your own EID."; $("chatThreadWrap").hidden=false; return; }
  chatOpenWith=otherEid; chatJoined=false; chatOpenPair=pairKey(CHAT.eid,otherEid); chatOpenThread=await chatHash(chatOpenPair);
  ensureProfile(otherEid); $("chatWith").innerHTML="Chat with "+nameHtml(otherEid); $("chatMsg").textContent=""; $("chatThreadWrap").hidden=false;
  renderConvos(); renderThreadNow(); $("chatInput").focus(); fetchThread(true);     // show instantly from cache, refresh in background
  $("chatInput").disabled=false; $("chatInput").placeholder="Type a message…";
  mbCanChat(otherEid).then(function(ok){ if(chatOpenWith!==otherEid) return; $("chatInput").disabled=!ok; $("chatInput").placeholder=ok?"Type a message…":"Add them as a meiBook friend to message";
    if(!ok) $("chatMsg").textContent="🔒 You're not meiBook friends yet. Add "+mbNick(otherEid)+" as a friend in meiBook (👥 People) to message them."; }).catch(function(){});
}
async function joinThread(a,b){                                                    // admin steps into an existing conversation
  chatOpenWith=null; chatJoined=true; chatOpenPair=pairKey(a,b); chatOpenThread=await chatHash(chatOpenPair); $("chatInput").disabled=false;
  $("chatPanel").hidden=false; $("chatNewEid").value="";
  $("chatWith").textContent="Joined — "+nickOf(a)+" ↔ "+nickOf(b); $("chatMsg").textContent=""; $("chatThreadWrap").hidden=false;
  renderConvos(); renderThreadNow(); fetchThread(true); $("chatInput").focus();
}
function chatText(t){ var s=esc(t||""); return s.replace(/\[\[game:([a-f0-9]{8,32})\]\]/g,function(){ return '<br><i style="opacity:.7">🎮 (game invite — games have been removed)</i>'; }); }
function renderThreadNow(){
  if(!chatOpenThread) return;
  var server=chatThreadCache[chatOpenThread]||[], ids={}; server.forEach(function(m){ ids[m.id]=1; });
  var local=(chatLocal[chatOpenThread]||[]).filter(function(m){ return !ids[m.id]; });   // drop any the server now has
  chatLocal[chatOpenThread]=local;
  var msgs=server.concat(local).slice().sort(function(a,b){ return (a.ts||0)-(b.ts||0); });
  var meK=CHAT.eid?CHAT.eid.toLowerCase():"", parts=(chatOpenPair||"").split("__"), otherK=parts[0]===meK?parts[1]:parts[0];
  var read=chatReadCache[chatOpenThread]||{}, lastSeenIdx=-1;
  if(!chatJoined && otherK){ for(var j=0;j<msgs.length;j++){ var mm=msgs[j]; if(String(mm.from).toLowerCase()===meK && (read[otherK]||0)>=mm.ts) lastSeenIdx=j; } }
  var box=$("chatMsgs"), atBottom=box.scrollHeight-box.scrollTop-box.clientHeight<80, newThread=box.dataset.th!==chatOpenThread;
  var html=msgs.map(function(m,i){ var mine=(String(m.from).toLowerCase()===meK);
    var who=chatJoined?('<b style="font-size:10px;opacity:.75;display:block">'+esc(nickOf(m.from))+'</b>'):"";
    var tag=m._failed?" · failed — tap to retry":(m._pending?" · sending…":(i===lastSeenIdx?" · Seen":""));
    return '<div class="bub '+(mine?'me':'them')+'"'+(m._failed?' data-retry="'+esc(m.id)+'" style="cursor:pointer"':'')+'>'+who+'<span>'+chatText(m.text)+'</span><i>'+fmtTime(m.ts)+esc(tag)+'</i></div>'; }).join('');
  var lastMine=msgs.length&&String(msgs[msgs.length-1].from).toLowerCase()===meK&&msgs[msgs.length-1]._pending;
  if(!newThread&&box._html===html) return;                                    // nothing changed: leave the scroll position alone
  box.innerHTML=html; box._html=html; box.dataset.th=chatOpenThread;
  if(newThread||atBottom||lastMine) box.scrollTop=box.scrollHeight;          // follow new messages only if you were already at the bottom
  [].forEach.call(box.querySelectorAll('[data-retry]'),function(el){ el.onclick=function(){ retrySend(el.getAttribute("data-retry")); }; });
}
function markThreadRead(th,meK,ts){ chatReadCache[th]=chatReadCache[th]||{}; chatReadCache[th][meK]=ts;
  chatPutRetry("t/"+th+".json",function(o){ o.read=o.read||{}; if((o.read[meK]||0)<ts) o.read[meK]=ts; },"read"); }
async function fetchThread(markRead){
  if(!chatOpenThread) return; var th=chatOpenThread;
  var now=Date.now(), live=markRead!=="raw"&&(!fetchThread.t||now-fetchThread.t>=5000||fetchThread.th!==th);
  if(live){ fetchThread.t=now; fetchThread.th=th; }
  var data=live?await chatLiveJson("t/"+th+".json"):await chatRawJson("t/"+th+".json");
  if(chatOpenThread!==th) return;                                                // switched away mid-fetch
  chatThreadCache[th]=(data&&data.messages)||[]; chatReadCache[th]=(data&&data.read)||{}; renderThreadNow();
  if(markRead){
    var msgs=chatThreadCache[th], top=0; msgs.forEach(function(m){ if(m.ts>top)top=m.ts; });
    if(top){ chatSeenRead[th]=Math.max(chatSeenRead[th]||0,top); chatToasted[th]=Math.max(chatToasted[th]||0,top); saveChatSeen(); renderConvos(); }
    var meK=CHAT.eid.toLowerCase(), parts=(chatOpenPair||"").split("__");
    if(!chatJoined && parts.indexOf(meK)>=0){                                     // write a read-receipt so the other side sees "Seen"
      var curRead=(chatReadCache[th]||{})[meK]||0;
      if(top>curRead && msgs.some(function(m){ return String(m.from).toLowerCase()!==meK && m.ts>curRead; })) markThreadRead(th,meK,top);
    }
  }
}
function retrySend(id){ var arr=chatLocal[chatOpenThread]||[]; var m=arr.filter(function(x){return x.id===id;})[0]; if(!m||!chatOpenPair)return;
  m._failed=false; m._pending=true; renderThreadNow();
  chatWritePair(chatOpenPair,m).then(function(res){ m._pending=false; if(!res.ok)m._failed=true; renderThreadNow(); });
}
async function chatSendUI(){
  var out=$("chatMsg"); out.textContent="";
  var text=($("chatInput").value||"").trim(); if(!text) return; if(!CHAT.eid) return;
  var pair=chatOpenPair, to=chatOpenWith;
  if(!pair){                                                                       // starting fresh from the "enter EID" box
    to=($("chatNewEid").value||"").trim();
    if(!to){ out.textContent="Enter an EID."; return; }
    if(to.toLowerCase()===CHAT.eid.toLowerCase()){ out.textContent="That's your own EID."; return; }
    chatOpenWith=to; chatJoined=false; chatOpenPair=pair=pairKey(CHAT.eid,to); chatOpenThread=await chatHash(pair);
    $("chatWith").innerHTML="Chat with "+nameHtml(to); $("chatThreadWrap").hidden=false;
  }
  if(!chatJoined&&!(await mbCanChat(to))){ out.textContent="🔒 You can only message meiBook friends. Add "+mbNick(to)+" as a friend in meiBook (👥 People) first."; return; }
  $("chatInput").value="";
  var th=chatOpenThread;
  var msg={id:"m"+Date.now()+Math.random().toString(16).slice(2,6), from:CHAT.eid, to:to||"", text:text, ts:Date.now(), _pending:true};
  chatLocal[th]=(chatLocal[th]||[]); chatLocal[th].push(msg);                       // show it immediately
  chatSeenRead[th]=msg.ts; chatToasted[th]=msg.ts; saveChatSeen();
  if(!chatJoined) chatInbox[th]={ "with":to, ts:msg.ts };
  renderThreadNow(); renderConvos();
  var res=await chatWritePair(pair,msg);                                           // writes in the background
  msg._pending=false; if(!res.ok){ msg._failed=true; out.textContent=res.err; }
  if(chatOpenThread===th) renderThreadNow();
  fetchThread(false);
}
/* admin: read every conversation (silent) */
async function openChatLog(eidFilter){
  eidFilter=(typeof eidFilter==="string")?eidFilter.toLowerCase():null;
  $("chatLogPanel").hidden=false; $("clThread").hidden=true;
  var box=$("clList"); box.innerHTML='<p class="hint" style="padding:6px">Loading…</p>';
  await loadChatToken(); var auth=chatAuth();
  if(!auth){ box.innerHTML='<p class="hint" style="padding:6px;color:var(--red)">Enter the chat passcode in Settings first.</p>'; return; }
  var dirP = Object.keys(nickMap).length?Promise.resolve():loadDirectory();        // nicknames
  var r; try{ r=await tfetch(CFG.chatApi+"t?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:auth,cache:"no-store"},10000); }
  catch(e){ box.innerHTML='<p class="hint" style="padding:6px">Couldn’t reach the chat server.</p>'; return; }
  if(!r.ok){ box.innerHTML='<p class="hint" style="padding:6px">'+(r.status===404?"No conversations yet.":"Couldn’t load (HTTP "+r.status+").")+'</p>'; return; }
  var files=(await r.json()).filter(function(f){ return /\.json$/.test(f.name); });
  var reads=await Promise.all(files.map(function(f){ return chatRawJson("t/"+f.name).then(function(d){ return {f:f,d:d}; }); }));   // parallel
  await dirP;
  var items=reads.filter(function(x){ return x.d&&x.d.messages&&x.d.messages.length; }).map(function(x){ var d=x.d, last=d.messages[d.messages.length-1]; return {name:x.f.name,a:d.a,b:d.b,ts:last.ts,n:d.messages.length}; });
  if(eidFilter) items=items.filter(function(it){ return String(it.a).toLowerCase()===eidFilter||String(it.b).toLowerCase()===eidFilter; });
  items.sort(function(x,y){return y.ts-x.ts;});
  if(!items.length){ box.innerHTML='<p class="hint" style="padding:6px">'+(eidFilter?"No conversations for "+esc(eidFilter)+".":"No conversations yet.")+'</p>'; return; }
  box.innerHTML=items.map(function(it){ return '<button type="button" class="convo" data-f="'+esc(it.name)+'" data-a="'+esc(it.a||"")+'" data-b="'+esc(it.b||"")+'">'+esc(nickOf(it.a))+' ↔ '+esc(nickOf(it.b))+' <span style="color:var(--muted);font-weight:500">· '+it.n+' · '+fmtTime(it.ts)+'</span></button>'; }).join('');
  [].forEach.call(box.querySelectorAll('.convo'),function(btn){ btn.onclick=function(){ showLogThread(btn.dataset.f, btn.dataset.a, btn.dataset.b); }; });
}
async function showLogThread(fname, a, b){
  var d=await chatRawJson("t/"+fname); var msgs=(d&&d.messages)||[]; a=a||d.a; b=b||d.b;
  $("clThread").hidden=false;
  $("clThreadTitle").innerHTML='<div style="display:flex;align-items:center;gap:8px"><button type="button" class="btn sec mini" id="clBack">← Conversations</button><span>'+esc(nickOf(a))+' ↔ '+esc(nickOf(b))+'</span></div>'
    +'<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><button type="button" class="btn sec mini" id="clJoin">Join &amp; reply</button><button type="button" class="btn sec mini danger" id="clDel">Delete conversation</button></div>';
  $("clBack").onclick=function(){ $("clThread").hidden=true; };
  var read=(d&&d.read)||{};
  $("clMsgs").innerHTML=msgs.map(function(m){ var seen=(String(m.from).toLowerCase()===String(a).toLowerCase())?((read[String(b).toLowerCase()]||0)>=m.ts):((read[String(a).toLowerCase()]||0)>=m.ts);
    return '<div class="logmsg"><b>'+esc(nickOf(m.from))+'</b> <i>'+fmtTime(m.ts)+(seen?' · seen':'')+'</i><br>'+esc(m.text)+'</div>'; }).join('');
  var mb=$("clMsgs"); mb.scrollTop=mb.scrollHeight;
  $("clJoin").onclick=function(){ $("chatLogPanel").hidden=true; joinThread(a,b); };
  $("clDel").onclick=function(){ if($("clDel").getAttribute("data-c")){ $("clDel").textContent="Deleting…"; deleteConversation(fname,a,b); } else { $("clDel").setAttribute("data-c","1"); $("clDel").textContent="Tap again to confirm"; } };
}
async function deleteConversation(fname,a,b){
  var auth=chatAuth(); if(!auth) return; var th=fname.replace(/\.json$/,"");
  try{ var g=await tfetch(CFG.chatApi+"t/"+fname+"?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:auth,cache:"no-store"},10000);
    if(g.ok){ var j=await g.json(); await tfetch(CFG.chatApi+"t/"+fname,{method:"DELETE",headers:auth,body:JSON.stringify({message:"delete conversation",sha:j.sha,branch:(CFG.chatBranch||"main")})},12000); } }catch(e){}
  if(a) await chatPutRetry("u/"+(await chatHash("inbox:"+String(a).toLowerCase()))+".json",function(o){ if(o.threads) delete o.threads[th]; },"inbox");
  if(b) await chatPutRetry("u/"+(await chatHash("inbox:"+String(b).toLowerCase()))+".json",function(o){ if(o.threads) delete o.threads[th]; },"inbox");
  $("clThread").hidden=true; openChatLog();                                        // refresh the list
}
$("chatClose").onclick=closeChat;
$("chatStart").onclick=function(){ startThread($("chatNewEid").value); };
$("chatNewEid").addEventListener("keydown",function(e){ if(e.key==="Enter") startThread($("chatNewEid").value); });
$("chatSendBtn").onclick=chatSendUI;
/* emoji picker */
var EMOJI={"😊":"😀😃😄😁😆😅🤣😂🙂😉😊😇🥰😍🤩😘😋😛😜🤪🤗🤭🤫🤔😐😑😶🙄😏😴😪😌😎🥳🤓😮😯😲🥺😢😭😤😠😡🤯😳😱😨😰😓🤥🫠🫡🤝",
  "👍":"👍👎👌✌️🤞🤟🤘👏🙌👐🙏💪👋🤙👀💯✅❌⚠️❗❓💡🔥⭐✨🎉🎊🎈🏆🥇🎯📌📎📝📞☎️💻⏰⏳⌛📅☕🍵🍕🍔🍟🍩🍪🎂",
  "❤️":"❤️🧡💛💚💙💜🤎🖤🤍💖💗💓💞💕💘💝💟❣️💔🌹🌷🌻🌸🌼💐🍀🌈☀️🌙⭐🌟🦋🐣🐥🦖🦕🐶🐱🐼🐨🦊🐻🐰🐸🦄🐢"};
function buildEmoji(tab){
  var pop=$("chatEmojiPop"); tab=tab||"😊";
  var list=Array.from(new Intl.Segmenter?new Intl.Segmenter(undefined,{granularity:"grapheme"}).segment(EMOJI[tab]):[]).map(function(s){return s.segment;});
  if(!list.length) list=EMOJI[tab].match(/\p{Extended_Pictographic}(\uFE0F)?/gu)||[];
  pop.innerHTML='<div class="et">'+Object.keys(EMOJI).map(function(k){ return '<button type="button" data-et="'+k+'" class="'+(k===tab?'on':'')+'">'+k+'</button>'; }).join("")+'</div><div class="eg">'+list.map(function(e){ return '<button type="button" data-e="'+e+'">'+e+'</button>'; }).join("")+'</div>';
}
$("chatEmojiBtn").onclick=function(e){ e.stopPropagation(); var pop=$("chatEmojiPop"); if(pop.hidden){ buildEmoji(); pop.hidden=false; } else pop.hidden=true; };
$("chatEmojiPop").addEventListener("click",function(e){
  e.stopPropagation(); var t=e.target.closest("[data-et]"); if(t){ buildEmoji(t.dataset.et); return; }
  var b=e.target.closest("[data-e]"); if(!b) return; var inp=$("chatInput"), s=inp.selectionStart!=null?inp.selectionStart:inp.value.length, en=inp.selectionEnd!=null?inp.selectionEnd:s;
  inp.value=inp.value.slice(0,s)+b.dataset.e+inp.value.slice(en); var pos=s+b.dataset.e.length; inp.focus(); try{ inp.setSelectionRange(pos,pos); }catch(x){}
});
document.addEventListener("click",function(){ var pop=$("chatEmojiPop"); if(pop&&!pop.hidden) pop.hidden=true; });
$("chatInput").addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); chatSendUI(); } });
$("clClose").onclick=function(){ $("chatLogPanel").hidden=true; };
$("apChatLog").onclick=function(){ openChatLog(); };
$("apFeedback").onclick=function(){ openFeedback(); };
$("apBg").onclick=function(){ openBackgrounds(); };
$("apGreet").onclick=function(){ openGreetings(); };
var grConf=null, grCur="default";
function grBlank(){ return Object.assign({},GREET_DEFAULT,{from:"",until:""}); }
function grFillTargets(){
  var sel=$("grTarget"), keys=Object.keys(grConf.users).sort();
  sel.innerHTML='<option value="default">Everyone (default greeting)</option>'+keys.map(function(k){ var n=nickMap[k]; return '<option value="'+esc(k)+'">EID '+esc(grConf.users[k].eid||k)+(n?' · '+esc(n):'')+'</option>'; }).join("");
  sel.value=grCur in grConf.users||grCur==="default"?grCur:"default";
  $("grList").innerHTML=keys.length?keys.map(function(k){ var g=grConf.users[k], act=greetActive(g); return '<div style="display:flex;justify-content:space-between;gap:8px;padding:6px 8px;border:1px solid #e2e8f0;border-radius:10px;cursor:pointer" data-gk="'+esc(k)+'"><span><b>'+esc(g.eid||k)+'</b>'+(nickMap[k]?' · '+esc(nickMap[k]):'')+' — '+esc(String(g.title||"").slice(0,40))+'</span><span style="color:'+(act?'#15803d':'#94a3b8')+'">'+(act?'active':(g.on===false?'off':'scheduled'))+'</span></div>'; }).join(""):'<span>None yet — add an EID on the left.</span>';
  [].forEach.call($("grList").querySelectorAll("[data-gk]"),function(d){ d.onclick=function(){ grStash(); grCur=d.dataset.gk; grFillTargets(); grLoadForm(); }; });
}
function grGet(){ return grCur==="default"?(grConf["default"]||(grConf["default"]=grBlank())):grConf.users[grCur]; }
function grLoadForm(){
  var g=Object.assign(grBlank(),grGet()||{});
  $("grOn").checked=g.on!==false; $("grTitle").value=g.title||""; $("grBody").value=g.body||""; $("grEmoji").value=g.emoji||""; $("grColor").value=g.color||"#15803d";
  $("grStyle").value=g.style||"toast"; $("grDur").value=String(g.dur==null?9:g.dur); if(!$("grDur").value) $("grDur").value="9"; $("grOnce").checked=!!g.once; $("grFx").checked=!!g.fx;
  $("grFrom").value=g.from||""; $("grUntil").value=g.until||""; $("grDel").hidden=grCur==="default";
  $("grDates").style.display=grCur==="default"?"none":""; $("grDatesHint").style.display=grCur==="default"?"none":"";
}
function grStash(){
  var g=grGet(); if(!g) return;
  Object.assign(g,{on:$("grOn").checked,title:$("grTitle").value.trim(),body:$("grBody").value.trim(),emoji:$("grEmoji").value.trim(),color:$("grColor").value,style:$("grStyle").value,dur:parseInt($("grDur").value,10),once:$("grOnce").checked,fx:$("grFx").checked});
  if(grCur!=="default"){ g.from=$("grFrom").value; g.until=$("grUntil").value; }
}
async function openGreetings(){
  show("screen-greet"); $("grMsg").className="msg"; $("grMsg").textContent="Loading…";
  grConf=await loadGreetings(true); if(!grConf["default"]) grConf["default"]=grBlank(); grCur="default";
  grFillTargets(); grLoadForm(); $("grMsg").textContent="";
}
["grTitle","grBody","grEmoji"].forEach(function(id){ $(id).addEventListener("input",function(){ grStash(); clearTimeout(grStash._t); grStash._t=setTimeout(grFillTargets,400); }); });
$("grTarget").onchange=function(){ grStash(); grCur=this.value; grFillTargets(); grLoadForm(); };
$("grAddEid").onclick=function(){ var e=$("grNewEid").value.trim(); if(!/^[A-Za-z0-9._-]{3,20}$/.test(e)){ $("grMsg").className="msg err"; $("grMsg").textContent="Type a valid EID first."; return; }
  grStash(); var k=e.toLowerCase(); if(!grConf.users[k]) grConf.users[k]=Object.assign(grBlank(),{eid:e,title:"{part}, {name}! 🎉",body:"",style:"card",dur:0,once:true,fx:true,emoji:"🎉",color:"#db2777"});
  grCur=k; $("grNewEid").value=""; grFillTargets(); grLoadForm(); $("grMsg").className="msg"; $("grMsg").textContent="Added — write their greeting, then Save."; };
$("grDel").onclick=function(){ if(grCur==="default") return; delete grConf.users[grCur]; grCur="default"; grFillTargets(); grLoadForm(); $("grMsg").className="msg"; $("grMsg").textContent="Removed — press Save to apply."; };
$("grPreview").onclick=function(){ grStash(); var g=Object.assign({},GREET_DEFAULT,grGet()); var who=grCur==="default"?(curUser||{eid:"439055",nick:"Castel",schedule:"openers"}):{eid:grConf.users[grCur].eid||grCur,nick:nickMap[grCur]||"",schedule:"openers"}; showGreeting(g,who); };
$("grBack").onclick=function(){ show("screen-adminpanel"); };
$("grSave").onclick=async function(){
  grStash(); var m=$("grMsg"); m.className="msg"; m.textContent="Saving…"; this.disabled=true;
  var out={"default":grConf["default"],users:grConf.users,updated:Date.now()};
  var r=await ghPutFile("greetings.json",b64enc(JSON.stringify(out,null,1)),"Update greetings");
  this.disabled=false;
  if(r.ok){ jset("meinote.portal.greetconf",out); grFillTargets(); m.className="msg ok"; m.textContent="Saved ✓ Agents see it the next time they open MeiNote."; }
  else { m.className="msg err"; m.textContent=r.err||"Couldn't save."; }
};
$("fbClose").onclick=function(){ $("fbPanel").hidden=true; };
$("apChatEnable").onclick=async function(){
  var tok=$("apChatToken").value.trim(), m=$("apMsg");
  if(!tok){ m.className="msg err"; m.textContent="Enter the chat passcode first."; return; }
  lsSetRaw("meinote.portal.chattoken",tok); CHAT.token=tok;
  m.className="msg"; m.textContent="Turning on messaging…";
  try{
    var sha=null, g=await fetch(CFG.chatApi+"key.json?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:chatAuth(),cache:"no-store"});
    if(g.ok){ sha=(await g.json()).sha; } else if(g.status===401||g.status===403){ m.className="msg err"; m.textContent="Wrong chat passcode (HTTP "+g.status+")."; return; }
    var body={message:"chat key", content:b64enc(JSON.stringify({k:chatObf(tok)})), branch:(CFG.chatBranch||"main")}; if(sha) body.sha=sha;
    var put=await fetch(CFG.chatApi+"key.json",{method:"PUT",headers:chatAuth(),body:JSON.stringify(body)});
    if(put.ok){ m.className="msg ok"; m.textContent="Messaging is on. Agents open it by searching “chat”."; }
    else{ m.className="msg err"; m.textContent="Couldn’t turn it on (HTTP "+put.status+") — check the chat passcode’s permissions."; }
  }catch(e){ m.className="msg err"; m.textContent="Couldn’t reach the chat server."; }
};
window.addEventListener("message",function(e){ var d=e&&e.data; if(!d)return;
  if(d.type==="meinote-open-chat") openChat(d.eid||"");
  else if(d.type==="meinote-open-admin") openAdminFromAgent();
  else if(d.type==="meinote-quiz"){ try{ if(e.source) e.source.postMessage({type:"meinote-quiz-ack"},"*"); }catch(x){} try{ if(d.view==="leaderboard") qzLeaderboard(); else qzOpen(); }catch(x){} }
  else if(d.type==="meinote-chat-hide"){ lsSetRaw("meinote.portal.chatbubblehidden", d.hidden?"1":""); signalChat(); }
  else if(d.type==="meinote-feedback") submitFeedback(d);
});
/* ---------- backgrounds: a see-through picture over any design (admin sets it, agents see it) ---------- */
var REPO_RAW=(CFG.versionsRaw||"").replace(/versions\.json(\?.*)?$/,""), REPO_API=(CFG.versionsApi||"").replace(/versions\.json$/,"");
var BG_DEF={op:18, zoom:100, x:50, y:50, fit:"cover", hideFlowers:false};
var bgConf=null, bgWork=null, bgPending={}, bgAppliedSig="";
async function loadBackgrounds(fresh){
  var j=null;
  if(fresh && ghAuth()){ try{ var g=await fetch(REPO_API+"backgrounds.json?ref="+encodeURIComponent(CFG.announceBranch||"main"),{headers:ghAuth(),cache:"no-store"}); if(g.ok){ var x=await g.json(); j=JSON.parse(b64dec(x.content)); } }catch(e){} }
  if(!j){ try{ var r=await tfetch(REPO_RAW+"backgrounds.json?_="+Date.now(),{cache:"no-store"},8000); if(r.ok) j=await r.json(); }catch(e){} }
  if(!j){ j=jget("meinote.portal.bgconf",null); } else jset("meinote.portal.bgconf",j);
  bgConf=(j&&j.designs)?j:{designs:{}}; return bgConf;
}
function bgFor(designKey){ var d=(bgConf&&bgConf.designs)||{}; return d[designKey]||d["*"]||null; }
function bgCss(c,src){                     // the layer's look, shared by the preview and MeiNote
  var size=c.fit==="contain"?"contain":(c.fit==="tile"?(Math.max(40,Math.round(320*c.zoom/100))+"px auto"):"cover");
  var scale=c.fit==="tile"?1:c.zoom/100;
  return "background-image:url('"+src+"');background-size:"+size+";background-repeat:"+(c.fit==="tile"?"repeat":"no-repeat")+";background-position:"+c.x+"% "+c.y+"%;"+
         "opacity:"+(c.op/100)+";transform:scale("+scale+");transform-origin:"+c.x+"% "+c.y+"%;";
}
async function bgImageSrc(path){          // cached copy first (instant + works offline), else the live file
  if(!path) return "";
  var cache=jget("meinote.portal.bgimg",{}); if(cache[path]) return cache[path];
  var url=REPO_RAW+path;
  try{ var r=await tfetch(url,{cache:"force-cache"},12000); if(r.ok){ var bl=await r.blob(); var data=await new Promise(function(res){ var fr=new FileReader(); fr.onload=function(){ res(fr.result); }; fr.readAsDataURL(bl); });
    if(String(data).length<1800000){ cache={}; cache[path]=data; jset("meinote.portal.bgimg",cache); } return data; } }catch(e){}
  return url;
}
async function applyBackground(){         // into the agent's MeiNote frame
  try{
    if(!curUser) return; var c=bgFor((curUser.design)||"standard");
    var d=$("meiFrame").contentWindow&&$("meiFrame").contentWindow.document; if(!d||!d.body) return;
    var sig=JSON.stringify(c||null); 
    var old=d.getElementById("meiBgLayer"), st=d.getElementById("meiBgStyle");
    if(!c||!c.img){ if(old) old.remove(); if(st) st.remove(); bgAppliedSig=sig; return; }
    var src=await bgImageSrc(c.img); c=Object.assign({},BG_DEF,c);
    if(!st){ st=d.createElement("style"); st.id="meiBgStyle"; d.head.appendChild(st); }
    st.textContent="#meiBgLayer{position:fixed;inset:0;z-index:45;pointer-events:none;"+bgCss(c,src)+"}"+(c.hideFlowers?".mei-tulips{display:none!important}":"");
    if(!old){ old=d.createElement("div"); old.id="meiBgLayer"; old.setAttribute("aria-hidden","true"); d.body.appendChild(old); }
    bgAppliedSig=sig;
  }catch(e){}
}
async function refreshBackground(){ await loadBackgrounds(false); var c=bgFor((curUser&&curUser.design)||"standard"); if(JSON.stringify(c||null)!==bgAppliedSig) applyBackground(); }

/* admin screen */
function bgTargets(){ var o=[["*","All designs (default)"],["standard","Standard (by schedule)"]]; Object.keys(DESIGNS).forEach(function(k){ if(k!=="standard") o.push([k,DESIGNS[k]]); }); return o; }
async function openBackgrounds(){
  show("screen-bg"); $("bgMsg").className="msg"; $("bgMsg").textContent="Loading…";
  await loadVersions(); await loadBackgrounds(true);
  bgWork=JSON.parse(JSON.stringify(bgConf)); bgPending={};
  var sel=$("bgTarget"), cur=sel.value||"*"; sel.innerHTML=bgTargets().map(function(t){ return '<option value="'+esc(t[0])+'">'+esc(t[1])+((bgWork.designs[t[0]]||{}).img?" 🖼️":"")+'</option>'; }).join(""); sel.value=cur;
  $("bgMsg").textContent=""; bgLoadForm();
}
function bgCurrent(){ var k=$("bgTarget").value; return bgWork.designs[k]=bgWork.designs[k]||Object.assign({},BG_DEF); }
function bgLoadForm(){
  var k=$("bgTarget").value, c=Object.assign({},BG_DEF,bgWork.designs[k]||{});
  $("bgOp").value=c.op; $("bgZoom").value=c.zoom; $("bgX").value=c.x; $("bgY").value=c.y; $("bgFit").value=c.fit; $("bgHideFlowers").checked=!!c.hideFlowers; $("bgFile").value="";
  var has=bgPending[k]||(bgWork.designs[k]||{}).img;
  $("bgFileInfo").textContent=bgPending[k]?"New picture ready — press Save.":(has?"Picture set. Choose another file to replace it.":(k!=="*"&&(bgWork.designs["*"]||{}).img?"Uses the “All designs” picture unless you choose one here.":"No picture set for this design."));
  bgPreview();
}
function bgReadForm(){ var c=bgCurrent(); c.op=+$("bgOp").value; c.zoom=+$("bgZoom").value; c.x=+$("bgX").value; c.y=+$("bgY").value; c.fit=$("bgFit").value; c.hideFlowers=$("bgHideFlowers").checked; bgPreview(); }
async function bgPreview(){
  var k=$("bgTarget").value, c=Object.assign({},BG_DEF,bgWork.designs[k]||{}), lay=$("bgPrevLayer");
  $("bgOpV").textContent=c.op+"%"; $("bgZoomV").textContent=c.zoom+"%"; $("bgXV").textContent=c.x+"%"; $("bgYV").textContent=c.y+"%";
  var src=(bgPending[k]&&bgPending[k].data)||((bgWork.designs[k]||{}).img?await bgImageSrc(bgWork.designs[k].img):"");
  if(!src&&k!=="*"&&(bgWork.designs["*"]||{}).img){ c=Object.assign({},BG_DEF,bgWork.designs["*"]); src=await bgImageSrc(c.img); }
  lay.style.cssText=src?bgCss(c,src):"";
}
function bgShrink(file){                  // resize in the browser so agents download a light file
  return new Promise(function(res,rej){
    var fr=new FileReader(); fr.onerror=rej; fr.onload=function(){ var img=new Image(); img.onerror=rej; img.onload=function(){
      var max=1920, w=img.naturalWidth, h=img.naturalHeight, s=Math.min(1,max/Math.max(w,h)); w=Math.round(w*s); h=Math.round(h*s);
      var cv=document.createElement("canvas"); cv.width=w; cv.height=h; var cx=cv.getContext("2d"); cx.drawImage(img,0,0,w,h);
      var png=/png|gif|webp/i.test(file.type), data=cv.toDataURL(png?"image/png":"image/jpeg",.86);
      if(png && data.length>900000) data=cv.toDataURL("image/jpeg",.86), png=false;     // big transparent images become JPEG
      res({data:data, ext:png?"png":"jpg", w:w, h:h}); }; img.src=fr.result; }; fr.readAsDataURL(file); });
}
async function ghPutFile(path,b64,msg){
  var auth=ghAuth(); if(!auth) return {ok:false,err:"Enter your passcode in Settings first."};
  var sha=null; try{ var g=await fetch(REPO_API+path+"?ref="+encodeURIComponent(CFG.announceBranch||"main"),{headers:auth,cache:"no-store"}); if(g.ok) sha=(await g.json()).sha; }catch(e){}
  var body={message:msg, content:b64, branch:CFG.announceBranch||"main"}; if(sha) body.sha=sha;
  try{ var put=await fetch(REPO_API+path,{method:"PUT",headers:auth,body:JSON.stringify(body)}); return put.ok?{ok:true}:{ok:false,err:"The server refused (HTTP "+put.status+")."}; }catch(e){ return {ok:false,err:"Couldn't reach the server."}; }
}
async function bgSave(){
  var m=$("bgMsg"); m.className="msg"; m.textContent="Saving…"; $("bgSave").disabled=true;
  try{
    for(var k in bgPending){ var p=bgPending[k], path="bg/"+k.replace(/[^a-z0-9_-]/gi,"_").replace(/^_$/,"all")+"-"+Date.now()+"."+p.ext;
      var up=await ghPutFile(path,p.data.split(",")[1],"Background picture for "+k); if(!up.ok){ m.className="msg err"; m.textContent=up.err; return; }
      var cache=jget("meinote.portal.bgimg",{}); if(p.data.length<1800000){ cache={}; cache[path]=p.data; jset("meinote.portal.bgimg",cache); }
      bgCurrent0(k).img=path; }
    bgWork.ts=Date.now();
    var r=await ghPutFile("backgrounds.json",b64enc(JSON.stringify(bgWork,null,1)),"Update backgrounds"); if(!r.ok){ m.className="msg err"; m.textContent=r.err; return; }
    bgPending={}; bgConf=JSON.parse(JSON.stringify(bgWork)); jset("meinote.portal.bgconf",bgConf);
    m.className="msg ok"; m.textContent="Saved. Agents see it within a couple of minutes (or when they reopen MeiNote)."; openBackgroundsKeep();
  } finally { $("bgSave").disabled=false; }
}
function bgCurrent0(k){ return bgWork.designs[k]=bgWork.designs[k]||Object.assign({},BG_DEF); }
function openBackgroundsKeep(){ var sel=$("bgTarget"), v=sel.value; [].forEach.call(sel.options,function(o){ var t=bgTargets().find(function(x){return x[0]===o.value;}); if(t) o.textContent=t[1]+((bgWork.designs[o.value]||{}).img?" 🖼️":""); }); sel.value=v; bgLoadForm(); }
$("bgTarget").onchange=bgLoadForm;
["bgOp","bgZoom","bgX","bgY"].forEach(function(id){ $(id).addEventListener("input",bgReadForm); });
$("bgFit").onchange=bgReadForm; $("bgHideFlowers").onchange=bgReadForm;
$("bgFile").onchange=async function(){ var f=this.files&&this.files[0]; if(!f) return; var m=$("bgMsg");
  if(!/^image\//.test(f.type)){ m.className="msg err"; m.textContent="Pick an image file."; return; }
  m.className="msg"; m.textContent="Preparing the picture…";
  try{ var r=await bgShrink(f); bgPending[$("bgTarget").value]=r; bgCurrent(); m.textContent="Picture ready ("+r.w+"×"+r.h+", about "+Math.round(r.data.length*0.75/1024)+" KB). Adjust it, then Save."; bgLoadForm(); }
  catch(e){ m.className="msg err"; m.textContent="Couldn't read that picture."; } };
$("bgReset").onclick=function(){ var c=bgCurrent(); c.zoom=100; c.x=50; c.y=50; bgLoadForm(); };
$("bgRemove").onclick=function(){ var k=$("bgTarget").value; delete bgWork.designs[k]; delete bgPending[k]; bgLoadForm(); $("bgMsg").className="msg"; $("bgMsg").textContent="Removed — press Save to apply."; };
$("bgSave").onclick=bgSave;
$("bgBack").onclick=function(){ if(adminFromAgent) backToMei(); else enterAdmin(); };

/* ---------- feedback (agent sends -> admin reviews in the dashboard) ---------- */
async function submitFeedback(d){
  var tok=await loadChatToken();
  var ok=false;
  if(tok){
    var entry={ id:Date.now()+"-"+Math.random().toString(36).slice(2,7), eid:(curUser&&curUser.eid)||d.eid||"?",
      nick:(curUser&&curUser.nick)||d.nick||"", cat:(d.cat||"general"), text:String(d.text||"").slice(0,2000), ts:Date.now(), done:false };
    ok=await chatPutRetry("feedback.json", function(o){ o.items=o.items||[]; o.items.push(entry); if(o.items.length>800)o.items=o.items.slice(-800); }, "feedback");
  }
  try{ var w=$("meiFrame").contentWindow; if(w) w.postMessage({type:"meinote-feedback-result", ok:!!ok},"*"); }catch(e){}
}
var fbCache=null;
async function loadFeedback(){ var j=await chatRawJson("feedback.json"); fbCache=(j&&j.items)||[]; return fbCache; }
async function openFeedback(){ $("fbPanel").hidden=false; $("fbList").innerHTML='<p style="color:var(--muted)">Loading…</p>'; await loadFeedback(); renderFeedback(); }
function fbCatClass(c){ c=(c||"").toLowerCase(); return c.indexOf("fix")>=0||c.indexOf("problem")>=0||c.indexOf("bug")>=0?"fix":(c.indexOf("feature")>=0?"feature":(c.indexOf("reco")>=0?"reco":"")); }
function renderFeedback(){
  var box=$("fbList"), list=(fbCache||[]).slice().sort(function(a,b){ return (a.done-b.done)||(b.ts-a.ts); });
  if(!list.length){ box.innerHTML='<p style="color:var(--muted)">No feedback yet. Agents can send feedback from the ✎ button in MeiNote.</p>'; return; }
  box.innerHTML=list.map(function(f){
    var who=esc(f.nick?f.nick+" ("+f.eid+")":f.eid), when=new Date(f.ts).toLocaleString();
    return '<div class="fbitem'+(f.done?' done':'')+'">'
      +'<div class="fbh"><span class="fbcat '+fbCatClass(f.cat)+'">'+esc(f.cat||"general")+'</span><span class="fbmeta"><b>'+who+'</b> · '+esc(when)+'</span></div>'
      +'<div class="fbtxt">'+esc(f.text)+'</div>'
      +'<div class="fba"><button type="button" class="btn sec mini" data-fbdone="'+esc(f.id)+'">'+(f.done?"Mark open":"Mark resolved")+'</button>'
      +'<button type="button" class="btn sec mini danger" data-fbdel="'+esc(f.id)+'">Delete</button></div></div>';
  }).join('');
  [].forEach.call(box.querySelectorAll('[data-fbdone]'),function(b){ b.onclick=function(){ toggleFeedback(b.dataset.fbdone); }; });
  [].forEach.call(box.querySelectorAll('[data-fbdel]'),function(b){ b.onclick=function(){ delFeedback(b.dataset.fbdel); }; });
}
async function toggleFeedback(id){
  (fbCache||[]).forEach(function(f){ if(f.id===id) f.done=!f.done; }); renderFeedback();
  await chatPutRetry("feedback.json", function(o){ (o.items||[]).forEach(function(f){ if(f.id===id) f.done=!f.done; }); }, "feedback");
}
async function delFeedback(id){
  fbCache=(fbCache||[]).filter(function(f){ return f.id!==id; }); renderFeedback();
  await chatPutRetry("feedback.json", function(o){ o.items=(o.items||[]).filter(function(f){ return f.id!==id; }); }, "feedback");
}
async function refreshFbCount(){ try{ var j=await chatRawJson("feedback.json"); var n=((j&&j.items)||[]).filter(function(f){return !f.done;}).length; var el=$("apFbCount"); if(el) el.textContent=n?("("+n+")"):""; }catch(e){} }
/* nickname modal */
$("nickClose").onclick=function(){ $("nickModal").hidden=true; };
$("nickSave").onclick=function(){ var ns=$("nickSched").value, changed=curUser&&SCHEDINFO[ns]&&schedOf(curUser)!==ns;
  if($("nickHide").checked&&!$("nickInput").value.trim()){ $("nickInput").focus(); $("nickInput").placeholder="Add a nickname to hide your EID"; return; }
  setNickname($("nickInput").value,changed?ns:null,{hideEid:$("nickHide").checked,pic:nickPicNew}); $("nickModal").hidden=true; };
$("nickInput").addEventListener("keydown",function(e){ if(e.key==="Enter"){ e.preventDefault(); $("nickSave").click(); } });
/* click the dark backdrop (outside the card) to close any popup; Esc closes too */
["chatPanel","chatLogPanel","nickModal","fbPanel"].forEach(function(id){ $(id).addEventListener("mousedown",function(e){ if(e.target===$(id)){ if(id==="chatPanel") closeChat(); else $(id).hidden=true; } }); });
document.addEventListener("keydown",function(e){ if(e.key==="Escape"){ if(!$("chatPanel").hidden) closeChat(); else if(!$("chatLogPanel").hidden) $("chatLogPanel").hidden=true; else if(!$("fbPanel").hidden) $("fbPanel").hidden=true; else if(!$("nickModal").hidden) $("nickModal").hidden=true; } });

/* ---------- resume session ---------- */
(function(){
  tab("login");
  loadVersions();                        // know published designs (from cache instantly, refreshed from server)
  var s=jget(LS_SESS,null);
  if(s&&s.admin){ enterAdmin(); }
  else if(s&&s.eid){ var u=jget(LS_USERS,{})[s.eid.toLowerCase()]; if(u) enterMei(u); else show("screen-auth"); }
  else show("screen-auth");
})();
/* ===== QUIZ START ===== */
/* MeiNote Quiz — questions generated from every MeiNote article/template (offline/quiz-bank.json, built by
   build/make_quiz.py). Shuffled every attempt; lives; a 2nd try per question (half points); speed bonus;
   Easy/Medium/Hard + Survival; optional sharing to the leaderboard (quiz.json); quiz challenges where both
   players get the exact same questions (qc/<id>.json, per-agent list qi/<hash>.json). */
var QZ={bank:null,byId:null,run:null,tick:null,lbTab:"medium"};
var QZLV={
  easy:    {name:"Easy",    icon:"🙂",n:10,sec:55,opts:3,base:10,speed:20,lives:3,pick:function(q){ return q.d<=2; }},
  medium:  {name:"Medium",  icon:"😐",n:15,sec:48,opts:4,base:15,speed:30,lives:3,pick:function(q){ return true; }},
  hard:    {name:"Hard",    icon:"😈",n:20,sec:12,opts:5,base:20,speed:40,lives:3,pick:function(q){ return q.d>=2; }},
  survival:{name:"Survival",icon:"💀",n:0, sec:30,opts:4,base:15,speed:30,lives:5,pick:function(q){ return true; }}
};
function qzEl(id){ return document.getElementById(id); }
function qzLs(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("meinote.quiz."+k)||"null"); localStorage.setItem("meinote.quiz."+k,JSON.stringify(v)); }catch(e){ return null; } }
function qzShuffle(a){ a=a.slice(); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
function qzMe(){ return String((curUser&&curUser.eid)||CHAT.eid||""); }
function qzNick(){ return (curUser&&curUser.nick)||""; }
function qzName(eid,nick){ return nick||(nickMap&&nickMap[String(eid).toLowerCase()])||String(eid); }
function qzOnline(){ return typeof STANDALONE==="undefined"&&!!qzMe()&&!!CFG.chatRaw; }
function qzShare(v){ var k="share:"+qzMe().toLowerCase(); if(v===undefined){ var s=qzLs(k); return s===null?true:!!s; } qzLs(k,!!v); }
function qzClock(ms){ var s=Math.floor(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
function qzWhy(q){
  var h=q.x?'<div class="qzwhy">💡 '+esc(q.x)+'</div>':'';
  var b=(q.k?'<button type="button" class="qzkb" data-kb="1">📖 Open in Knowledge Base</button>':'')+(q.u?'<a class="qzkb" href="'+esc(q.u)+'" target="_blank" rel="noopener">🔗 KB link</a>':'');
  return h+(b?'<div class="qzkbrow">'+b+'</div>':'')+'<div style="color:#94a3b8;font-size:12px;margin-top:4px">From: '+esc(q.s)+'</div>';
}
function qzMeiWin(){ try{ if(typeof STANDALONE!=="undefined") return window; var f=document.getElementById("meiFrame"); return f&&f.contentWindow; }catch(e){ return null; } }
function qzOpenKB(q){
  var w=qzMeiWin(); if(!w||!q||!q.k) return;
  qzEl("qzPanel").hidden=true; QZ.kbOpen=true;                                          // tuck the quiz away; your round stays where it was
  var r=qzEl("qzResume"); if(!r){ r=document.createElement("button"); r.type="button"; r.id="qzResume"; r.textContent="🧠 Back to quiz";
    r.style.cssText="position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:2147483001;border:0;border-radius:999px;padding:12px 22px;font:800 15px Inter,sans-serif;color:#fff;background:linear-gradient(135deg,#6d28d9,#a855f7);box-shadow:0 10px 30px rgba(76,29,149,.45);cursor:pointer";
    r.onclick=function(){ r.hidden=true; QZ.kbOpen=false; qzEl("qzPanel").hidden=false; try{ var x=qzMeiWin(); x&&x.closeArticle&&x.closeArticle(); }catch(e){} }; document.body.appendChild(r); }
  r.hidden=false;
  try{
    if(q.k.a&&w.document.getElementById(q.k.a)&&w.openStandaloneArticle) w.openStandaloneArticle(q.k.a);
    else if(q.k.t){ var sel=w.document.getElementById("template"); if(sel){ sel.value=q.k.t; sel.dispatchEvent(new w.Event("change",{bubbles:true})); } }
    else if(w.document.getElementById("kbSearch")){ var si=w.document.getElementById("kbSearch"); si.value=q.s; si.dispatchEvent(new w.Event("input",{bubbles:true})); si.focus(); }
  }catch(e){}
}
function qzBindKB(root,q){ [].forEach.call(root.querySelectorAll("[data-kb]"),function(b){ b.onclick=function(){ var R=QZ.run; if(R&&R.autoT){ clearTimeout(R.autoT); R.autoT=null; } qzOpenKB(q); }; }); }
function qzHearts(n,max){ var h=""; for(var i=0;i<max;i++) h+=i<n?"❤️":"🖤"; return h; }
(function(){ var st=document.createElement("style"); st.textContent=
  "#qzPanel{position:fixed;inset:0;z-index:2147483000;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}"+
  "#qzPanel[hidden]{display:none}#qzWin{background:#f8fafc;width:min(860px,100%);max-height:calc(100vh - 32px);border-radius:18px;overflow:hidden;display:flex;flex-direction:column;box-shadow:0 30px 80px rgba(2,6,23,.45);font-family:Inter,system-ui,sans-serif;color:#0f172a}"+
  "#qzHead{display:flex;align-items:center;gap:10px;padding:14px 18px;background:linear-gradient(135deg,#312e81,#6d28d9);color:#fff}#qzHead b{font-size:17px;flex:1}#qzHead button{border:0;background:rgba(255,255,255,.18);color:#fff;border-radius:10px;padding:7px 12px;font-weight:700;cursor:pointer}"+
  "#qzBody{padding:18px;overflow:auto}.qzrow{display:grid;grid-template-columns:repeat(3,1fr);gap:12px}@media(max-width:640px){.qzrow{grid-template-columns:1fr}}"+
  ".qzlv{border:2px solid #e2e8f0;background:#fff;border-radius:14px;padding:14px;cursor:pointer;text-align:left;font:inherit}.qzlv.on{border-color:#6d28d9;box-shadow:0 0 0 3px #ddd6fe}.qzlv h4{margin:0 0 6px;font-size:16px}.qzlv p{margin:2px 0;font-size:13px;color:#475569}.qzlv .best{margin-top:8px;font-weight:800;color:#6d28d9}"+
  ".qzchips{display:flex;flex-wrap:wrap;gap:6px;margin:6px 0 14px}.qzchips button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:6px 11px;font:600 12px Inter,sans-serif;cursor:pointer;color:#334155}.qzchips button.on{background:#ede9fe;border-color:#7c3aed;color:#5b21b6}"+
  ".qzbtn{border:0;border-radius:12px;padding:11px 18px;font:800 15px Inter,sans-serif;cursor:pointer;background:linear-gradient(135deg,#6d28d9,#a855f7);color:#fff}.qzbtn.sec{background:#e2e8f0;color:#1e293b}.qzbtn:disabled{opacity:.5;cursor:default}"+
  ".qztop{display:flex;justify-content:space-between;align-items:center;font-weight:700;font-size:14px;color:#475569;margin-bottom:8px;gap:10px;flex-wrap:wrap}.qztop .sc{color:#6d28d9;font-size:16px}"+
  ".qzbar{height:8px;background:#e2e8f0;border-radius:99px;overflow:hidden;margin-bottom:6px}.qzbar i{display:block;height:100%;background:#6d28d9;transition:width .3s}.qztime i{transition:width .25s linear;background:#16a34a}.qztime.warn i{background:#f59e0b}.qztime.crit i{background:#dc2626}"+
  ".qzq{font-size:19px;font-weight:800;line-height:1.35;margin:16px 0 14px}.qzcat{display:inline-block;font-size:11px;font-weight:800;letter-spacing:.04em;text-transform:uppercase;color:#7c3aed;background:#ede9fe;border-radius:6px;padding:3px 7px}"+
  ".qzopts{display:grid;gap:8px}.qzopts button{display:flex;gap:10px;align-items:flex-start;text-align:left;border:2px solid #e2e8f0;background:#fff;border-radius:12px;padding:11px 13px;font:600 14px/1.4 Inter,sans-serif;cursor:pointer;color:#0f172a}"+
  ".qzopts button:hover:not(:disabled){border-color:#a78bfa}.qzopts button .k{flex:none;width:24px;height:24px;border-radius:7px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;font-size:12px;color:#475569}"+
  ".qzopts button.ok{border-color:#16a34a;background:#dcfce7}.qzopts button.bad{border-color:#dc2626;background:#fee2e2}.qzfb{margin-top:12px;font-size:13px;color:#475569;min-height:20px}"+
  ".qzbig{font-size:44px;font-weight:900;color:#6d28d9;margin:6px 0}.qzstat{display:flex;gap:18px;flex-wrap:wrap;color:#334155;font-weight:600;margin-bottom:14px}"+
  ".qzrev{display:grid;gap:8px;margin-top:10px}.qzrev div{background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:10px 12px;font-size:13px}.qzrev b{display:block;margin-bottom:4px}"+
  ".qztbl{width:100%;border-collapse:collapse;font-size:14px;background:#fff;border-radius:12px;overflow:hidden}.qztbl th,.qztbl td{padding:9px 10px;border-bottom:1px solid #e2e8f0;text-align:left}.qztbl th{background:#f1f5f9;font-size:12px;text-transform:uppercase;color:#475569}.qztbl tr.me td{background:#f5f3ff;font-weight:700}"+
  ".qztabs{display:flex;gap:6px;margin-bottom:12px;flex-wrap:wrap}.qztabs button{border:0;border-radius:10px;padding:8px 14px;font:700 13px Inter,sans-serif;cursor:pointer;background:#e2e8f0}.qztabs button.on{background:#6d28d9;color:#fff}"+
  ".qzhud{display:flex;gap:14px;align-items:center;flex-wrap:wrap;font-weight:700;font-size:14px;color:#475569;margin-bottom:8px}.qzhud .sc{color:#6d28d9;font-size:16px;margin-left:auto}.qzhud .lives{letter-spacing:2px}"+
  ".qzspeed{font-weight:800;color:#16a34a}.qzchoice{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}"+
  ".qzcard{background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:14px;margin-top:14px}.qzcard h4{margin:0 0 8px}.qzin{border:1px solid #cbd5e1;border-radius:10px;padding:9px 11px;font:600 14px Inter,sans-serif;min-width:200px}"+
  ".qzsw{display:flex;align-items:center;gap:8px;font-weight:600;font-size:14px;cursor:pointer;margin:12px 0 4px}.qzsw input{width:18px;height:18px;accent-color:#6d28d9}"+
  ".qzch{display:flex;gap:10px;align-items:center;padding:9px 0;border-top:1px solid #f1f5f9;font-size:14px;flex-wrap:wrap}.qzch:first-child{border-top:0}.qzch .t{flex:1;min-width:200px}.qzch .tag{font-size:11px;font-weight:800;border-radius:6px;padding:3px 7px;background:#f1f5f9;color:#475569}.qzch .tag.win{background:#dcfce7;color:#166534}.qzch .tag.lose{background:#fee2e2;color:#991b1b}.qzch .tag.new{background:#fef3c7;color:#92400e}"+
  ".qzlv.surv{border-style:dashed}"+
  ".qzwhy{margin-top:8px;background:#f5f3ff;border-left:4px solid #8b5cf6;border-radius:8px;padding:8px 10px;color:#334155;font-size:13.5px;line-height:1.45}"+
  ".qzkbrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.qzkb{border:1px solid #c4b5fd;background:#fff;color:#5b21b6;border-radius:999px;padding:6px 12px;font:700 12.5px Inter,sans-serif;cursor:pointer;text-decoration:none}.qzkb:hover{background:#ede9fe}"+
  "@keyframes qzpop{0%{transform:scale(.9);opacity:0}100%{transform:scale(1);opacity:1}}.qzpop{animation:qzpop .25s ease-out}";
  document.head.appendChild(st);
  var p=document.createElement("div"); p.id="qzPanel"; p.hidden=true;
  p.innerHTML='<div id="qzWin"><div id="qzHead"><b id="qzTitle">🧠 MeiNote Quiz</b><button type="button" id="qzLbBtn">🏆 Leaderboard</button><button type="button" id="qzX" title="Close">✕</button></div><div id="qzBody"></div></div>';
  document.body.appendChild(p);
  qzEl("qzX").onclick=qzClose; qzEl("qzLbBtn").onclick=function(){ qzLeaderboard(); };
  p.addEventListener("click",function(e){ if(e.target===p) qzClose(); });
})();

(function(){
  var p=document.createElement("div"); p.id="qzPanel"; p.hidden=true;
  p.innerHTML='<div id="qzWin"><div id="qzHead"><b id="qzTitle">🧠 MeiNote Quiz</b><button type="button" id="qzLbBtn">🏆 Leaderboard</button><button type="button" id="qzX" title="Close">✕</button></div><div id="qzBody"></div></div>';
  document.body.appendChild(p);
  qzEl("qzX").onclick=qzClose; qzEl("qzLbBtn").onclick=function(){ qzLeaderboard(); };
  p.addEventListener("click",function(e){ if(e.target===p) qzClose(); });
})();
function qzClose(){ clearInterval(QZ.tick); QZ.run=null; qzEl("qzPanel").hidden=true; }
async function qzLoad(){
  if(QZ.bank) return QZ.bank;
  var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,""), j=null;
  try{ var r=await tfetch(base+"quiz-bank.json?d="+new Date().toISOString().slice(0,10),{cache:"no-store"},12000); if(r.ok) j=await r.json(); }catch(e){}
  if(j&&j.questions&&j.questions.length){ try{ localStorage.setItem("meinote.quiz.bank",JSON.stringify(j)); }catch(e){} }
  else { try{ j=JSON.parse(localStorage.getItem("meinote.quiz.bank")||"null"); }catch(e){} }
  if(!j||!j.questions) return null;
  QZ.bank=j.questions; QZ.byId={}; QZ.bank.forEach(function(q){ QZ.byId[q.id]=q; }); return QZ.bank;
}
async function qzOpen(view){
  qzEl("qzPanel").hidden=false; qzEl("qzBody").innerHTML='<p style="color:#64748b">Loading questions…</p>';
  var b=await qzLoad(); if(!b){ qzEl("qzBody").innerHTML='<p style="color:#dc2626;font-weight:700">Couldn\'t load the quiz questions — check your connection and try again.</p>'; return; }
  if(view&&view.challenge) return qzPlayChallenge(view.challenge);
  qzHome();
}

/* ---------- home ---------- */
function qzHome(){
  clearInterval(QZ.tick); QZ.run=null; qzEl("qzTitle").textContent="🧠 MeiNote Quiz";
  var lv=qzLs("level")||"medium"; if(!QZLV[lv]) lv="medium";
  var cats={}; QZ.bank.forEach(function(q){ cats[q.c]=(cats[q.c]||0)+1; });
  var picked=qzLs("cats")||{}, best=qzLs("best")||{};
  var h='<p style="margin:0 0 12px;color:#475569">'+QZ.bank.length+' questions from MeiNote templates, routing, talking points, scripts, disclosures, Required Items and terms. Every attempt is shuffled.</p>'+
    '<div class="qzrow" style="grid-template-columns:repeat(auto-fit,minmax(170px,1fr))">'+Object.keys(QZLV).map(function(k){ var L=QZLV[k];
      return '<button type="button" class="qzlv'+(k===lv?' on':'')+(k==="survival"?' surv':'')+'" data-lv="'+k+'"><h4>'+L.icon+' '+L.name+'</h4>'+
        (k==="survival"?'<p>Endless questions</p><p>'+L.sec+' s each · 5 lives</p>':'<p>'+L.n+' questions · '+L.sec+' s each</p><p>'+L.opts+' choices · 3 lives</p>')+
        '<div class="best">Best: '+(best[k]||0)+'</div></button>'; }).join("")+'</div>'+
    '<p style="font-size:12px;color:#64748b;margin:8px 0 0">❤️ A wrong answer costs a life. 🔁 Missed it? Use your 2nd try for half points. ⚡ The faster you answer, the bigger your speed bonus.</p>'+
    '<h4 style="margin:16px 0 4px">Topics <span style="font-weight:500;color:#64748b;font-size:13px">(none selected = all)</span></h4><div class="qzchips" id="qzCats">'+
    Object.keys(cats).sort().map(function(c){ return '<button type="button" data-c="'+esc(c)+'" class="'+(picked[c]?'on':'')+'">'+esc(c)+' · '+cats[c]+'</button>'; }).join("")+'</div>'+
    '<button type="button" class="qzbtn" id="qzGo">Start '+QZLV[lv].name+' ▶</button> <span style="font-size:12px;color:#64748b;margin-left:8px">Tip: press 1–5 to answer.</span>'+
    (typeof STANDALONE!=="undefined"?'<p style="font-size:12px;color:#b45309;margin:12px 0 0">Scores from this window stay on this PC. Open the quiz from the MeiNote portal (🧠 Quiz button) to post scores and challenge people.</p>':
     (qzOnline()?'<label class="qzsw"><input type="checkbox" id="qzShare"'+(qzShare()?' checked':'')+'> 🏆 Show my scores on the leaderboard</label><p style="font-size:12px;color:#64748b;margin:0">Turn this off to keep your scores private — your name is removed from the leaderboard right away.</p>'+
      '<div class="qzcard"><h4>⚔️ Challenge someone</h4><p style="font-size:13px;color:#64748b;margin:0 0 8px">You both get the exact same questions and answer choices. Highest score wins.</p>'+
      '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center"><input class="qzin" id="qzOpp" placeholder="EID or nickname"><select class="qzin" id="qzOppLv" style="min-width:0">'+
      ["easy","medium","hard"].map(function(k){ return '<option value="'+k+'"'+(k===(lv==="survival"?"medium":lv)?' selected':'')+'>'+QZLV[k].icon+' '+QZLV[k].name+'</option>'; }).join("")+
      '</select><button type="button" class="qzbtn" id="qzSend">Send challenge</button></div><p class="qzfb" id="qzChMsg" style="margin-top:8px"></p><div id="qzChList"></div></div>':''));
  qzEl("qzBody").innerHTML=h;
  [].forEach.call(document.querySelectorAll("#qzBody [data-lv]"),function(b){ b.onclick=function(){ qzLs("level",b.dataset.lv); qzHome(); }; });
  [].forEach.call(document.querySelectorAll("#qzCats button"),function(b){ b.onclick=function(){ var p=qzLs("cats")||{}; if(p[b.dataset.c]) delete p[b.dataset.c]; else p[b.dataset.c]=1; qzLs("cats",p); b.classList.toggle("on"); }; });
  qzEl("qzGo").onclick=function(){ qzStart(lv); };
  var sh=qzEl("qzShare"); if(sh) sh.onchange=function(){ qzShare(sh.checked); qzSetHidden(!sh.checked); };
  var sd=qzEl("qzSend"); if(sd){ sd.onclick=qzSendChallenge; qzEl("qzOpp").onkeydown=function(e){ if(e.key==="Enter") qzSendChallenge(); }; qzChallengeList(); }
}
function qzPool(lv){
  var L=QZLV[lv], picked=qzLs("cats")||{}, anyCat=!Object.keys(picked).length;
  var pool=QZ.bank.filter(function(q){ return (anyCat||picked[q.c])&&q.o.length>=2; });
  var lvPool=pool.filter(L.pick); if(lvPool.length>=Math.max(L.n,20)) pool=lvPool;
  return pool;
}
function qzMake(q,lv){ return {q:q,opts:qzShuffle([q.a].concat(qzShuffle(q.o).slice(0,QZLV[lv].opts-1)))}; }
function qzPickSet(lv,n){
  var pool=qzPool(lv), recent=qzLs("recent")||[], fresh=pool.filter(function(q){ return recent.indexOf(q.id)<0; });
  if(fresh.length<n){ recent=[]; fresh=pool; }
  var set=qzShuffle(fresh).slice(0,n);
  qzLs("recent",recent.concat(set.map(function(q){ return q.id; })).slice(-Math.min(400,Math.floor(QZ.bank.length*.7))));
  return set.map(function(q){ return qzMake(q,lv); });
}
function qzStart(lv,challenge){
  var L=QZLV[lv], qs;
  if(challenge) qs=challenge.qs.map(function(x){ var q=QZ.byId[x.id]; return q?{q:q,opts:x.opts}:null; }).filter(Boolean);
  else qs=lv==="survival"?[]:qzPickSet(lv,L.n);
  QZ.run={lv:lv,qs:qs,i:0,score:0,right:0,wrong:0,lives:L.lives,streak:0,bestStreak:0,missed:[],t0:Date.now(),
    id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),challenge:challenge||null,used:{}};
  qzEl("qzTitle").textContent=(challenge?"⚔️ Challenge · ":"🧠 Quiz · ")+L.icon+" "+L.name;
  qzShow();
}
function qzSurvivalNext(R){            // endless: easy first, harder as you go, never repeating in a run
  var stage=R.i<8?1:R.i<20?2:3, pool=qzPool("survival").filter(function(q){ return !R.used[q.id]; });
  var pref=pool.filter(function(q){ return stage===1?q.d<=1:stage===2?q.d<=2:q.d>=2; });
  var src=pref.length?pref:pool; if(!src.length){ R.used={}; src=qzPool("survival"); }
  var q=src[Math.floor(Math.random()*src.length)]; R.used[q.id]=1; return qzMake(q,"survival");
}

/* ---------- play ---------- */
function qzShow(){
  var R=QZ.run, L=QZLV[R.lv];
  if(R.lv==="survival"&&!R.qs[R.i]) R.qs.push(qzSurvivalNext(R));
  var it=R.qs[R.i]; R.phase="ask"; R.try2=false; R.qStart=Date.now(); R.firstWrong=-1;
  var total=R.lv==="survival"?"":' of '+R.qs.length;
  qzEl("qzBody").innerHTML='<div class="qzhud"><span>Q '+(R.i+1)+total+'</span><span class="lives" title="Lives">'+qzHearts(R.lives,L.lives)+'</span><span>🔥 '+R.streak+'</span><span class="sc">'+R.score+' pts</span></div>'+
    (R.lv==="survival"?'':'<div class="qzbar"><i style="width:'+(R.i/R.qs.length*100)+'%"></i></div>')+'<div class="qzbar qztime" id="qzTime"><i style="width:100%"></i></div>'+
    '<div class="qzpop"><span class="qzcat">'+esc(it.q.c)+'</span><div class="qzq">'+esc(it.q.q)+'</div><div class="qzopts">'+
    it.opts.map(function(o,k){ return '<button type="button" data-k="'+k+'"><span class="k">'+(k+1)+'</span><span>'+esc(o)+'</span></button>'; }).join("")+
    '</div><div class="qzfb" id="qzFb">⏱ <b id="qzSec">'+L.sec+'</b> s · <span class="qzspeed">⚡ speed bonus +<b id="qzSpd">'+L.speed+'</b></span></div></div>';
  [].forEach.call(document.querySelectorAll("#qzBody .qzopts button"),function(b){ b.onclick=function(){ qzAnswer(+b.dataset.k); }; });
  clearInterval(QZ.tick);
  QZ.tick=setInterval(function(){
    if(!QZ.run||QZ.run!==R||R.phase==="done") return;
    var left=qzLeft(R), bar=qzEl("qzTime"), s=qzEl("qzSec"), sp=qzEl("qzSpd");
    if(bar){ bar.firstChild.style.width=(left/L.sec*100)+"%"; bar.className="qzbar qztime"+(left<=3?" crit":left<=L.sec*.4?" warn":""); }
    if(s) s.textContent=Math.ceil(left); if(sp) sp.textContent=qzSpeed(R,left);
    if(left<=0) qzTimeout();
  },200);
}
function qzLeft(R){ return Math.max(0,QZLV[R.lv].sec-(Date.now()-R.qStart)/1000); }
function qzSpeed(R,left){ var L=QZLV[R.lv], f=left/L.sec; return Math.round(L.speed*f*f); }   // grows faster the quicker you answer
function qzAnswer(k){
  var R=QZ.run; if(!R||(R.phase!=="ask"&&R.phase!=="try2")) return;
  var L=QZLV[R.lv], it=R.qs[R.i], correct=it.opts.indexOf(it.q.a), left=qzLeft(R), btns=document.querySelectorAll("#qzBody .qzopts button"), fb=qzEl("qzFb");
  if(R.phase==="try2"&&k===R.firstWrong) return;
  if(k===correct){
    R.phase="done"; clearInterval(QZ.tick); R.right++;
    var spd=qzSpeed(R,left), pts;
    if(R.try2){ pts=Math.round((L.base+spd)/2); R.streak=0; }
    else { R.streak++; R.bestStreak=Math.max(R.bestStreak,R.streak); pts=L.base+spd+(R.streak>=3?5:0); }
    R.score+=pts;
    [].forEach.call(btns,function(b,i){ b.disabled=true; if(i===correct) b.classList.add("ok"); });
    fb.innerHTML='<b style="color:#16a34a">✔ Correct! +'+pts+'</b> <span class="qzspeed">(⚡ +'+(R.try2?Math.round(spd/2):spd)+' speed)</span>'+(R.try2?' · 2nd try = half points':'')+(!R.try2&&R.streak>=3?' · 🔥 streak +5':'')+
      qzWhy(it.q)+'<div style="margin-top:10px"><button type="button" class="qzbtn" id="qzNext">Next ▶</button> <span style="color:#94a3b8;font-size:12px;margin-left:6px">continues on its own in a few seconds</span></div>';
    qzBindKB(fb,it.q); qzEl("qzNext").onclick=function(){ clearTimeout(R.autoT); qzNext(); };
    R.autoT=setTimeout(function(){ if(QZ.run===R&&!QZ.kbOpen) qzNext(); },it.q.x?4500:1800);
    return;
  }
  if(!R.try2){     // first miss: they choose — use the 2nd try (half points) or reveal the answer (lose a life)
    R.phase="choose"; R.firstWrong=k; btns[k].classList.add("bad"); btns[k].disabled=true;
    fb.innerHTML='<b style="color:#dc2626">✘ Not that one.</b> ⏱ <b id="qzSec">'+Math.ceil(left)+'</b> s left<div class="qzchoice"><button type="button" class="qzbtn" id="qzTry2">🔁 Use 2nd try (half points)</button><button type="button" class="qzbtn sec" id="qzReveal">Show answer (−1 ❤️)</button></div>';
    qzEl("qzTry2").onclick=function(){ R.phase="try2"; R.try2=true; fb.innerHTML='🔁 <b>2nd try</b> — pick again. ⏱ <b id="qzSec">'+Math.ceil(qzLeft(R))+'</b> s · <span class="qzspeed">⚡ +<b id="qzSpd">'+Math.round(qzSpeed(R,qzLeft(R))/2)+'</b></span>'; };
    qzEl("qzReveal").onclick=function(){ qzMiss("✘ Answer revealed."); };
    return;
  }
  btns[k].classList.add("bad"); qzMiss("✘ Missed again.");
}
function qzTimeout(){ qzMiss("⏰ Time's up!"); }
function qzMiss(title){
  var R=QZ.run; if(!R||R.phase==="done") return; R.phase="done"; clearInterval(QZ.tick);
  var it=R.qs[R.i], correct=it.opts.indexOf(it.q.a);
  [].forEach.call(document.querySelectorAll("#qzBody .qzopts button"),function(b,i){ b.disabled=true; if(i===correct) b.classList.add("ok"); });
  R.streak=0; R.wrong++; R.lives--; R.missed.push(it.q);
  var hud=document.querySelector("#qzBody .qzhud .lives"); if(hud) hud.textContent=qzHearts(R.lives,QZLV[R.lv].lives);
  var out=R.lives<=0;
  qzEl("qzFb").innerHTML='<b style="color:#dc2626">'+title+'</b> −1 ❤️ · Answer: <b>'+esc(it.q.a)+'</b>'+qzWhy(it.q)+
    '<div style="margin-top:10px"><button type="button" class="qzbtn" id="qzNext">'+(out?"See results ▶":"Next ▶")+'</button>'+(out?' <b style="color:#dc2626;margin-left:8px">💔 Out of lives!</b>':' <span style="color:#64748b;margin-left:8px">'+R.lives+' '+(R.lives===1?'life':'lives')+' left</span>')+'</div>';
  qzEl("qzNext").onclick=qzNext; qzEl("qzNext").focus(); qzBindKB(qzEl("qzFb"),it.q);
}
function qzNext(){ var R=QZ.run; if(!R) return; if(R.lives<=0) return qzFinish(); R.i++; if(R.lv!=="survival"&&R.i>=R.qs.length) return qzFinish(); qzShow(); }
function qzFinish(){
  var R=QZ.run; clearInterval(QZ.tick); var L=QZLV[R.lv], best=qzLs("best")||{}, isBest=R.score>(best[R.lv]||0), answered=R.right+R.wrong;
  var acc=answered?Math.round(R.right/answered*100):0, ms=Date.now()-R.t0, out=R.lives<=0;
  if(isBest){ best[R.lv]=R.score; qzLs("best",best); }
  var hist=qzLs("history")||[]; hist.push({lv:R.lv,s:R.score,a:acc,t:Date.now()}); qzLs("history",hist.slice(-50));
  R.phase="over"; qzRecord(R,acc,ms);
  if(R.challenge) qzChallengeDone(R,acc,ms);
  qzEl("qzBody").innerHTML='<div class="qzpop" style="text-align:center"><div style="font-size:15px;font-weight:700;color:#475569">'+(R.challenge?"⚔️ Challenge · ":"")+L.icon+' '+L.name+(out?(R.lv==="survival"?' — you survived '+R.right+' questions':' — 💔 out of lives'):' quiz complete')+'</div><div class="qzbig">'+R.score+' pts</div>'+
    (isBest?'<div style="font-weight:900;color:#d97706;font-size:16px">🏆 New high score!</div>':'<div style="color:#64748b">Your best: '+(best[R.lv]||0)+'</div>')+
    '<div class="qzstat" style="justify-content:center;margin-top:10px"><span>✔ '+R.right+' / '+answered+' correct ('+acc+'%)</span><span>❤️ '+Math.max(0,R.lives)+' left</span><span>🔥 Best streak '+R.bestStreak+'</span><span>⏱ '+qzClock(ms)+'</span></div>'+
    (R.challenge?'<div id="qzVs" style="margin:6px 0 12px;font-weight:700;color:#334155">Saving your result…</div>':'')+
    (qzOnline()&&!qzShare()?'<p style="font-size:12px;color:#64748b">Your scores are private (not on the leaderboard).</p>':'')+
    '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap">'+(R.challenge?'':'<button type="button" class="qzbtn" id="qzAgain">Play again ↻</button>')+'<button type="button" class="qzbtn sec" id="qzLvl">Quiz home</button><button type="button" class="qzbtn sec" id="qzLb2">🏆 Leaderboard</button></div></div>'+
    (R.missed.length?'<h4 style="margin:18px 0 0">Review what you missed</h4><div class="qzrev">'+R.missed.map(function(q,i){ return '<div data-rv="'+i+'"><b>'+esc(q.q)+'</b>✔ '+esc(q.a)+qzWhy(q)+'</div>'; }).join("")+'</div>':'<p style="text-align:center;font-weight:800;color:#16a34a">Perfect round! 🎉</p>');
  var ag=qzEl("qzAgain"); if(ag) ag.onclick=function(){ qzStart(R.lv); };
  qzEl("qzLvl").onclick=qzHome; qzEl("qzLb2").onclick=function(){ qzLeaderboard(R.lv); };
  [].forEach.call(document.querySelectorAll("#qzBody [data-rv]"),function(d){ qzBindKB(d,R.missed[+d.dataset.rv]); });
  try{ beepTwice(); }catch(e){}
}

/* ---------- leaderboard (opt-in sharing) ---------- */
async function qzRecord(R,acc,ms){
  if(!qzOnline()||!qzShare()) return;
  try{ if(!(await loadChatToken())) return;
    var me=qzMe(), k=me.toLowerCase(), nick=qzNick();
    await chatPutRetry("quiz.json",function(o){ o.seen=o.seen||{}; if(o.seen[R.id]) return false; o.seen[R.id]=1;
      var ks=Object.keys(o.seen); if(ks.length>5000) ks.slice(0,ks.length-5000).forEach(function(x){ delete o.seen[x]; });
      o.lv=o.lv||{}; var t=o.lv[R.lv]=o.lv[R.lv]||{}, p=t[k]=t[k]||{eid:me,best:0,games:0,bestAcc:0,total:0};
      p.nick=nick||p.nick||""; p.hideEid=!!(curUser&&curUser.hideEid); p.hidden=false; p.games++; p.total+=R.score; if(R.score>p.best){ p.best=R.score; p.bestAt=Date.now(); }
      if(acc>p.bestAcc) p.bestAcc=acc; if(R.right>(p.mostRight||0)) p.mostRight=R.right; p.last=Date.now(); },"quiz score");
  }catch(e){}
}
async function qzSetHidden(hide){          // sharing switched off/on: hide or show every board entry right away
  if(!qzOnline()) return;
  try{ if(!(await loadChatToken())) return; var k=qzMe().toLowerCase(), changed=false;
    await chatPutRetry("quiz.json",function(o){ changed=false; Object.keys((o&&o.lv)||{}).forEach(function(lv){ var p=o.lv[lv][k]; if(p&&!!p.hidden!==hide){ p.hidden=hide; changed=true; } }); if(!changed) return false; },hide?"quiz: hide my scores":"quiz: show my scores");
  }catch(e){}
}
async function qzSetProfile(u){            // nickname / hide-EID changed: update the leaderboard entries too
  if(!qzOnline()) return;
  try{ if(!(await loadChatToken())) return; var k=String(u.eid).toLowerCase();
    await chatPutRetry("quiz.json",function(o){ var ch=false; Object.keys((o&&o.lv)||{}).forEach(function(lv){ var p=o.lv[lv][k]; if(p&&(p.nick!==(u.nick||"")||!!p.hideEid!==!!u.hideEid)){ p.nick=u.nick||""; p.hideEid=!!u.hideEid; ch=true; } }); if(!ch) return false; },"quiz: profile");
  }catch(e){}
}
async function qzLeaderboard(lv){
  clearInterval(QZ.tick); QZ.run=null; qzEl("qzPanel").hidden=false; qzEl("qzTitle").textContent="🏆 Quiz Leaderboard";
  lv=lv||QZ.lbTab; if(!QZLV[lv]) lv="medium"; QZ.lbTab=lv;
  qzEl("qzBody").innerHTML='<div class="qztabs">'+Object.keys(QZLV).map(function(k){ return '<button type="button" data-k="'+k+'" class="'+(k===lv?'on':'')+'">'+QZLV[k].icon+' '+QZLV[k].name+'</button>'; }).join("")+'</div><div id="qzLbBox"><p style="color:#64748b">Loading…</p></div><div style="margin-top:14px"><button type="button" class="qzbtn sec" id="qzBack">← Back to quiz</button></div>';
  [].forEach.call(document.querySelectorAll("#qzBody .qztabs button"),function(b){ b.onclick=function(){ qzLeaderboard(b.dataset.k); }; });
  qzEl("qzBack").onclick=function(){ if(QZ.bank) qzHome(); else qzOpen(); };
  var data=null; try{ data=await chatLiveJson("quiz.json"); }catch(e){}
  var t=((data&&data.lv)||{})[lv]||{}, me=qzMe().toLowerCase(), medal=["🥇","🥈","🥉"], surv=lv==="survival";
  var rows=Object.keys(t).filter(function(k){ return !t[k].hidden; }).map(function(k){ var p=t[k]; return {k:k,eid:p.eid||k,nick:p.nick||(nickMap&&nickMap[k])||"",hide:!!p.hideEid||!!(dirHide&&dirHide[k]),best:p.best||0,games:p.games||0,acc:p.bestAcc||0,most:p.mostRight||0,avg:p.games?Math.round((p.total||0)/p.games):0}; })
    .sort(function(a,b){ return b.best-a.best||b.acc-a.acc||a.games-b.games; });
  var box=qzEl("qzLbBox"); if(!box) return;
  rows.slice(0,20).forEach(function(r){ try{ ensureProfile(r.eid); }catch(e){} });     // fetch pictures for the top rows
  box.innerHTML=(rows.length?'<table class="qztbl"><thead><tr><th>#</th><th>Agent</th><th>High score</th><th>'+(surv?'Most survived':'Best accuracy')+'</th><th>Average</th><th>Played</th></tr></thead><tbody>'+
    rows.slice(0,50).map(function(r,i){ return '<tr class="'+(r.k===me?'me':'')+'"><td>'+(medal[i]||(i+1))+'</td><td><span style="display:inline-flex;align-items:center;gap:8px">'+avatarHtml(r.eid,26)+'<span>'+esc(r.nick||r.eid)+(r.nick&&!r.hide?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</span></span></td><td><b>'+r.best+'</b></td><td>'+(surv?r.most+' Q':r.acc+'%')+'</td><td>'+r.avg+'</td><td>'+r.games+'</td></tr>'; }).join("")+'</tbody></table>'
    :'<p style="color:#64748b">No '+QZLV[lv].name+' scores yet — be the first!</p>')+'<span id="qzLbPics"></span>'+
    (qzOnline()&&!qzShare()?'<p style="font-size:12px;color:#64748b">You\'re not shown here because your scores are private. Turn on “Show my scores on the leaderboard” on the quiz home screen.</p>':'');
}

/* ---------- challenges: both players get the exact same questions & choices ---------- */
async function qzIdxPath(eid){ return "qi/"+(await chatHash("quizidx:"+String(eid).toLowerCase()))+".json"; }
async function qzIndex(eid,id,patch){
  try{ await chatPutRetry(await qzIdxPath(eid),function(o){ o.list=o.list||{}; o.list[id]=Object.assign(o.list[id]||{},patch,{ts:Date.now()});
    var ks=Object.keys(o.list).sort(function(a,b){ return (o.list[b].ts||0)-(o.list[a].ts||0); }); ks.slice(40).forEach(function(x){ delete o.list[x]; }); },"quiz challenge"); }catch(e){}
}
async function qzResolve(raw){
  var v=String(raw||"").trim(); if(!v) return null; var low=v.toLowerCase();
  var find=function(){ return Object.keys(nickMap||{}).filter(function(k){ return String(nickMap[k]).toLowerCase()===low; }); };
  var byNick=find();
  if(!byNick.length&&!/^\d+$/.test(v)&&!QZ.dirLoaded){ QZ.dirLoaded=true; try{ await loadDirectory(); }catch(e){} byNick=find(); }   // nickname typed: load the agent list once
  if(byNick.length===1) return byNick[0];
  if(byNick.length>1) return {many:byNick};
  var acc=null; try{ acc=await cloudAccount(v); }catch(e){}
  if(acc) return String(acc.eid||v);
  try{ var al=await loadAccess(); if(al&&al.users&&al.users[low]) return v; }catch(e){}
  return null;
}
async function qzSendChallenge(){
  var msg=qzEl("qzChMsg"), btn=qzEl("qzSend"), raw=qzEl("qzOpp").value, lv=qzEl("qzOppLv").value;
  msg.className="qzfb"; msg.textContent="Checking…"; btn.disabled=true;
  try{
    if(!(await loadChatToken())){ msg.innerHTML='<span style="color:#dc2626">Messaging isn\'t set up on this PC yet, so challenges can\'t be sent.</span>'; btn.disabled=false; return; }
    var opp=await qzResolve(raw);
    if(opp&&opp.many){ msg.innerHTML='<span style="color:#dc2626">More than one agent uses the nickname “'+esc(raw)+'” ('+opp.many.map(esc).join(", ")+'). Type their EID instead.</span>'; btn.disabled=false; return; }
    if(!opp){ msg.innerHTML='<span style="color:#dc2626">No MeiNote account found for “'+esc(raw)+'”. Check the EID or nickname.</span>'; btn.disabled=false; return; }
    if(opp.toLowerCase()===qzMe().toLowerCase()){ msg.innerHTML='<span style="color:#dc2626">You can\'t challenge yourself 🙂</span>'; btn.disabled=false; return; }
    var set=qzPickSet(lv,QZLV[lv].n), id=Date.now().toString(36)+Math.random().toString(36).slice(2,8), me=qzMe();
    var c={id:id,from:me,fromNick:qzNick(),to:opp,toNick:(nickMap&&nickMap[opp.toLowerCase()])||"",lv:lv,created:Date.now(),qs:set.map(function(x){ return {id:x.q.id,opts:x.opts}; }),res:{}};
    var ok=await chatPutRetry("qc/"+id+".json",function(o){ if(o&&o.id) return false; Object.assign(o,c); },"quiz challenge");
    if(!ok){ msg.innerHTML='<span style="color:#dc2626">Couldn\'t send the challenge — check your connection.</span>'; btn.disabled=false; return; }
    chatLiveSet&&chatLiveSet("qc/"+id+".json",c);
    await Promise.all([qzIndex(me,id,{from:me,to:opp,lv:lv,nick:c.toNick,status:"sent"}),qzIndex(opp,id,{from:me,to:opp,lv:lv,nick:c.fromNick,status:"invited",by:me})]);
    msg.innerHTML='<span style="color:#16a34a">Challenge sent to '+esc(qzName(opp,c.toNick))+'! Now it\'s your turn — same questions for both of you.</span>';
    setTimeout(function(){ qzStart(lv,c); },900);
  }catch(e){ msg.innerHTML='<span style="color:#dc2626">Couldn\'t send the challenge.</span>'; btn.disabled=false; }
}
async function qzPlayChallenge(id){
  qzEl("qzPanel").hidden=false; if(!QZ.bank){ var b=await qzLoad(); if(!b) return; }
  qzEl("qzBody").innerHTML='<p style="color:#64748b">Loading challenge…</p>';
  var c=await chatLiveJson("qc/"+id+".json"); if(!c||!c.qs){ qzEl("qzBody").innerHTML='<p style="color:#dc2626">That challenge couldn\'t be found.</p>'; return; }
  var me=qzMe().toLowerCase();
  if(c.res&&c.res[me]) return qzChallengeView(c);
  qzStart(c.lv,c);
}
async function qzChallengeDone(R,acc,ms){
  var c=R.challenge, me=qzMe(), k=me.toLowerCase(), saved=null;
  try{ await chatPutRetry("qc/"+c.id+".json",function(o){ if(!o||!o.id) return false; o.res=o.res||{}; if(o.res[k]){ saved=o; return false; }
      o.res[k]={eid:me,nick:qzNick(),score:R.score,right:R.right,answered:R.right+R.wrong,lives:Math.max(0,R.lives),ms:ms,at:Date.now()}; saved=o; },"quiz challenge result"); }catch(e){}
  if(!saved){ var v=qzEl("qzVs"); if(v) v.textContent="Couldn't save your result — check your connection."; return; }
  chatLiveSet&&chatLiveSet("qc/"+c.id+".json",saved);
  var other=String(c.from).toLowerCase()===k?c.to:c.from, done=!!(saved.res&&saved.res[String(other).toLowerCase()]);
  var st=done?"done":"played";
  await Promise.all([qzIndex(me,c.id,{status:st}),qzIndex(other,c.id,{status:done?"done":(String(c.from).toLowerCase()===k?"invited":"waiting"),ev:done?"result":"",by:me})]);
  var v2=qzEl("qzVs"); if(v2) v2.innerHTML=qzVsLine(saved);
}
function qzVsLine(c){
  var me=qzMe().toLowerCase(), oth=String(c.from).toLowerCase()===me?c.to:c.from, ok=String(oth).toLowerCase();
  var a=c.res&&c.res[me], b=c.res&&c.res[ok], on=qzName(oth,String(c.from).toLowerCase()===me?c.toNick:c.fromNick);
  if(!b) return "⏳ Waiting for "+esc(on)+" to play the same questions.";
  if(!a) return esc(on)+" scored "+b.score+". Your turn!";
  var verdict=a.score>b.score?"🏆 You won!":a.score<b.score?"😅 "+esc(on)+" won.":"🤝 It's a tie!";
  return verdict+" You "+a.score+" ("+a.right+" ✔) vs "+esc(on)+" "+b.score+" ("+b.right+" ✔)";
}
function qzChallengeView(c){
  qzEl("qzTitle").textContent="⚔️ Quiz challenge"; var L=QZLV[c.lv];
  qzEl("qzBody").innerHTML='<div style="text-align:center"><div style="font-weight:700;color:#475569">'+L.icon+' '+L.name+' · '+c.qs.length+' questions</div><div style="font-size:20px;font-weight:900;margin:12px 0">'+qzVsLine(c)+'</div><button type="button" class="qzbtn sec" id="qzLvl">Quiz home</button></div>';
  qzEl("qzLvl").onclick=qzHome;
}
async function qzChallengeList(){
  var box=qzEl("qzChList"); if(!box) return;
  var idx=null; try{ idx=await chatLiveJson(await qzIdxPath(qzMe())); }catch(e){}
  var list=(idx&&idx.list)||{}, ids=Object.keys(list).sort(function(a,b){ return (list[b].ts||0)-(list[a].ts||0); }).slice(0,8);
  if(!qzEl("qzChList")) return;
  if(!ids.length){ box.innerHTML=''; return; }
  var me=qzMe().toLowerCase();
  box.innerHTML='<h4 style="margin:12px 0 4px;font-size:14px">Your challenges</h4>'+ids.map(function(id){ var m=list[id], mine=String(m.from).toLowerCase()===me, who=qzName(mine?m.to:m.from,m.nick), L=QZLV[m.lv]||QZLV.medium;
    var tag=m.status==="invited"?'<span class="tag new">Your turn</span>':m.status==="done"?'<span class="tag">Finished</span>':'<span class="tag">Waiting for '+esc(who)+'</span>';
    var act=m.status==="invited"?'<button type="button" class="qzbtn" data-play="'+esc(id)+'" style="padding:7px 12px;font-size:13px">▶ Play</button>':'<button type="button" class="qzbtn sec" data-play="'+esc(id)+'" style="padding:7px 12px;font-size:13px">View</button>';
    return '<div class="qzch"><span class="t">'+(mine?'You → ':'From ')+'<b>'+esc(who)+'</b> · '+L.icon+' '+L.name+'</span>'+tag+act+'</div>'; }).join("");
  [].forEach.call(box.querySelectorAll("[data-play]"),function(b){ b.onclick=function(){ qzPlayChallenge(b.dataset.play); }; });
}
/* alerts for new challenges / results (also when the challenge arrived while logged out) */
function qzToast(title,text,id,sticky){
  var host=document.getElementById("toasts")||document.body, t=document.createElement("div"); t.className="toast"; t.style.cursor="pointer"; t.style.borderLeftColor="#6d28d9"; t.style.position="relative";
  var b=document.createElement("b"); b.textContent=title; b.style.color="#6d28d9"; t.appendChild(b); t.appendChild(document.createTextNode(" "+text));
  var go=document.createElement("button"); go.type="button"; go.className="qzbtn"; go.style.cssText="display:block;margin-top:8px;padding:6px 12px;font-size:13px"; go.textContent="▶ Open"; t.appendChild(go);
  var x=document.createElement("button"); x.type="button"; x.textContent="×"; x.style.cssText="position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;cursor:pointer;color:#64748b";
  x.onclick=function(ev){ ev.stopPropagation(); t.remove(); }; t.appendChild(x);
  t.onclick=function(){ t.remove(); qzPlayChallenge(id); };
  host.appendChild(t); if(!sticky) setTimeout(function(){ if(t.parentNode) t.remove(); },45000);
}
var qzWatching=false;
async function qzWatch(){
  if(qzWatching||!qzOnline()) return; qzWatching=true;
  try{ var idx=await chatLiveJson(await qzIdxPath(qzMe())), list=(idx&&idx.list)||{}, seen=qzLs("seen:"+qzMe().toLowerCase())||{}, now=Date.now(), changed=false, me=qzMe().toLowerCase();
    Object.keys(list).forEach(function(id){ var m=list[id], ts=m.ts||0, key=m.status||""; if(now-ts>3*86400000||seen[id]===key) return; seen[id]=key; changed=true;   // one alert per change of status
      if(m.by&&String(m.by).toLowerCase()===me) return;
      if(QZ.run&&QZ.run.challenge&&QZ.run.challenge.id===id) return;
      var who=qzName(String(m.from).toLowerCase()===me?m.to:m.from,m.nick), L=QZLV[m.lv]||QZLV.medium;
      if(m.status==="invited") qzToast("⚔️ Quiz challenge",who+" challenged you to "+(L.name==="Easy"?"an ":"a ")+L.name+" quiz — same questions for both of you!",id,true);
      else if(m.status==="done") qzToast("⚔️ Challenge finished",who+" played your quiz challenge. See who won!",id,false); });
    if(changed) qzLs("seen:"+me,seen);
  }catch(e){} finally{ qzWatching=false; }
}
if(typeof STANDALONE==="undefined"){ setInterval(qzWatch,60000); setTimeout(qzWatch,6000); }

document.addEventListener("keydown",function(e){
  if(qzEl("qzPanel").hidden) return;
  var t=e.target&&e.target.tagName; if(t==="INPUT"||t==="SELECT"||t==="TEXTAREA") return;
  if(e.key==="Escape"){ qzClose(); return; }
  var R=QZ.run; if(!R) return;
  if((R.phase==="ask"||R.phase==="try2")&&/^[1-5]$/.test(e.key)){ var k=+e.key-1; if(k<R.qs[R.i].opts.length){ e.preventDefault(); qzAnswer(k); } }
  else if(R.phase==="choose"&&(e.key==="2"||e.key==="t"||e.key==="T")){ var b=qzEl("qzTry2"); if(b){ e.preventDefault(); b.click(); } }
  else if(R.phase==="done"&&(e.key==="Enter"||e.key===" ")&&qzEl("qzNext")){ e.preventDefault(); clearTimeout(R.autoT); qzNext(); }
});
/* ===== QUIZ END ===== */

/* ===== MEIBOOK START =====
   meiBook — the MeiNote community. Lives in the chat repo:
     mb/feed.json        { u, posts:[{id,a,t,ts,img:[path],up:{eid:ts},rx:{eid:emoji},re:[{id,a,t,ts}]}] }
     mb/img/<id>_<n>.jpg pictures (uploaded once, never edited)
     accounts/<hash>.json gains  bio, cover, priv   (profile intro, cover colour, private profile)
   One write per action (up, react, reply, post, delete). Reads use ETag requests, which don't count against GitHub's limit.
   The panel docks on the right and never blocks MeiNote; minimize turns it into a small pill. */
var MB={tab:"top", feed:null, prof:{}, profT:{}, viewEid:null, edit:false, editCover:null, imgs:[], cache:{}, open:false, min:false,
        picker:null, openRe:{}, draft:"", rdraft:{}, quiz:null, quizT:0, timer:null, lastBg:0, busy:false, limit:40, sig:"",
        people:null, peopleT:0, fr:null, frT:0, soc:{}, socT:{}, ptype:null, filter:"all", q:"", cdraft:{}, cd:null};
var MB_FR="mb/friends.json", MB_PEOPLE="mb/people.json", MB_TOTS_GAP=15*60000, MB_MAXCMT=300;
var MB_TYPES={kb:{icon:"📚",label:"KB Help",c:"#1d4ed8",bg:"#dbeafe",hint:"Ask for or share help with a KB article or process.",ph:"Which article or process do you need help with?"},
  tots:{icon:"💭",label:"Random Tots",c:"#be185d",bg:"#fce7f3",hint:"Anything on your mind. You can post Random Tots once every 15 minutes.",ph:"What's on your mind?"},
  q:{icon:"❓",label:"Serious Question",c:"#b45309",bg:"#fef3c7",hint:"A work question that needs a real answer.",ph:"What's your question?"},
  sug:{icon:"💡",label:"Suggestion",c:"#047857",bg:"#d1fae5",hint:"An idea to make MeiNote or the team better.",ph:"What's your idea?"}};
var MB_PATH="mb/feed.json", MB_RX=["👍","❤️","😂","😮","😢","🔥"], MB_MAXTXT=1500, MB_MAXRE=500, MB_MAXIMG=4, MB_MAXBIO=300;
var MB_COVERS={violet:"linear-gradient(135deg,#6d28d9,#c084fc)", ocean:"linear-gradient(135deg,#0284c7,#818cf8)", sunset:"linear-gradient(135deg,#f97316,#ec4899)",
  forest:"linear-gradient(135deg,#047857,#a3e635)", night:"linear-gradient(135deg,#0f172a,#4338ca 70%,#a78bfa)", blush:"linear-gradient(135deg,#f9a8d4,#fde68a)",
  mint:"linear-gradient(135deg,#5eead4,#a5b4fc)", ember:"linear-gradient(135deg,#7f1d1d,#f59e0b)"};
function mbAdmin(){ var me=mbMe(); return !!me&&(isSuper(me)||myRole==="super"||myRole==="mini"); }
function mbMe(){ return curUser?String(curUser.eid).toLowerCase():""; }
function mbSeen(){ return +(lsraw("meinote.portal.mbseen."+mbMe())||0); }
function mbAgo(ts){ var s=Math.max(1,Math.round((Date.now()-ts)/1000)); if(s<45) return "just now"; var m=Math.round(s/60); if(m<60) return m+"m";
  var h=Math.round(m/60); if(h<24) return h+"h"; var d=Math.round(h/24); if(d<7) return d+"d"; var dt=new Date(ts);
  return dt.toLocaleDateString(undefined,{month:"short",day:"numeric",year:(dt.getFullYear()!==new Date().getFullYear()?"numeric":undefined)}); }
function mbText(s){ return esc(s).replace(/(https?:\/\/[^\s<]+)/g,'<a href="$1" target="_blank" rel="noopener">$1</a>').replace(/\n/g,"<br>"); }
function mbFind(o,id){ return ((o&&o.posts)||[]).filter(function(p){ return p.id===id; })[0]||null; }
function mbId(){ return Date.now().toString(36)+Math.random().toString(36).slice(2,6); }
function mbNick(eid){ var k=String(eid||"").toLowerCase(); if(!k) return ""; if(k===mbMe()&&curUser) return curUser.nick||curUser.eid;
  var n=nickMap[k]||(MB.people&&MB.people[k]&&MB.people[k].n)||""; if(!n&&!profT[k]) ensureProfile(eid); return n||String(eid); }
function mbName(eid){ return esc(mbNick(eid)); }
function mbShort(){ var n=(curUser&&curUser.nick)||""; return n?n.split(/\s+/)[0]:"there"; }

function mbCss(){
  if(document.getElementById("mbCss")) return;
  var s=document.createElement("style"); s.id="mbCss"; s.textContent=[
  "#mbPanel{position:fixed;top:var(--mbTop,46px);right:0;bottom:0;width:min(480px,100vw);z-index:2147482000;display:flex;flex-direction:column;background:#eef0f6;box-shadow:-18px 0 44px rgba(15,23,42,.28);border-left:1px solid #dde1ec;font:14px/1.5 Inter,'Segoe UI',system-ui,sans-serif;color:#1c1e29;animation:mbIn .22s ease}",
  "#mbPanel.wide{width:min(780px,100vw)}",
  "@keyframes mbIn{from{transform:translateX(34px);opacity:0}}",
  "#mbPanel *{box-sizing:border-box}",
  "#mbPanel button{font:inherit;cursor:pointer;border:0;border-radius:10px;background:none;color:inherit;font-weight:600;margin:0;width:auto}",
  ".mb-head{display:flex;flex-direction:column;gap:6px;padding:8px 10px 6px 14px;background:#fff;border-bottom:1px solid #e3e6ef;flex:none}",
  ".mb-hrow{display:flex;align-items:center;gap:4px;min-width:0}",
  ".mb-logo{font-weight:800;font-size:19px;letter-spacing:-.02em;color:#5b21b6;display:flex;align-items:center;gap:7px;margin-right:6px;white-space:nowrap}",
  ".mb-logo i,#mbPill i{font-style:normal;width:28px;height:28px;border-radius:9px;background:linear-gradient(135deg,#6d28d9,#a855f7);color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:15px;font-weight:800;box-shadow:0 3px 8px rgba(109,40,217,.35)}",
  ".mb-logo b{color:#1c1e29;font-weight:800}",
  ".mb-tabs{display:flex;gap:2px;margin-left:-6px;overflow-x:auto;scrollbar-width:none}",
  ".mb-tabs::-webkit-scrollbar{display:none}",
  "#mbPanel .mb-tabs button{padding:6px 10px;color:#5d6275;font-size:13px;white-space:nowrap;flex:1 1 auto}",
  "#mbPanel .mb-tabs button.on{background:#f1eafe;color:#5b21b6}",
  "#mbPanel .mb-ico{width:32px;height:32px;display:inline-flex;align-items:center;justify-content:center;color:#5d6275;font-size:15px;flex:none;background:#f4f5f9}",
  "#mbPanel #mbX:hover{background:#fdecec;color:#dc2626}",
  "#mbPanel .mb-ico:hover,#mbPanel .mb-tabs button:hover{background:#f2f3f7}",
  ".mb-sp{flex:1}",
  ".mb-body{flex:1;overflow:auto;padding:12px;display:flex;flex-direction:column;gap:12px;overscroll-behavior:contain}",
  ".mb-card{background:#fff;border-radius:16px;box-shadow:0 1px 2px rgba(20,24,40,.06),0 0 0 1px #e6e8f0;flex:none}",
  ".mb-compose{padding:12px 14px}",
  ".mb-crow{display:flex;gap:10px;align-items:flex-start}",
  "#mbPanel textarea,#mbPanel input[type=text]{font:inherit;color:inherit;margin:0}",
  ".mb-compose textarea{flex:1;min-height:44px;max-height:240px;resize:none;border:0;background:#f2f3f7;border-radius:14px;padding:11px 14px;outline:none;width:auto}",
  ".mb-compose textarea:focus{background:#f4f0fe;box-shadow:0 0 0 2px #ddd0fb}",
  ".mb-cbar{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:8px;border-top:1px solid #eef0f5}",
  ".mb-chip{padding:7px 12px;border-radius:10px;color:#5d6275;font-weight:600;cursor:pointer;display:inline-flex;gap:6px;align-items:center;text-transform:none;letter-spacing:normal;font-size:13.5px;margin:0}",
  ".mb-chip:hover{background:#f2f3f7}",
  "#mbPanel .mb-go{margin-left:auto;background:linear-gradient(135deg,#6d28d9,#8b5cf6);color:#fff;padding:8px 20px;border-radius:11px}",
  "#mbPanel .mb-go:disabled{opacity:.45;cursor:default}",
  ".mb-thumbs{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px;padding-left:50px}",
  ".mb-thumbs span{position:relative}",
  ".mb-thumbs img{width:78px;height:78px;object-fit:cover;border-radius:10px;display:block}",
  "#mbPanel .mb-thumbs button{position:absolute;top:-7px;right:-7px;width:22px;height:22px;border-radius:50%;background:#1c1e29;color:#fff;font-size:11px;line-height:22px;padding:0}",
  ".mb-count{font-size:11.5px;color:#9a9fb2}",
  ".mb-post{padding:12px 14px 4px}",
  ".mb-ph{display:flex;align-items:center;gap:10px}",
  ".mb-ph>span:first-child{cursor:pointer;display:inline-flex}",
  ".mb-name{font-weight:700;color:#1c1e29;cursor:pointer}",
  ".mb-name:hover{text-decoration:underline}",
  ".mb-meta{font-size:12px;color:#8a8fa3}",
  ".mb-txt{margin:10px 0 2px;word-break:break-word;font-size:14.5px}",
  ".mb-txt a,.mb-bub a{color:#6d28d9}",
  ".mb-gal{display:grid;gap:3px;margin:10px -14px 0;grid-template-columns:1fr 1fr}",
  ".mb-gal.n1{grid-template-columns:1fr}",
  ".mb-gal img{width:100%;display:block;cursor:zoom-in;background:#eef0f6;object-fit:cover;aspect-ratio:1/1}",
  ".mb-gal.n1 img{aspect-ratio:auto;max-height:460px;object-fit:contain;background:#f6f7fb}",
  ".mb-gal.n3 img:first-child{grid-column:1/3;aspect-ratio:2/1}",
  ".mb-stats{display:flex;align-items:center;gap:10px;font-size:12.5px;color:#7b8094;padding:9px 0 7px;min-height:20px}",
  ".mb-stats .r{margin-left:auto;display:flex;gap:10px}",
  ".mb-rxs{display:inline-flex;align-items:center;gap:5px;cursor:default}",
  ".mb-rxs em{font-style:normal;letter-spacing:-3px;margin-right:3px}",
  ".mb-upn{color:#6d28d9;font-weight:700}",
  ".mb-acts{display:flex;border-top:1px solid #eef0f5;padding:3px 0}",
  "#mbPanel .mb-acts button{flex:1;padding:8px 4px;color:#5d6275;font-size:13.5px;display:flex;align-items:center;justify-content:center;gap:6px}",
  "#mbPanel .mb-acts button:hover{background:#f4f5f9}",
  "#mbPanel .mb-acts button.on{color:#6d28d9}",
  "#mbPanel .mb-acts .mb-up.on{background:#f5f0ff}",
  ".mb-picker{display:flex;gap:2px;padding:5px;margin:2px auto 8px;background:#fff;border-radius:999px;box-shadow:0 8px 24px rgba(20,24,40,.18),0 0 0 1px #eceef4;width:max-content;max-width:100%;animation:mbPop .16s ease}",
  "@keyframes mbPop{from{transform:scale(.8) translateY(6px);opacity:0}}",
  "#mbPanel .mb-picker button{font-size:23px;width:42px;height:42px;border-radius:50%;transition:transform .12s;padding:0}",
  "#mbPanel .mb-picker button:hover{transform:scale(1.28) translateY(-4px)}",
  "#mbPanel .mb-picker button.on{background:#f1eafe}",
  ".mb-re{border-top:1px solid #eef0f5;padding:9px 0 8px;display:flex;flex-direction:column;gap:9px}",
  ".mb-rrow{display:flex;gap:8px;align-items:flex-start}",
  ".mb-rrow>span:first-child{cursor:pointer;display:inline-flex;flex:none}",
  ".mb-bub{background:#f2f3f7;border-radius:14px;padding:6px 12px;min-width:0;max-width:100%;display:inline-block}",
  ".mb-bub .mb-name{font-size:12.5px}",
  ".mb-bub div{word-break:break-word;font-size:13.5px}",
  ".mb-rmeta{font-size:11px;color:#9a9fb2;margin:2px 0 0 12px;display:flex;gap:10px}",
  "#mbPanel .mb-rmeta button{font-size:11px;color:#9a9fb2;padding:0;font-weight:700}",
  "#mbPanel .mb-rmeta button:hover{color:#dc2626}",
  ".mb-rin{display:flex;gap:8px;align-items:center}",
  "#mbPanel .mb-rin input{flex:1;border:0;background:#f2f3f7;border-radius:999px;padding:8px 14px;outline:none;min-width:0;width:auto;height:auto}",
  "#mbPanel .mb-rin input:focus{box-shadow:0 0 0 2px #ddd0fb;background:#f4f0fe}",
  "#mbPanel .mb-rin button{color:#6d28d9;padding:6px 10px}",
  "#mbPanel .mb-more{color:#6d28d9;font-size:12.5px;text-align:left;padding:0 0 0 36px;align-self:flex-start}",
  "#mbPanel .mb-del{margin-left:auto;color:#9a9fb2;width:32px;height:32px;padding:0;flex:none}",
  "#mbPanel .mb-del:hover{background:#fdecec;color:#dc2626}",
  ".mb-empty{text-align:center;color:#7b8094;padding:34px 18px}",
  ".mb-empty b{display:block;font-size:30px;margin-bottom:4px}",
  "#mbPanel .mb-moreposts{align-self:center;background:#fff;box-shadow:0 0 0 1px #e1e4ee;padding:8px 18px;color:#5b21b6}",
  ".mb-cover{height:128px;border-radius:16px 16px 0 0;position:relative}",
  ".mb-pbox{padding:0 18px 16px;margin-top:-50px;display:flex;flex-direction:column;align-items:flex-start;gap:6px;position:relative}",
  ".mb-pav{border:4px solid #fff;border-radius:50%;display:inline-flex;background:#fff;box-shadow:0 4px 14px rgba(20,24,40,.15)}",
  ".mb-pname{font-size:21px;font-weight:800;line-height:1.2;margin-top:2px}",
  ".mb-pbio{color:#3d4152;white-space:pre-wrap;word-break:break-word;font-size:14px}",
  ".mb-pmeta{display:flex;flex-wrap:wrap;gap:6px}",
  ".mb-tag{font-size:12px;background:#f2f3f7;color:#4b5064;border-radius:999px;padding:3px 10px}",
  ".mb-tag.priv{background:#fef3c7;color:#92400e}",
  ".mb-pbtns{display:flex;gap:8px;flex-wrap:wrap;margin-top:4px}",
  ".mb-lock{display:flex;align-items:center;gap:12px;padding:18px;color:#4b5064}",
  ".mb-lock b{font-size:26px}",
  ".mb-sec{font-weight:800;font-size:15px;padding:2px 4px;display:flex;align-items:center;gap:8px}",
  ".mb-sec span{font-weight:600;color:#8a8fa3;font-size:12.5px}",
  ".mb-games{padding:12px 14px}",
  ".mb-games .g{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}",
  ".mb-games .g div{background:linear-gradient(135deg,#f5f0ff,#eef2ff);border-radius:12px;padding:8px 12px;font-size:12px;color:#4b5064;min-width:120px}",
  ".mb-games .g b{display:block;font-size:17px;color:#4c1d95}",
  ".mb-form{padding:14px 16px;display:flex;flex-direction:column;gap:8px}",
  ".mb-form>label{font-size:12.5px;font-weight:700;color:#4b5064;margin-top:4px}",
  "#mbPanel .mb-form textarea{width:100%;min-height:84px;border:1px solid #dfe3ee;border-radius:12px;padding:10px 12px;resize:vertical;outline:none;background:#fff}",
  "#mbPanel .mb-form textarea:focus{border-color:#a78bfa;box-shadow:0 0 0 3px #ede4fe}",
  ".mb-sw{display:flex;gap:8px;flex-wrap:wrap}",
  "#mbPanel .mb-sw button{width:46px;height:30px;border-radius:9px;padding:0}",
  "#mbPanel .mb-sw button.on{outline:3px solid #6d28d9;outline-offset:2px}",
  ".mb-tog{display:flex;align-items:flex-start;gap:10px;font-size:13.5px;cursor:pointer;margin-top:6px}",
  "#mbPanel .mb-tog input{width:18px;height:18px;margin-top:2px;accent-color:#6d28d9;flex:none}",
  "#mbPanel .mb-btn{background:#f1eafe;color:#5b21b6;padding:8px 14px}",
  "#mbPanel .mb-btn:hover{background:#e9defd}",
  "#mbPanel .mb-btn.pri{background:linear-gradient(135deg,#6d28d9,#8b5cf6);color:#fff}",
  "#mbPanel .mb-back{align-self:flex-start;color:#5b21b6;padding:4px 8px}",
  "#mbPill{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147482000;display:flex;align-items:center;gap:9px;padding:7px 16px 7px 8px;border:0;border-radius:999px;background:#fff;color:#4c1d95;font:700 13.5px Inter,'Segoe UI',system-ui,sans-serif;box-shadow:0 10px 30px rgba(15,23,42,.32),0 0 0 1px rgba(109,40,217,.15);cursor:pointer;animation:mbPop .2s ease}",
  "#mbPill:hover{box-shadow:0 12px 34px rgba(15,23,42,.38),0 0 0 2px rgba(109,40,217,.35)}",
  ".mbdot{background:#ef4444;color:#fff;border-radius:999px;font-size:11px;line-height:17px;padding:0 6px;margin-left:6px;font-weight:800;display:inline-block}",
  "#mbLight{position:fixed;inset:0;z-index:2147482600;background:rgba(10,12,20,.9);display:flex;align-items:center;justify-content:center;cursor:zoom-out}",
  "#mbLight img{max-width:94vw;max-height:92vh;border-radius:8px;box-shadow:0 20px 60px rgba(0,0,0,.5)}",
  "@media(max-width:560px){#mbPanel,#mbPanel.wide{width:100vw}#mbPanel .mb-tabs button{padding:6px 7px}.mb-logo span{display:none}}",
  ".mb-types{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:0 0 10px}",
  ".mb-types>span{font-size:11.5px;font-weight:800;color:#8a8fa3;text-transform:uppercase;letter-spacing:.06em;margin-right:2px}",
  "#mbPanel .mb-type{padding:5px 11px;border-radius:999px;background:#f2f3f7;color:#4b5064;font-size:12.5px;box-shadow:inset 0 0 0 1px #e6e8f0}",
  "#mbPanel .mb-type:hover{box-shadow:inset 0 0 0 1px var(--c)}",
  "#mbPanel .mb-type.on{background:var(--c);color:#fff;box-shadow:none}",
  ".mb-hint{font-size:12px;color:#7b8094;margin:8px 0 0 50px}",
  ".mb-hint.warn{color:#be185d;font-weight:700}",
  ".mb-kind{display:inline-flex;align-items:center;gap:3px;font-size:11px;font-weight:800;padding:1px 8px;border-radius:999px;margin-right:6px;vertical-align:1px}",
  ".mb-filter{display:flex;gap:6px;overflow-x:auto;padding:0 2px;flex:none;scrollbar-width:none}",
  "#mbPanel .mb-filter button{padding:5px 11px;border-radius:999px;background:#fff;color:#4b5064;font-size:12.5px;white-space:nowrap;box-shadow:0 0 0 1px #e1e4ee}",
  "#mbPanel .mb-filter button.on{background:#1c1e29;color:#fff;box-shadow:none}",
  ".mb-prow{display:flex;align-items:center;gap:10px;padding:10px 14px;border-top:1px solid #f0f1f5}",
  ".mb-prow:first-of-type{border-top:0}",
  ".mb-prow>span:first-child{cursor:pointer;display:inline-flex;flex:none}",
  ".mb-prow .grow{flex:1;min-width:0}",
  ".mb-prow .acts{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}",
  "#mbPanel .mb-prow .mb-btn{padding:6px 11px;font-size:12.5px}",
  "#mbPanel .mb-btn.ghost{background:#f2f3f7;color:#4b5064}",
  "#mbPanel .mb-btn.heart{background:#fff1f2;color:#be123c}",
  "#mbPanel .mb-btn.heart.on{background:linear-gradient(135deg,#e11d48,#fb7185);color:#fff}",
  ".mb-search{padding:12px 14px}",
  "#mbPanel .mb-search input{width:100%;border:0;background:#f2f3f7;border-radius:12px;padding:11px 14px 11px 38px;outline:none;font:inherit;background-image:none}",
  "#mbPanel .mb-search input:focus{box-shadow:0 0 0 2px #ddd0fb;background:#f4f0fe}",
  ".mb-search div{position:relative}",
  ".mb-search div:before{content:'🔎';position:absolute;left:12px;top:50%;transform:translateY(-50%);font-size:14px;opacity:.7}",
  ".mb-pc{padding:12px 14px;display:flex;flex-direction:column;gap:10px}",
  ".mb-tdot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ef4444;margin-left:4px;vertical-align:2px}",
  ".mb-lockcard{display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 18px 22px;color:#4b5064;text-align:center}",
  ".mb-lockcard svg{width:150px;height:130px;overflow:visible}",
  ".mb-chain{animation:mbWrap 5.2s cubic-bezier(.65,0,.35,1) infinite}",
  ".mb-chain.c2{animation-delay:.25s}",
  "@keyframes mbWrap{0%{stroke-dashoffset:var(--L)}28%,62%{stroke-dashoffset:0}90%,100%{stroke-dashoffset:var(--L)}}",
  ".mb-padlock{transform-origin:75px 70px;animation:mbClench 5.2s ease-in-out infinite}",
  "@keyframes mbClench{0%,26%{transform:none}30%{transform:scale(.94) rotate(-4deg)}34%{transform:scale(1.03) rotate(3deg)}38%,100%{transform:none}}",
  ".mb-shackle{animation:mbShackle 5.2s ease-in-out infinite}",
  "@keyframes mbShackle{0%,20%{transform:translateY(-7px)}28%,80%{transform:none}92%,100%{transform:translateY(-7px)}}",
  "@media(prefers-reduced-motion:reduce){#mbPanel,#mbPill,.mb-picker,.mb-chain,.mb-padlock,.mb-shackle{animation:none}.mb-chain{stroke-dashoffset:0}}"
  ].join("\n");
  document.head.appendChild(s);
}

function mbBuild(){
  if($("mbPanel")) return; mbCss();
  var p=document.createElement("div"); p.id="mbPanel"; p.hidden=true; p.setAttribute("role","dialog"); p.setAttribute("aria-label","meiBook");
  p.innerHTML='<div class="mb-head"><div class="mb-hrow"><span class="mb-logo"><i>m</i><span>mei<b>Book</b></span></span>'+
    '<span class="mb-sp"></span><button type="button" class="mb-ico" id="mbRefresh" title="Refresh" aria-label="Refresh">⟳</button><button type="button" class="mb-ico" id="mbWide" title="Wider / narrower" aria-label="Wider or narrower">⤢</button>'+
    '<button type="button" class="mb-ico" id="mbMin" title="Minimize — back to MeiNote (Esc)" aria-label="Minimize"><svg width="14" height="14" viewBox="0 0 14 14"><rect x="2" y="10" width="10" height="2.4" rx="1.2" fill="currentColor"/></svg></button>'+
    '<button type="button" class="mb-ico" id="mbX" title="Close meiBook" aria-label="Close">✕</button></div>'+
    '<nav class="mb-tabs"><button type="button" data-t="top" title="Most upped first">🔥 Top</button><button type="button" data-t="new" title="Newest first">🕒 New</button><button type="button" data-t="people" title="Find people & friends">👥 People<span class="mb-tdot" id="mbReqDot" hidden></span></button><button type="button" data-t="me" title="Your profile">👤 Me</button></nav></div>'+
    '<div class="mb-body" id="mbBody"></div>';
  document.body.appendChild(p);
  var pill=document.createElement("button"); pill.id="mbPill"; pill.type="button"; pill.hidden=true; pill.title="Back to meiBook";
  pill.innerHTML='<i>m</i>meiBook<span class="mbdot" hidden></span>'; document.body.appendChild(pill);
  pill.onclick=function(){ mbOpen(); };
  $("mbMin").onclick=mbMinimize; $("mbX").onclick=mbClose;
  $("mbRefresh").onclick=async function(){ this.disabled=true; await mbLoad(); if(MB.viewEid) await mbGetProf(MB.viewEid,true); mbRender(false); mbMarkSeen(); this.disabled=false; };
  $("mbWide").onclick=function(){ p.classList.toggle("wide"); lsSetRaw("meinote.portal.mbwide",p.classList.contains("wide")?"1":""); };
  if(lsraw("meinote.portal.mbwide")) p.classList.add("wide");
  [].forEach.call(p.querySelectorAll(".mb-tabs button"),function(b){ b.onclick=function(){
    MB.tab=b.dataset.t==="me"?MB.tab:b.dataset.t; MB.viewEid=(b.dataset.t==="me")?mbMe():null; MB.edit=false; MB.picker=null; mbRender(true);
    if(b.dataset.t==="people") Promise.all([mbGetPeople(true),mbGetFr(true)]).then(function(){ if(MB.tab==="people"&&!MB.viewEid) mbRender(false); }); }; });
  var body=$("mbBody");
  body.addEventListener("click",mbClick);
  body.addEventListener("input",mbInput);
  body.addEventListener("keydown",function(e){ var t=e.target;
    if(t.classList&&t.classList.contains("mb-rtxt")&&e.key==="Enter"&&!e.shiftKey){ e.preventDefault(); mbReply(t.dataset.id); }
    else if(t.id==="mbTxt"&&e.key==="Enter"&&(e.ctrlKey||e.metaKey)){ e.preventDefault(); mbPost(); }
    else if(t.id==="mbCmt"&&e.key==="Enter"){ e.preventDefault(); mbComment(MB.viewEid); } });
  body.addEventListener("change",function(e){ if(e.target.id==="mbFile"){ mbPickImgs(e.target.files); } });
  body.addEventListener("paste",function(e){ if(!e.target||e.target.id!=="mbTxt") return; var fs=[].slice.call((e.clipboardData&&e.clipboardData.files)||[]).filter(function(f){ return /^image\//.test(f.type); });
    if(fs.length){ e.preventDefault(); mbPickImgs(fs); } });
  document.addEventListener("keydown",function(e){ if(e.key!=="Escape") return; if($("mbLight")){ $("mbLight").remove(); return; } if(MB.open&&!MB.min&&$("nickModal").hidden) mbMinimize(); });
  try{ new MutationObserver(function(){ if($("nickModal").hidden&&MB.open&&!MB.min){ var k=mbMe(); MB.profT[k]=0; if(MB.viewEid) mbGetProf(MB.viewEid,true).then(function(){ mbRender(false); }); else mbRender(false); } })
    .observe($("nickModal"),{attributes:true,attributeFilter:["hidden"]}); }catch(e){}
}

function mbInstallButton(){
  mbCss(); if($("meiBook")||!CFG.chatRaw) return; var q=$("meiQuiz"); if(!q||!q.parentNode) return;
  var b=document.createElement("button"); b.id="meiBook"; b.type="button"; b.style.marginRight="8px"; b.title="meiBook — the MeiNote community";
  b.innerHTML='📘 meiBook<span class="mbdot" hidden></span>'; q.parentNode.insertBefore(b,q);
  b.onclick=function(){ if(MB.open&&!MB.min) mbMinimize(); else mbOpen(); };
}

async function mbOpen(){
  if(!curUser) return; mbBuild();
  var p=$("mbPanel"), bar=document.querySelector("#screen-mei .meibar");
  if(bar) p.style.setProperty("--mbTop",Math.max(0,Math.round(bar.getBoundingClientRect().bottom))+"px");
  p.hidden=false; $("mbPill").hidden=true; MB.open=true; MB.min=false; mbBadge();
  var first=!MB.feed; if(first) $("mbBody").innerHTML='<div class="mb-card mb-empty"><b>📘</b>Opening meiBook…</div>'; else mbRender(false);
  await mbLoad(); mbRender(first); mbMarkSeen();
}
function mbMinimize(){ if(!MB.open) return; $("mbPanel").hidden=true; $("mbPill").hidden=false; MB.min=true; MB.picker=null; mbBadge(); try{ $("meiFrame").focus(); }catch(e){} }
function mbClose(){ MB.open=false; MB.min=false; MB.picker=null; var p=$("mbPanel"); if(p) p.hidden=true; var q=$("mbPill"); if(q) q.hidden=true; mbBadge(); try{ $("meiFrame").focus(); }catch(e){} }

async function mbLoad(){
  try{ var j=await chatLiveJson(MB_PATH); if(j&&Array.isArray(j.posts)) MB.feed=j; else if(!MB.feed) MB.feed={posts:[]}; }
  catch(e){ if(!MB.feed) MB.feed={posts:[]}; }
  return MB.feed;
}
function mbPrune(o){
  if(JSON.stringify(o).length<600000) return;            // keep the feed small enough to load quickly; oldest posts drop off first
  o.posts.sort(function(a,b){ return a.ts-b.ts; });
  while(o.posts.length>1&&JSON.stringify(o).length>540000) o.posts.shift();
}
async function mbMutate(fn,msg){
  var tok=await loadChatToken(); if(!tok){ toastMsg("meiBook needs messaging turned on — ask your admin."); return false; }
  var saved=null;
  var ok=await chatPutRetry(MB_PATH,function(o){ if(!Array.isArray(o.posts)) o.posts=[]; if(fn(o)===false) return false; o.u=Date.now(); mbPrune(o); saved=o; },msg||"meibook");
  if(ok&&saved){ MB.feed=JSON.parse(JSON.stringify(saved)); try{ chatLiveSet(MB_PATH,saved); }catch(e){} }
  return ok;
}
async function mbFail(msg){ toastMsg(msg||"Couldn't save that — check your connection and try again."); await mbLoad(); mbRender(false); }

/* ---------- rendering ---------- */
function mbSorted(){
  var posts=((MB.feed&&MB.feed.posts)||[]).filter(function(p){ return MB.filter==="all"||p.k===MB.filter; });
  if(MB.tab==="new") posts.sort(function(a,b){ return b.ts-a.ts; });
  else posts.sort(function(a,b){ return Object.keys(b.up||{}).length-Object.keys(a.up||{}).length || b.ts-a.ts; });
  return posts;
}
function mbRender(resetScroll){
  var body=$("mbBody"); if(!body) return;
  var me=mbMe(), viewingMe=MB.viewEid&&MB.viewEid===me;
  [].forEach.call(document.querySelectorAll("#mbPanel .mb-tabs button"),function(b){ var t=b.dataset.t; b.classList.toggle("on", t==="me"?!!viewingMe:(!MB.viewEid&&MB.tab===t)); });
  var rd=$("mbReqDot"); if(rd) rd.hidden=!mbIncoming().length;
  var a=document.activeElement, fk=null, ss=0, se=0;
  if(a&&body.contains(a)&&(a.tagName==="TEXTAREA"||a.tagName==="INPUT")){ fk=a.id?("#"+a.id):(a.dataset&&a.dataset.id?'.mb-rtxt[data-id="'+a.dataset.id+'"]':null); try{ ss=a.selectionStart; se=a.selectionEnd; }catch(e){} }
  var top=body.scrollTop;
  body.innerHTML=MB.viewEid?mbProfileHtml(MB.viewEid):(MB.tab==="people"?mbPeopleHtml():mbFeedHtml());
  body.scrollTop=resetScroll?0:top;
  if(fk){ var n=body.querySelector(fk); if(n){ try{ n.focus({preventScroll:true}); n.setSelectionRange(ss,se); }catch(e){} } }
  var t=$("mbTxt"); if(t) mbGrow(t);
  MB.sig=(MB.feed&&MB.feed.u||0)+":"+((MB.feed&&MB.feed.posts)||[]).length;
}
function mbGrow(t){ t.style.height="auto"; t.style.height=Math.min(240,t.scrollHeight+2)+"px"; }
function mbTotsWait(){ if(mbAdmin()) return 0; var me=mbMe(), last=0; ((MB.feed&&MB.feed.posts)||[]).forEach(function(p){ if(p.a===me&&p.k==="tots"&&p.ts>last) last=p.ts; }); return Math.max(0,last+MB_TOTS_GAP-Date.now()); }
function mbMMSS(ms){ var s=Math.ceil(ms/1000); return Math.floor(s/60)+":"+("0"+(s%60)).slice(-2); }
function mbHintHtml(){
  var T=MB_TYPES[MB.ptype];
  if(!T) return '<div class="mb-hint" id="mbHint">👆 Choose a post type first. 💭 Random Tots can be posted once every 15 minutes.</div>';
  if(MB.ptype==="tots"){ var w=mbTotsWait(); if(w>0) return '<div class="mb-hint warn" id="mbHint">⏳ You can post Random Tots once every 15 minutes. Your next one is ready in '+mbMMSS(w)+'. Replies are unlimited.</div>'; }
  return '<div class="mb-hint" id="mbHint">'+T.icon+' '+esc(T.hint)+(MB.ptype==="tots"&&mbAdmin()?' (Admins can post anytime.)':'')+'</div>';
}
function mbCanPost(){ return !!MB.ptype&&!!((MB.draft||"").trim()||MB.imgs.length)&&!MB.busy&&!(MB.ptype==="tots"&&mbTotsWait()>0); }
function mbComposer(){
  var me=mbMe(), n=(MB.draft||"").length, T=MB_TYPES[MB.ptype];
  return '<div class="mb-card mb-compose"><div class="mb-types"><span>Post type</span>'+Object.keys(MB_TYPES).map(function(k){ var x=MB_TYPES[k];
      return '<button type="button" class="mb-type'+(MB.ptype===k?' on':'')+'" data-act="ptype" data-k="'+k+'" style="--c:'+x.c+'" title="'+esc(x.hint)+'">'+x.icon+' '+esc(x.label)+'</button>'; }).join("")+'</div>'+
    '<div class="mb-crow">'+avatarHtml(me,40)+
    '<textarea id="mbTxt" rows="1" maxlength="'+MB_MAXTXT+'" placeholder="'+esc(T?T.ph:"Choose a post type above, then write here, "+mbShort()+"…")+'">'+esc(MB.draft||"")+'</textarea></div>'+mbHintHtml()+
    (MB.imgs.length?'<div class="mb-thumbs">'+MB.imgs.map(function(src,i){ return '<span><img src="'+src+'" alt=""><button type="button" data-act="rmimg" data-i="'+i+'" title="Remove">✕</button></span>'; }).join("")+'</div>':'')+
    '<div class="mb-cbar"><label class="mb-chip" title="Add up to '+MB_MAXIMG+' pictures (you can also paste one)">📷 Photo<input type="file" id="mbFile" accept="image/*" multiple hidden></label>'+
    '<span class="mb-count" id="mbCnt">'+(n>MB_MAXTXT-200?(MB_MAXTXT-n)+" left":"")+'</span>'+
    '<button type="button" class="mb-go" id="mbPost" data-act="post"'+(mbCanPost()?'':' disabled')+'>'+(MB.busy?'Posting…':(T?'Post '+T.icon:'Post'))+'</button></div></div>';
}
function mbFeedHtml(){
  var posts=mbSorted(), shown=posts.slice(0,MB.limit);
  return mbComposer()+
    '<div class="mb-filter"><button type="button" data-act="filter" data-k="all" class="'+(MB.filter==="all"?'on':'')+'">All posts</button>'+Object.keys(MB_TYPES).map(function(k){ return '<button type="button" data-act="filter" data-k="'+k+'" class="'+(MB.filter===k?'on':'')+'">'+MB_TYPES[k].icon+' '+esc(MB_TYPES[k].label)+'</button>'; }).join("")+'</div>'+
    (posts.length? shown.map(mbPostHtml).join("") : '<div class="mb-card mb-empty"><b>🌱</b>No '+(MB.filter==="all"?'':esc(MB_TYPES[MB.filter].label)+' ')+'posts yet. Start the conversation!</div>')+
    (posts.length>MB.limit?'<button type="button" class="mb-moreposts" data-act="moreposts">Show more posts</button>':'');
}
function mbPostHtml(p){
  var me=mbMe(), ups=Object.keys(p.up||{}), upOn=!!(p.up&&p.up[me]), rx=p.rx||{}, rk=Object.keys(rx), myRx=rx[me], re=p.re||[], canDel=(p.a===me||mbAdmin());
  var cnt={}; rk.forEach(function(k){ cnt[rx[k]]=(cnt[rx[k]]||0)+1; });
  var topE=Object.keys(cnt).sort(function(a,b){ return cnt[b]-cnt[a]; }).slice(0,3);
  var imgs=p.img||[];
  var h='<article class="mb-card mb-post" data-post="'+esc(p.id)+'"><div class="mb-ph"><span data-eid="'+esc(p.a)+'">'+avatarHtml(p.a,40)+'</span><div style="min-width:0">'+
    '<span class="mb-name" data-eid="'+esc(p.a)+'">'+mbName(p.a)+'</span><div class="mb-meta" title="'+esc(new Date(p.ts).toLocaleString())+'">'+(MB_TYPES[p.k]?'<span class="mb-kind" style="color:'+MB_TYPES[p.k].c+';background:'+MB_TYPES[p.k].bg+'">'+MB_TYPES[p.k].icon+' '+esc(MB_TYPES[p.k].label)+'</span>':'')+mbAgo(p.ts)+(ups.length?' · <span class="mb-upn">⬆ '+ups.length+'</span>':'')+'</div></div>'+
    (canDel?'<button type="button" class="mb-del" data-act="del" data-id="'+esc(p.id)+'" title="Delete this post permanently">🗑</button>':'')+'</div>'+
    (p.t?'<div class="mb-txt">'+mbText(p.t)+'</div>':'')+
    (imgs.length?'<div class="mb-gal n'+Math.min(4,imgs.length)+'">'+imgs.slice(0,4).map(function(src,i){ return '<img src="'+esc(MB.cache[p.id+"_"+i]||(CFG.chatRaw+src))+'" alt="Picture" loading="lazy" data-full="1">'; }).join("")+'</div>':'')+
    '<div class="mb-stats">'+(rk.length?'<span class="mb-rxs" title="'+esc(rk.map(function(k){ return rx[k]+" "+mbNick(k); }).join("\n"))+'"><em>'+topE.join("")+'</em>'+rk.length+'</span>':'')+
    '<span class="r">'+(ups.length?'<span title="'+esc(ups.map(function(k){ return mbNick(k); }).join("\n"))+'">'+ups.length+' up'+(ups.length>1?'s':'')+'</span>':'')+
    (re.length?'<span style="cursor:pointer" data-act="re" data-id="'+esc(p.id)+'">'+re.length+' repl'+(re.length>1?'ies':'y')+'</span>':'')+'</span></div>'+
    (MB.picker===p.id?'<div class="mb-picker">'+MB_RX.map(function(e){ return '<button type="button" data-act="rx" data-id="'+esc(p.id)+'" data-e="'+e+'" class="'+(myRx===e?'on':'')+'" title="'+(myRx===e?'Remove reaction':'React '+e)+'">'+e+'</button>'; }).join("")+'</div>':'')+
    '<div class="mb-acts"><button type="button" class="mb-up'+(upOn?' on':'')+'" data-act="up" data-id="'+esc(p.id)+'" title="Up this post — the more ups, the higher it goes">⬆ '+(upOn?'Upped':'Up')+'</button>'+
    '<button type="button" class="'+(myRx?'on':'')+'" data-act="pick" data-id="'+esc(p.id)+'">'+(myRx||'😊')+' '+(myRx?'Reacted':'React')+'</button>'+
    '<button type="button" data-act="re" data-id="'+esc(p.id)+'">💬 Reply</button></div>';
  var open=!!MB.openRe[p.id];
  if(open||re.length){
    var list=open?re:re.slice(-1);
    h+='<div class="mb-re">'+(!open&&re.length>1?'<button type="button" class="mb-more" data-act="re" data-id="'+esc(p.id)+'">View all '+re.length+' replies</button>':'')+
      list.map(function(r){ var mine=(r.a===me||mbAdmin());
        return '<div class="mb-rrow"><span data-eid="'+esc(r.a)+'">'+avatarHtml(r.a,28)+'</span><div style="min-width:0"><div class="mb-bub"><span class="mb-name" data-eid="'+esc(r.a)+'">'+mbName(r.a)+'</span><div>'+mbText(r.t)+'</div></div>'+
          '<div class="mb-rmeta"><span title="'+esc(new Date(r.ts).toLocaleString())+'">'+mbAgo(r.ts)+'</span>'+(mine?'<button type="button" data-act="rdel" data-id="'+esc(p.id)+'" data-rid="'+esc(r.id)+'">Delete</button>':'')+'</div></div></div>'; }).join("")+
      (open?'<div class="mb-rin">'+avatarHtml(me,28)+'<input type="text" class="mb-rtxt" data-id="'+esc(p.id)+'" maxlength="'+MB_MAXRE+'" placeholder="Write a reply…" value="'+esc(MB.rdraft[p.id]||"")+'"><button type="button" data-act="rsend" data-id="'+esc(p.id)+'">Send</button></div>':'')+
      '</div>';
  }
  return h+'</article>';
}

/* ---------- profiles ---------- */
async function mbGetProf(k,force){
  if(!force&&MB.prof[k]&&Date.now()-(MB.profT[k]||0)<120000) return MB.prof[k];
  try{ var d=await chatLiveJson(await acctPath(k)); MB.prof[k]=d||{}; MB.profT[k]=Date.now();
    if(d){ nickMap[k]=d.nick||nickMap[k]||""; dirHide[k]=!!d.hideEid; dirPic[k]=d.pic||""; } }catch(e){ if(!MB.prof[k]) MB.prof[k]={}; }
  return MB.prof[k];
}
async function mbGetQuiz(){ if(MB.quiz&&Date.now()-MB.quizT<180000) return MB.quiz; try{ MB.quiz=(await chatLiveJson("quiz.json"))||{}; MB.quizT=Date.now(); }catch(e){ MB.quiz=MB.quiz||{}; } return MB.quiz; }
function mbGamesHtml(k,self){
  var lv=(MB.quiz&&MB.quiz.lv)||{}, L=(typeof QZLV!=="undefined"&&QZLV)||{}, out=[];
  Object.keys(L).forEach(function(key){ var t=lv[key]||{}, p=t[k]; if(!p||p.hidden) return;
    var rank=1+Object.keys(t).filter(function(o){ return !t[o].hidden&&(t[o].best||0)>(p.best||0); }).length;
    out.push('<div><b>'+(p.best||0)+'</b>'+L[key].icon+' '+esc(L[key].name)+' best'+(rank<=3?' · '+["🥇","🥈","🥉"][rank-1]:' · #'+rank)+'<br>'+(p.games||0)+' game'+((p.games||0)===1?'':'s')+(key==="survival"?' · '+(p.mostRight||0)+' survived':' · '+(p.bestAcc||0)+'% accuracy')+'</div>'); });
  if(out.length) return '<div class="mb-card mb-games"><div class="mb-sec">🎮 MeiNote games <span>quiz leaderboard</span></div><div class="g">'+out.join("")+'</div></div>';
  if(self) return '<div class="mb-card mb-games"><div class="mb-sec">🎮 MeiNote games</div><div class="mb-count" style="font-size:13px;margin:6px 0 8px">Play the quiz with “Show my scores on the leaderboard” on, and your best scores show up here.</div><button type="button" class="mb-btn" data-act="quiz">🧠 Play the quiz</button></div>';
  return "";
}
function mbProfileHtml(k){
  var me=mbMe(), self=(k===me), d=MB.prof[k], admin=mbAdmin();
  if(!d||!MB.quiz||!MB.soc[k]||!MB.fr){ Promise.all([mbGetProf(k),mbGetQuiz(),mbGetSoc(k),mbGetFr()]).then(function(){ if(MB.viewEid===k) mbRender(false); });
    if(!d) return (self?'':'<button type="button" class="mb-back" data-act="back">← Back to feed</button>')+'<div class="mb-card mb-empty"><b>👤</b>Loading profile…</div>'; }
  var rel=mbRel(k), priv=!!d.priv, locked=priv&&!self&&!admin, cover=MB_COVERS[self&&MB.edit&&MB.editCover?MB.editCover:d.cover]||MB_COVERS.violet;
  var posts=((MB.feed&&MB.feed.posts)||[]).filter(function(p){ return p.a===k; }).sort(function(a,b){ return b.ts-a.ts; });
  var upsGot=posts.reduce(function(s,p){ return s+Object.keys(p.up||{}).length; },0);
  if(!self&&!d.eid&&!posts.length&&!(MB.people&&MB.people[k])) return '<button type="button" class="mb-back" data-act="back">← Back</button><div class="mb-card mb-empty"><b>🔎</b>No MeiNote account found for “'+esc(k)+'”.</div>';
  var soc=MB.soc[k]||{}, hearts=Object.keys(soc.h||{}), hearted=!!(soc.h&&soc.h[me]);
  var sch=d.schedule&&SCHED[d.schedule]?SCHED[d.schedule]:"";
  var tags=[];
  if(priv) tags.push('<span class="mb-tag priv">🔒 Private'+(admin&&!self?' · you can see it as admin':'')+'</span>');
  if(rel==="friends") tags.push('<span class="mb-tag">🤝 Friends</span>');
  if(self||!locked) tags.push('<span class="mb-tag" style="background:#fff1f2;color:#be123c">❤️ '+hearts.length+' heart'+(hearts.length===1?'':'s')+'</span>');
  if(!locked){ if(sch) tags.push('<span class="mb-tag">🕘 '+esc(sch)+'</span>'); if(d.created) tags.push('<span class="mb-tag">📅 Joined '+esc(new Date(d.created).toLocaleDateString(undefined,{month:"short",year:"numeric"}))+'</span>');
    tags.push('<span class="mb-tag">📝 '+posts.length+' post'+(posts.length===1?'':'s')+'</span>'); if(upsGot) tags.push('<span class="mb-tag">⬆ '+upsGot+' up'+(upsGot===1?'':'s')+' received</span>'); }
  var h=(self?'':'<button type="button" class="mb-back" data-act="back">← Back</button>')+
    '<div class="mb-card"><div class="mb-cover" style="background:'+cover+'"></div><div class="mb-pbox"><span class="mb-pav">'+avatarHtml(k,96)+'</span>'+
    '<div class="mb-pname">'+mbName(k)+'</div>'+
    (d.bio?'<div class="mb-pbio">'+mbText(d.bio)+'</div>':(self?'<div class="mb-pbio" style="color:#9a9fb2">Add an intro so everyone gets to know you ✨</div>':''))+
    (tags.length?'<div class="mb-pmeta">'+tags.join("")+'</div>':'')+
    (!self?'<div class="mb-pbtns">'+mbFrBtns(k)+(locked?'':'<button type="button" class="mb-btn heart'+(hearted?' on':'')+'" data-act="heart" data-k="'+esc(k)+'" title="One heart per person">'+(hearted?'❤️ Hearted':'🤍 Heart')+'</button>')+'</div>':'')+
    (self&&!MB.edit?'<div class="mb-pbtns"><button type="button" class="mb-btn pri" data-act="editp">✏️ Edit profile</button><button type="button" class="mb-btn" data-act="pic">📷 Name &amp; picture</button></div>':'')+
    '</div></div>';
  if(self&&MB.edit){
    var cv=MB.editCover||d.cover||"violet";
    h+='<div class="mb-card mb-form"><label for="mbBio">Intro</label><textarea id="mbBio" maxlength="'+MB_MAXBIO+'" placeholder="Say hi! What you love, your specialty, your go-to snack…">'+esc(d.bio||"")+'</textarea>'+
      '<span class="mb-count" id="mbBioCnt">'+(d.bio||"").length+' / '+MB_MAXBIO+'</span>'+
      '<label>Cover colour</label><div class="mb-sw">'+Object.keys(MB_COVERS).map(function(c){ return '<button type="button" data-act="cover" data-c="'+c+'" class="'+(c===cv?'on':'')+'" style="background:'+MB_COVERS[c]+'" title="'+c+'"></button>'; }).join("")+'</div>'+
      '<label class="mb-tog"><input type="checkbox" id="mbPriv"'+(d.priv?' checked':'')+'><span><b>Private profile</b><br><span class="mb-count" style="font-size:12.5px">Everyone, friends included, only sees your picture, name and intro. Your posts and replies still show in the meiBook feed.</span></span></label>'+
      '<div class="mb-pbtns" style="margin-top:6px"><button type="button" class="mb-btn pri" data-act="savep" id="mbSaveP">Save profile</button><button type="button" class="mb-btn" data-act="cancelp">Cancel</button></div></div>';
  }
  if(locked) return h+'<div class="mb-card mb-lockcard">'+MB_LOCK_SVG+'<b style="font-size:15px;color:#1c1e29">This profile is private</b><span>Only their picture and intro are visible.</span></div>';
  h+=mbGamesHtml(k,self);
  h+=mbCommentsHtml(k,self,admin);
  h+='<div class="mb-sec">'+(self?'Your posts':'Posts')+' <span>'+posts.length+'</span></div>';
  h+=posts.length?posts.map(mbPostHtml).join(""):'<div class="mb-card mb-empty"><b>📝</b>'+(self?'You haven\'t posted yet. Share something on the feed!':'No posts yet.')+'</div>';
  return h;
}
async function mbSaveProfile(){
  var me=mbMe(), bio=($("mbBio").value||"").trim().slice(0,MB_MAXBIO), cover=MB.editCover||(MB.prof[me]&&MB.prof[me].cover)||"violet", priv=!!$("mbPriv").checked;
  var tok=await loadChatToken(); if(!tok){ toastMsg("meiBook needs messaging turned on — ask your admin."); return; }
  var b=$("mbSaveP"); if(b){ b.disabled=true; b.textContent="Saving…"; }
  var path=await acctPath(me), saved=null;
  var ok=await chatPutRetry(path,function(o){ if(!o.eid) o.eid=curUser.eid; o.bio=bio; o.cover=cover; o.priv=priv; saved=o; },"profile");
  if(ok){ MB.prof[me]=Object.assign({},MB.prof[me]||{},saved||{},{bio:bio,cover:cover,priv:priv}); MB.profT[me]=Date.now(); try{ chatLiveSet(path,MB.prof[me]); }catch(e){}
    MB.edit=false; MB.editCover=null; mbRender(false); toastMsg("✅ Profile saved."); }
  else { if(b){ b.disabled=false; b.textContent="Save profile"; } toastMsg("Couldn't save your profile — try again."); }
}

/* ---------- actions ---------- */
function mbInput(e){
  var t=e.target;
  if(t.id==="mbTxt"){ MB.draft=t.value; mbGrow(t); var n=t.value.length, c=$("mbCnt"); if(c) c.textContent=n>MB_MAXTXT-200?(MB_MAXTXT-n)+" left":""; var b=$("mbPost"); if(b) b.disabled=!mbCanPost(); }
  else if(t.id==="mbQ"){ MB.q=t.value; mbRender(false); }
  else if(t.id==="mbCmt") MB.cdraft[MB.viewEid]=t.value;
  else if(t.classList.contains("mb-rtxt")) MB.rdraft[t.dataset.id]=t.value;
  else if(t.id==="mbBio"){ var bc=$("mbBioCnt"); if(bc) bc.textContent=t.value.length+" / "+MB_MAXBIO; }
}
function mbClick(e){
  var t=e.target.closest("[data-act],[data-eid],img[data-full]"); if(!t||!$("mbBody").contains(t)) return;
  if(t.matches("img[data-full]")) return mbLight(t.src);
  var act=t.dataset.act, id=t.dataset.id;
  if(!act&&t.dataset.eid){ var ve=t.dataset.eid.toLowerCase(); MB.viewEid=ve; MB.edit=false; MB.picker=null; mbRender(true);
    Promise.all([mbGetFr(true),mbGetSoc(ve,true)]).then(function(){ if(MB.viewEid===ve) mbRender(false); }).catch(function(){}); return; }
  if(act==="post") mbPost();
  else if(act==="rmimg"){ MB.imgs.splice(+t.dataset.i,1); mbRender(false); }
  else if(act==="up") mbUp(id);
  else if(act==="pick"){ MB.picker=MB.picker===id?null:id; mbRender(false); }
  else if(act==="rx") mbReact(id,t.dataset.e);
  else if(act==="re"){ var wasOpen=!!MB.openRe[id]; MB.openRe[id]=true; MB.picker=null; mbRender(false);
    if(t.tagName==="BUTTON"&&!t.classList.contains("mb-more")||!wasOpen){ var i=$("mbBody").querySelector('.mb-rtxt[data-id="'+id+'"]'); if(i) try{ i.focus(); i.scrollIntoView({block:"nearest"}); }catch(x){} } }
  else if(act==="rsend") mbReply(id);
  else if(act==="rdel") mbDelReply(id,t.dataset.rid);
  else if(act==="del") mbDelete(id);
  else if(act==="moreposts"){ MB.limit+=40; mbRender(false); }
  else if(act==="back"){ MB.viewEid=null; MB.edit=false; mbRender(true); }
  else if(act==="editp"){ MB.edit=true; MB.editCover=null; mbRender(false); var bi=$("mbBio"); if(bi) try{ bi.focus(); }catch(x){} }
  else if(act==="cancelp"){ MB.edit=false; MB.editCover=null; mbRender(false); }
  else if(act==="cover"){ MB.editCover=t.dataset.c; var keep=$("mbBio")?$("mbBio").value:null, pv=$("mbPriv")?$("mbPriv").checked:null; mbRender(false); if(keep!==null&&$("mbBio")) $("mbBio").value=keep; if(pv!==null&&$("mbPriv")) $("mbPriv").checked=pv; }
  else if(act==="savep") mbSaveProfile();
  else if(act==="pic"){ try{ $("meiWho").onclick(); }catch(x){} }
  else if(act==="quiz"){ try{ mbMinimize(); qzOpen(); }catch(x){} }
  else if(act==="ptype"){ MB.ptype=MB.ptype===t.dataset.k?null:t.dataset.k; mbRender(false); var tx=$("mbTxt"); if(tx&&MB.ptype) try{ tx.focus(); }catch(x){} }
  else if(act==="filter"){ MB.filter=t.dataset.k; mbRender(false); }
  else if(act==="fr") mbFriendAct(t.dataset.k,t.dataset.f);
  else if(act==="msg"){ var who=t.dataset.k; mbMinimize(); try{ openChat(who); }catch(x){ toastMsg("Messaging isn't available right now."); } }
  else if(act==="heart") mbHeart(t.dataset.k);
  else if(act==="cmt") mbComment(t.dataset.k);
  else if(act==="cdel") mbDelComment(t.dataset.k,t.dataset.c);
  else if(act==="lookup"){ MB.viewEid=t.dataset.k; mbRender(true); }
}
function mbLight(src){ var d=document.createElement("div"); d.id="mbLight"; d.innerHTML='<img alt="" src="'+esc(src)+'">'; d.onclick=function(){ d.remove(); }; document.body.appendChild(d); }

async function mbPost(){
  if(MB.busy) return; var txt=(MB.draft||"").trim(); if(!txt&&!MB.imgs.length) return;
  if(!MB_TYPES[MB.ptype]){ toastMsg("Choose a post type first: KB Help, Random Tots, Serious Question or Suggestion."); return; }
  if(MB.ptype==="tots"&&mbTotsWait()>0){ toastMsg("💭 You can post Random Tots once every 15 minutes. Next one in "+mbMMSS(mbTotsWait())+"."); mbRender(false); return; }
  var tok=await loadChatToken(); if(!tok){ toastMsg("meiBook needs messaging turned on — ask your admin."); return; }
  MB.busy=true; mbRender(false);
  var me=mbMe(), id=mbId(), paths=[], imgs=MB.imgs.slice();
  for(var i=0;i<imgs.length;i++){
    var path="mb/img/"+id+"_"+i+".jpg", ok1=false;
    try{ var r=await tfetch(CFG.chatApi+path,{method:"PUT",headers:chatAuth(),body:JSON.stringify({message:"meibook picture",content:imgs[i].split(",")[1],branch:(CFG.chatBranch||"main")})},45000); ok1=r.ok; }catch(x){}
    if(!ok1){ MB.busy=false; mbRender(false); toastMsg("Couldn't upload the picture — try again."); return; }
    MB.cache[id+"_"+i]=imgs[i]; paths.push(path);
  }
  var post={id:id,a:me,k:MB.ptype,t:txt.slice(0,MB_MAXTXT),ts:Date.now()}, tooSoon=false; if(paths.length) post.img=paths;
  var ok=await mbMutate(function(o){ if(mbFind(o,id)) return;
    if(post.k==="tots"&&!mbAdmin()&&o.posts.some(function(p){ return p.a===me&&p.k==="tots"&&post.ts-p.ts<MB_TOTS_GAP; })){ tooSoon=true; return false; }
    o.posts.push(post); },"meibook post");
  MB.busy=false;
  if(tooSoon){ await mbLoad(); mbRender(false); toastMsg("💭 You can post Random Tots once every 15 minutes. Next one in "+mbMMSS(mbTotsWait())+"."); return; }
  if(ok){ MB.draft=""; MB.imgs=[]; MB.ptype=null; MB.filter="all"; if(!MB.viewEid) MB.tab="new"; mbRender(true); mbMarkSeen(); toastMsg("📘 Posted to meiBook."); }
  else mbFail("Couldn't post — try again. Your text is still in the box.");
}
async function mbUp(id){
  var me=mbMe(), p=mbFind(MB.feed,id); if(!p) return; var want=!(p.up&&p.up[me]), ts=Date.now();
  function fn(o){ var q=mbFind(o,id); if(!q) return false; q.up=q.up||{}; if(want) q.up[me]=ts; else delete q.up[me]; }
  fn(MB.feed); mbRender(false);
  if(!await mbMutate(fn,"meibook up")) mbFail();
}
async function mbReact(id,emo){
  var me=mbMe(), p=mbFind(MB.feed,id); if(!p) return; var want=(p.rx&&p.rx[me])===emo?null:emo;
  function fn(o){ var q=mbFind(o,id); if(!q) return false; q.rx=q.rx||{}; if(want) q.rx[me]=want; else delete q.rx[me]; }
  fn(MB.feed); MB.picker=null; mbRender(false);
  if(!await mbMutate(fn,"meibook react")) mbFail();
}
async function mbReply(id){
  var txt=(MB.rdraft[id]||"").trim(); if(!txt) return; var me=mbMe(), p=mbFind(MB.feed,id); if(!p) return;
  var r={id:mbId(),a:me,t:txt.slice(0,MB_MAXRE),ts:Date.now()};
  function fn(o){ var q=mbFind(o,id); if(!q) return false; q.re=q.re||[]; if(q.re.some(function(x){ return x.id===r.id; })) return; q.re.push(r); if(q.re.length>100) q.re=q.re.slice(-100); }
  fn(MB.feed); MB.rdraft[id]=""; MB.openRe[id]=true; mbRender(false);
  var i=$("mbBody").querySelector('.mb-rtxt[data-id="'+id+'"]'); if(i) try{ i.focus(); }catch(x){}
  if(!await mbMutate(fn,"meibook reply")){ MB.rdraft[id]=txt; mbFail(mbFind(MB.feed,id)?null:"That post was deleted."); }
}
async function mbDelReply(id,rid){
  if(!confirm("Delete this reply permanently?")) return; var me=mbMe(), admin=mbAdmin();
  function fn(o){ var q=mbFind(o,id); if(!q||!q.re) return false; var n=q.re.length; q.re=q.re.filter(function(x){ return !(x.id===rid&&(x.a===me||admin)); }); if(q.re.length===n) return false; }
  fn(MB.feed); mbRender(false);
  if(!await mbMutate(fn,"meibook delete reply")) mbFail();
}
async function mbDelete(id){
  var me=mbMe(), admin=mbAdmin(), p=mbFind(MB.feed,id); if(!p||(p.a!==me&&!admin)) return;
  if(!confirm((p.a===me?"Delete your post":"Delete this post (admin)")+" permanently? It can't be brought back, and posts can't be edited.")) return;
  var imgs=(p.img||[]).slice();
  function fn(o){ var i=-1; (o.posts||[]).forEach(function(x,j){ if(x.id===id&&(x.a===me||admin)) i=j; }); if(i<0) return false; o.posts.splice(i,1); }
  fn(MB.feed); mbRender(false);
  if(!await mbMutate(fn,"meibook delete")){ if(mbFind(MB.feed,id)) return mbFail(); await mbLoad(); mbRender(false); }
  for(var k=0;k<imgs.length;k++){ try{ var g=await chatApiGet(imgs[k]); if(g&&g.sha) await tfetch(CFG.chatApi+imgs[k],{method:"DELETE",headers:chatAuth(),body:JSON.stringify({message:"meibook delete picture",sha:g.sha,branch:(CFG.chatBranch||"main")})},12000); }catch(x){} }
  toastMsg("🗑 Post deleted.");
}
async function mbPickImgs(files){
  files=[].slice.call(files||[]);
  for(var i=0;i<files.length;i++){
    if(MB.imgs.length>=MB_MAXIMG){ toastMsg("Up to "+MB_MAXIMG+" pictures per post."); break; }
    if(!/^image\//.test(files[i].type)) continue;
    try{ MB.imgs.push(await mbShrink(files[i])); }catch(x){ toastMsg("Couldn't read that picture."); }
  }
  mbRender(false);
}
function mbShrink(file){ return new Promise(function(res,rej){ var fr=new FileReader(); fr.onerror=rej; fr.onload=function(){ var im=new Image(); im.onerror=rej; im.onload=function(){
  var out=null, max=1280, q=.82;
  for(var k=0;k<5;k++){ var sc=Math.min(1,max/Math.max(im.width,im.height)), c=document.createElement("canvas"); c.width=Math.max(1,Math.round(im.width*sc)); c.height=Math.max(1,Math.round(im.height*sc));
    var x=c.getContext("2d"); x.fillStyle="#fff"; x.fillRect(0,0,c.width,c.height); x.drawImage(im,0,0,c.width,c.height); out=c.toDataURL("image/jpeg",q); if(out.length<480000) break; max=Math.round(max*.8); q=Math.max(.6,q-.06); }
  res(out); }; im.src=fr.result; }; fr.readAsDataURL(file); }); }

/* ---------- private-profile lock: chains wrap the padlock, loosen, and wrap it again ---------- */
var MB_LOCK_SVG=(function(){
  function links(d,L,cls){ return '<g class="mb-chain '+cls+'" style="--L:'+L+';stroke-dasharray:'+L+';stroke-dashoffset:0" mask="url(#mbM'+cls+')"></g>'; }
  var p1="M4 22 C40 40 60 60 75 72 S112 104 146 116", p2="M146 22 C110 40 90 60 75 72 S38 104 4 116";
  function chain(p,id,delay){ return '<mask id="mbM'+id+'" maskUnits="userSpaceOnUse" x="-10" y="-10" width="170" height="150"><path d="'+p+'" fill="none" stroke="#fff" stroke-width="18" stroke-linecap="round" class="mb-chain '+id+'" style="--L:240;stroke-dasharray:240;stroke-dashoffset:0"/></mask>'+
    '<g mask="url(#mbM'+id+')"><path d="'+p+'" fill="none" stroke="#6b7280" stroke-width="7" stroke-linecap="round" stroke-dasharray="9 6"/><path d="'+p+'" fill="none" stroke="#d1d5db" stroke-width="3" stroke-linecap="round" stroke-dasharray="9 6"/>'+
    '<path d="'+p+'" fill="none" stroke="#9ca3af" stroke-width="3.2" stroke-dasharray="4 11" stroke-dashoffset="-10" stroke-linecap="round"/></g>'; }
  return '<svg viewBox="0 0 150 130" aria-hidden="true">'+
    '<g class="mb-padlock"><path class="mb-shackle" d="M56 64 V46 a19 19 0 0 1 38 0 V64" fill="none" stroke="#7c3aed" stroke-width="9" stroke-linecap="round"/>'+
    '<rect x="44" y="60" width="62" height="50" rx="12" fill="url(#mbLg)"/><rect x="44" y="60" width="62" height="14" rx="7" fill="#fff" opacity=".18"/>'+
    '<circle cx="75" cy="82" r="6.5" fill="#2e1065"/><path d="M72.5 85 h5 l2 12 h-9z" fill="#2e1065"/></g>'+
    '<defs><linearGradient id="mbLg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a78bfa"/><stop offset="1" stop-color="#6d28d9"/></linearGradient></defs>'+
    chain(p1,"c1")+chain(p2,"c2")+'</svg>';
})();

/* ---------- people directory, friends, profile hearts & comments ---------- */
async function mbGetPeople(force){
  if(!force&&MB.people&&Date.now()-MB.peopleT<120000) return MB.people;
  try{ var j=await chatLiveJson(MB_PEOPLE); MB.people=(j&&j.p)||MB.people||{}; MB.peopleT=Date.now(); }catch(e){ MB.people=MB.people||{}; }
  Object.keys(MB.people).forEach(function(k){ var x=MB.people[k]; if(x&&x.n&&!nickMap[k]){ nickMap[k]=x.n; dirHide[k]=!!x.h; } });
  return MB.people;
}
async function mbRegister(){                     // add/refresh me in the search directory (only when my nickname changes)
  var u=curUser; if(!u||!CFG.chatRaw) return; var me=mbMe(), sig=me+"|"+(u.nick||"")+"|"+(u.hideEid?1:0), SK="meinote.portal.mbpeople."+me;
  if(lsraw(SK)===sig) return; var tok=await loadChatToken(); if(!tok) return; var same=false;
  var ok=await chatPutRetry(MB_PEOPLE,function(o){ o.p=o.p||{}; var c=o.p[me]; if(c&&c.n===(u.nick||"")&&!!c.h===!!u.hideEid){ same=true; return false; } o.p[me]={e:String(u.eid),n:u.nick||"",h:u.hideEid?1:0,ts:Date.now()}; MB.people=o.p; },"meibook people");
  if(ok||same) lsSetRaw(SK,sig);
}
async function mbGetFr(force){
  if(!force&&MB.fr&&Date.now()-MB.frT<30000) return MB.fr;
  try{ var j=await chatLiveJson(MB_FR); MB.fr=j||MB.fr||{}; }catch(e){ MB.fr=MB.fr||{}; }
  MB.fr.req=MB.fr.req||{}; MB.fr.fr=MB.fr.fr||{}; MB.frT=Date.now(); return MB.fr;
}
function mbRel(k){ var me=mbMe(), f=MB.fr||{}; k=String(k||"").toLowerCase(); if(k===me) return "self";
  if((f.fr||{})[pairKey(me,k)]) return "friends"; if((f.req||{})[k+">"+me]) return "incoming"; if((f.req||{})[me+">"+k]) return "outgoing"; return "none"; }
function mbIncoming(){ var me=mbMe(), r=(MB.fr&&MB.fr.req)||{}; return Object.keys(r).filter(function(x){ return x.split(">")[1]===me; }).map(function(x){ return x.split(">")[0]; }); }
function mbFriends(){ var me=mbMe(), f=(MB.fr&&MB.fr.fr)||{}; return Object.keys(f).map(function(x){ var p=x.split("__"); return p[0]===me?p[1]:(p[1]===me?p[0]:null); }).filter(Boolean); }
function mbOutgoing(){ var me=mbMe(), r=(MB.fr&&MB.fr.req)||{}; return Object.keys(r).filter(function(x){ return x.split(">")[0]===me; }).map(function(x){ return x.split(">")[1]; }); }
function mbFrBtns(k){
  var r=mbRel(k), K=esc(k);
  if(r==="self") return "";
  if(r==="friends") return '<button type="button" class="mb-btn pri" data-act="msg" data-k="'+K+'">💬 Message</button><button type="button" class="mb-btn ghost" data-act="fr" data-f="unfriend" data-k="'+K+'" title="Unfriend">✓ Friends</button>';
  if(r==="incoming") return '<button type="button" class="mb-btn pri" data-act="fr" data-f="accept" data-k="'+K+'">✓ Accept</button><button type="button" class="mb-btn ghost" data-act="fr" data-f="decline" data-k="'+K+'">Decline</button>';
  if(r==="outgoing") return '<button type="button" class="mb-btn ghost" data-act="fr" data-f="cancel" data-k="'+K+'" title="Cancel request">⏳ Requested</button>';
  return '<button type="button" class="mb-btn pri" data-act="fr" data-f="add" data-k="'+K+'">➕ Add friend</button>';
}
async function mbFriendAct(k,act){
  k=String(k||"").toLowerCase(); var me=mbMe(); if(!k||k===me) return; var pk=pairKey(me,k), nm=mbNick(k);
  if(act==="unfriend"&&!confirm("Unfriend "+nm+"? You won't be able to message each other until you're friends again.")) return;
  var tok=await loadChatToken(); if(!tok){ toastMsg("meiBook needs messaging turned on — ask your admin."); return; }
  var result="";
  function fn(o){ o.req=o.req||{}; o.fr=o.fr||{};
    if(act==="add"){ if(o.fr[pk]){ result="friends"; return false; } if(o.req[k+">"+me]){ delete o.req[k+">"+me]; o.fr[pk]=Date.now(); result="friends"; } else { o.req[me+">"+k]=Date.now(); result="sent"; } }
    else if(act==="accept"){ if(!o.req[k+">"+me]&&!o.fr[pk]){ result="gone"; return false; } delete o.req[k+">"+me]; o.fr[pk]=o.fr[pk]||Date.now(); result="friends"; }
    else if(act==="decline"){ delete o.req[k+">"+me]; }
    else if(act==="cancel"){ delete o.req[me+">"+k]; }
    else if(act==="unfriend"){ delete o.fr[pk]; delete o.req[me+">"+k]; delete o.req[k+">"+me]; } }
  await mbGetFr(); var local=JSON.parse(JSON.stringify(MB.fr)); fn(local); MB.fr=local; mbRender(false); mbBadge();
  var saved=null, ok=await chatPutRetry(MB_FR,function(o){ if(fn(o)===false) return false; saved=o; },"meibook friends");
  if(ok&&saved){ MB.fr=saved; MB.frT=Date.now(); try{ chatLiveSet(MB_FR,saved); }catch(e){} }
  else { await mbGetFr(true); }
  mbRender(false); mbBadge();
  if(result==="friends") toastMsg("🤝 You and "+nm+" are now friends on meiBook."); else if(result==="sent"&&ok) toastMsg("➕ Friend request sent to "+nm+".");
  else if(result==="gone") toastMsg("That friend request was cancelled."); else if(!ok&&result!=="friends") toastMsg("Couldn't save that — try again.");
}
async function mbSocPath(k){ return "mb/p/"+(await chatHash("mbprof:"+String(k).toLowerCase()))+".json"; }
async function mbGetSoc(k,force){
  if(!force&&MB.soc[k]&&Date.now()-(MB.socT[k]||0)<60000) return MB.soc[k];
  try{ MB.soc[k]=(await chatLiveJson(await mbSocPath(k)))||{}; MB.socT[k]=Date.now(); }catch(e){ MB.soc[k]=MB.soc[k]||{}; }
  return MB.soc[k];
}
async function mbSocMutate(k,fn,msg){
  var tok=await loadChatToken(); if(!tok){ toastMsg("meiBook needs messaging turned on — ask your admin."); return false; }
  var local=JSON.parse(JSON.stringify(MB.soc[k]||{})); if(fn(local)===false) return false; MB.soc[k]=local; mbRender(false);
  var path=await mbSocPath(k), saved=null, ok=await chatPutRetry(path,function(o){ if(fn(o)===false) return false; saved=o; },msg);
  if(ok&&saved){ MB.soc[k]=JSON.parse(JSON.stringify(saved)); MB.socT[k]=Date.now(); try{ chatLiveSet(path,saved); }catch(e){} }
  else { await mbGetSoc(k,true); toastMsg("Couldn't save that — try again."); }
  mbRender(false); return ok;
}
function mbHeart(k){ var me=mbMe(); if(!k||k===me) return; var want=!((MB.soc[k]||{}).h||{})[me], ts=Date.now();
  mbSocMutate(k,function(o){ o.h=o.h||{}; if(want) o.h[me]=ts; else delete o.h[me]; },"meibook heart"); }
async function mbComment(k){
  var me=mbMe(), txt=(MB.cdraft[k]||"").trim().slice(0,MB_MAXCMT); if(!k||k===me||!txt) return; var ts=Date.now();
  var ok=await mbSocMutate(k,function(o){ o.c=o.c||{}; o.c[me]={t:txt,ts:ts}; },"meibook profile comment");
  if(ok){ MB.cdraft[k]=""; mbRender(false); toastMsg("💬 Comment saved on "+mbNick(k)+"'s profile."); }
}
function mbDelComment(k,c){ var me=mbMe(); if(!(c===me||k===me||mbAdmin())) return; if(!confirm("Delete this profile comment?")) return;
  mbSocMutate(k,function(o){ if(!o.c||!o.c[c]) return false; delete o.c[c]; },"meibook delete profile comment"); }
function mbCommentsHtml(k,self,admin){
  var me=mbMe(), c=(MB.soc[k]||{}).c||{}, keys=Object.keys(c).sort(function(a,b){ return (c[b].ts||0)-(c[a].ts||0); }), mine=c[me];
  var h='<div class="mb-card mb-pc"><div class="mb-sec">💬 Profile comments <span>'+keys.length+'</span></div>';
  h+=keys.length?keys.map(function(ce){ var x=c[ce], can=(ce===me||self||admin);
    return '<div class="mb-rrow"><span data-eid="'+esc(ce)+'">'+avatarHtml(ce,32)+'</span><div style="min-width:0"><div class="mb-bub"><span class="mb-name" data-eid="'+esc(ce)+'">'+mbName(ce)+'</span><div>'+mbText(x.t||"")+'</div></div>'+
      '<div class="mb-rmeta"><span title="'+esc(new Date(x.ts).toLocaleString())+'">'+mbAgo(x.ts)+'</span>'+(can?'<button type="button" data-act="cdel" data-k="'+esc(k)+'" data-c="'+esc(ce)+'">Delete</button>':'')+'</div></div></div>'; }).join("")
    :'<div class="mb-count" style="font-size:13px">'+(self?'No comments on your profile yet.':'No comments yet. Be the first!')+'</div>';
  if(!self){ var dv=MB.cdraft[k]!==undefined?MB.cdraft[k]:""; h+='<div class="mb-rin">'+avatarHtml(me,28)+'<input type="text" id="mbCmt" maxlength="'+MB_MAXCMT+'" placeholder="'+(mine?'Update your comment…':'Leave a comment for '+esc(mbNick(k))+'…')+'" value="'+esc(dv)+'"><button type="button" data-act="cmt" data-k="'+esc(k)+'">'+(mine?'Update':'Post')+'</button></div>'+
    '<div class="mb-count">One comment per person'+(mine?'. Posting again replaces yours.':'.')+'</div>'; }
  return h+'</div>';
}
function mbPersonRow(k){
  var P=(MB.people||{})[k]||{}, r=mbRel(k), lab={friends:"🤝 Friends",incoming:"Wants to be your friend",outgoing:"Request sent"}[r]||"";
  var sub=[]; if(!P.h) sub.push("EID "+esc(P.e||k)); if(lab) sub.push(lab);
  return '<div class="mb-prow"><span data-eid="'+esc(k)+'">'+avatarHtml(k,40)+'</span><div class="grow"><span class="mb-name" data-eid="'+esc(k)+'">'+mbName(k)+'</span><div class="mb-meta">'+sub.join(" · ")+'</div></div><div class="acts">'+mbFrBtns(k)+'</div></div>';
}
function mbPeopleHtml(){
  if(!MB.people||!MB.fr){ Promise.all([mbGetPeople(),mbGetFr()]).then(function(){ if(MB.tab==="people"&&!MB.viewEid) mbRender(false); }); }
  var me=mbMe(), P=MB.people||{}, q=(MB.q||"").trim().toLowerCase();
  var h='<div class="mb-card mb-search"><div><input type="text" id="mbQ" placeholder="Search by EID or nickname…" value="'+esc(MB.q||"")+'" autocomplete="off"></div></div>';
  if(q){
    var seen={}, res=Object.keys(P).concat(mbFriends(),mbIncoming()).filter(function(k){ if(seen[k]||k===me) return false; seen[k]=1;
      var x=P[k]||{}, n=(x.n||nickMap[k]||"").toLowerCase(); return (x.h?k===q:k.indexOf(q)===0)||(n&&n.indexOf(q)>=0); });
    res.sort(function(a,b){ function sc(k){ var n=((P[k]||{}).n||nickMap[k]||"").toLowerCase(); return (k===q||n===q)?0:(n.indexOf(q)===0||k.indexOf(q)===0)?1:2; } return sc(a)-sc(b); });
    h+='<div class="mb-card">'+(res.length?res.slice(0,30).map(mbPersonRow).join(""):'<div class="mb-empty" style="padding:22px">No one matches “'+esc(MB.q.trim())+'”.</div>')+
      (/^[a-z0-9]{4,}$/.test(q)&&!P[q]&&q!==me?'<div class="mb-prow"><span>🔎</span><div class="grow">Look up EID <b>'+esc(q)+'</b></div><div class="acts"><button type="button" class="mb-btn" data-act="lookup" data-k="'+esc(q)+'">Open profile</button></div></div>':'')+'</div>';
    return h;
  }
  var inc=mbIncoming(), fr=mbFriends(), out=mbOutgoing();
  if(inc.length) h+='<div class="mb-sec">Friend requests <span>'+inc.length+'</span></div><div class="mb-card">'+inc.map(mbPersonRow).join("")+'</div>';
  h+='<div class="mb-sec">Your friends <span>'+fr.length+'</span></div>'+(fr.length?'<div class="mb-card">'+fr.sort(function(a,b){ return mbNick(a).localeCompare(mbNick(b)); }).map(mbPersonRow).join("")+'</div>'
    :'<div class="mb-card mb-empty"><b>🤝</b>No friends yet. Search for a teammate by EID or nickname to add them. You can only message people who are your meiBook friends.</div>');
  if(out.length) h+='<div class="mb-sec">Requests you sent <span>'+out.length+'</span></div><div class="mb-card">'+out.map(mbPersonRow).join("")+'</div>';
  return h;
}
/* messaging is for meiBook friends only; admins are exempt from every meiBook restriction */
async function mbCanChat(to){ var me=mbMe(), k=String(to||"").toLowerCase(); if(!k) return false;
  if(mbAdmin()||isSuper(k)) return true; await mbGetFr(true); return mbRel(k)==="friends"; }
async function mbResolveChat(q){
  q=String(q||"").trim(); if(!q) return q; var lq=q.toLowerCase(); await mbGetPeople(); var P=MB.people||{};
  if(P[lq]||/^\d+$/.test(q)) return q;
  var ks=Object.keys(P).concat(Object.keys(nickMap||{})), seen={}, exact=[], pre=[];
  ks.forEach(function(k){ if(seen[k]) return; seen[k]=1; var n=((P[k]||{}).n||nickMap[k]||"").toLowerCase(); if(!n) return; if(n===lq) exact.push(k); else if(n.indexOf(lq)===0) pre.push(k); });
  var hit=exact.length===1?exact[0]:(exact.length?null:(pre.length===1?pre[0]:null)); return hit?((P[hit]&&P[hit].e)||hit):q;
}

/* ---------- badge & background refresh ---------- */
function mbBadge(){
  var me=mbMe(), seen=mbSeen(), n=((MB.feed&&MB.feed.posts)||[]).filter(function(p){ return p.ts>seen&&p.a!==me; }).length+mbIncoming().length, showing=MB.open&&!MB.min;
  var rd=$("mbReqDot"); if(rd) rd.hidden=!mbIncoming().length;
  [$("meiBook"),$("mbPill")].forEach(function(b){ if(!b) return; var d=b.querySelector(".mbdot"); if(d){ d.hidden=!n||showing; d.textContent=n>9?"9+":String(n); } });
}
function mbMarkSeen(){ var mx=((MB.feed&&MB.feed.posts)||[]).reduce(function(m,p){ return Math.max(m,p.ts||0); },mbSeen()); lsSetRaw("meinote.portal.mbseen."+mbMe(),String(mx)); mbBadge(); }
async function mbTick(){
  if(!curUser||$("screen-mei").hidden) return;
  var showing=MB.open&&!MB.min;
  if(!showing&&Date.now()-MB.lastBg<240000) return;          // closed: peek for new posts every ~4 minutes
  MB.lastBg=Date.now(); var before=MB.sig;
  var frBefore=JSON.stringify((MB.fr&&MB.fr.req)||{})+JSON.stringify((MB.fr&&MB.fr.fr)||{});
  await mbLoad(); try{ await mbGetFr(true); }catch(e){}
  var now=(MB.feed&&MB.feed.u||0)+":"+((MB.feed&&MB.feed.posts)||[]).length;
  if(JSON.stringify((MB.fr&&MB.fr.req)||{})+JSON.stringify((MB.fr&&MB.fr.fr)||{})!==frBefore) before="";
  if(showing){ if(now!==before&&!MB.busy) mbRender(false); mbMarkSeen(); } else mbBadge();
}
function mbStart(){
  try{ mbInstallButton(); mbBuild(); }catch(e){}
  try{ var ce=$("chatNewEid"); ce.placeholder="Friend's EID or nickname…"; ce.removeAttribute("inputmode"); }catch(e){}
  setTimeout(function(){ mbRegister().catch(function(){}); },3000);
  if(!MB.cd) MB.cd=setInterval(function(){ if(!MB.open||MB.min||MB.ptype!=="tots") return; var el=$("mbHint"); if(!el) return; var w=mbTotsWait();
    if(w>0) el.textContent="⏳ You can post Random Tots once every 15 minutes. Your next one is ready in "+mbMMSS(w)+". Replies are unlimited.";
    else if(el.classList.contains("warn")) mbRender(false); },1000);
  if(!MB.timer){ MB.timer=setInterval(function(){ mbTick().catch(function(){}); },45000); }
  setTimeout(function(){ MB.lastBg=0; mbTick().catch(function(){}); },5000);
}
(function(){
  var _om=openMei; openMei=function(){ var r=_om.apply(this,arguments); try{ mbStart(); }catch(e){} return r; };
  var _sn=setNickname; setNickname=function(){ var r=_sn.apply(this,arguments); try{ mbRegister(); }catch(e){} return r; };
  var _pr=profRefresh; profRefresh=function(){ _pr.apply(this,arguments); if(MB.open&&!MB.min&&!MB.busy){ clearTimeout(MB._pt); MB._pt=setTimeout(function(){ mbRender(false); },300); } };
  try{ $("meiLogout").addEventListener("click",function(){ mbClose(); MB.feed=null; MB.draft=""; MB.rdraft={}; MB.imgs=[]; MB.viewEid=null; MB.prof={}; MB.profT={}; MB.fr=null; MB.soc={}; MB.socT={}; MB.ptype=null; MB.q=""; MB.cdraft={}; }); }catch(e){}
  window.addEventListener("message",function(e){ var d=e&&e.data; if(d&&d.type==="meinote-open-meibook"){ if(MB.open&&!MB.min) mbMinimize(); else mbOpen(); } });
})();
/* ===== MEIBOOK END ===== */

})();

})();
