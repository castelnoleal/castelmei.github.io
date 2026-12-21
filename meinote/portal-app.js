/* MEINOTE_PORTAL_APP */
(function(){
try{var _s=document.createElement('style');_s.textContent="\n:root{--ink:#0f172a;--ink2:#334155;--muted:#64748b;--line:#e2e8f0;--line2:#cbd5e1;--soft:#f1f5f9;--blue:#1d4ed8;--blue2:#2563eb;--bluedk:#1e3a8a;--red:#dc2626;--green:#15803d}\n*{box-sizing:border-box}\nhtml,body{height:100%}\nbody{margin:0;font:15px/1.6 Inter,\"Segoe UI\",system-ui,sans-serif;color:var(--ink);background:linear-gradient(135deg,#0f172a,#1e3a8a)}\nbutton,input,select{font:inherit}\nbutton{cursor:pointer;border:0;border-radius:12px;font-weight:600}\n[hidden]{display:none!important}\n.wrap{min-height:100%;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) max(16px,env(safe-area-inset-right)) max(16px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left))}\n.card{background:#fff;border-radius:22px;max-width:420px;width:100%;box-shadow:0 30px 70px rgba(0,0,0,.45);overflow:hidden}\n.card.admwide{max-width:960px}\n.adm-grid{display:grid;grid-template-columns:1fr 1fr;gap:0 24px;align-items:start}\n@media(max-width:760px){.adm-grid{grid-template-columns:1fr;gap:0}}\n.annrow{display:flex;gap:8px;align-items:flex-start;border:1px solid var(--line);border-radius:12px;padding:8px 10px;margin-bottom:6px}\n.annrow .m{flex:1;min-width:0;font-size:13px;color:var(--ink2);white-space:pre-wrap;word-break:break-word}\n.annrow .mt{display:block;color:var(--muted);font-size:11px;margin-top:2px}\n.annrow .btn,.acrow .btn{width:auto;flex:0 0 auto;margin-top:0}\n.acrow{display:flex;gap:6px;align-items:center;margin-bottom:6px}\n.settings{margin-top:14px;border:1px solid var(--line);border-radius:12px;background:var(--soft);padding:0 12px}\n.settings>summary{cursor:pointer;list-style:none;padding:11px 2px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:.06em;color:var(--muted)}\n.settings>summary::-webkit-details-marker{display:none}\n.settings>summary::before{content:\"\\2699  \"}\n.settings[open]{padding-bottom:12px}\n/* account cards (admin dashboard) */\n.acc{border:1px solid var(--line);border-radius:12px;background:var(--soft,#f8fafc);padding:10px 12px;margin-bottom:8px}\n.acc-h{display:flex;align-items:center;gap:8px;flex-wrap:wrap}\n.acc-dot{width:9px;height:9px;border-radius:50%;flex:0 0 auto;box-shadow:0 0 0 2px #fff}\n.acc-eid{font-weight:700;font-size:13px}\n.acc-nick{color:var(--muted);font-size:12px}\n.acc-role{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:#7c3aed;border:1px solid #ddd6fe;background:#f5f3ff;border-radius:6px;padding:1px 6px}\n.acc-role.super{color:#b91c1c;border-color:#fecaca;background:#fef2f2}\n.acc-badge{margin-left:auto;font-size:11px;color:var(--muted);white-space:nowrap}\n.acc-a{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin-top:9px}\n.acc-a .acd{flex:1;min-width:130px;padding:6px}\n.acc-ver{font-size:12px;color:var(--muted);flex:1}\n.btn.mini{width:auto;padding:5px 10px;font-size:12px;margin:0}\n.btn.mini.danger{color:var(--red)}\n.btn.mini.on{background:#dcfce7;color:#15803d;border-color:#86efac}\n#clThreadTitle span{font-weight:700}\n.top{background:linear-gradient(135deg,var(--bluedk),var(--blue2));color:#fff;padding:22px 24px}\n.top h1{margin:0;font-size:22px;font-weight:600;letter-spacing:.14em}\n.top h1 b{color:#93c5fd}\n.top p{margin:4px 0 0;color:#bfdbfe;font-size:12.5px}\n.body{padding:20px 24px 24px}\n.tabs{display:flex;gap:4px;background:var(--soft);border-radius:12px;padding:4px;margin-bottom:16px}\n.tabs button{flex:1;background:none;color:var(--ink2);padding:8px;border-radius:9px}\n.tabs button.on{background:#fff;color:var(--blue);box-shadow:0 1px 3px rgba(15,23,42,.12)}\nlabel{display:block;font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;color:var(--muted);margin:12px 0 4px}\ninput,select{width:100%;background:#f8fafc;border:1px solid var(--line2);border-radius:12px;padding:10px 12px;color:var(--ink)}\ninput:focus,select:focus{outline:none;box-shadow:0 0 0 4px rgba(37,99,235,.18)}\n.btn{width:100%;background:var(--blue);color:#fff;padding:11px;margin-top:16px}\n.btn:hover{background:var(--bluedk)}\n.btn.sec{background:var(--soft);color:var(--ink);border:1px solid var(--line2)}\n.btn.sec:hover{background:var(--line)}\n.btn.grn{background:var(--green)}\n.msg{font-size:13px;min-height:18px;margin-top:10px}\n.msg.err{color:var(--red)}.msg.ok{color:var(--green)}\n.link{display:block;text-align:center;margin-top:14px;font-size:12.5px;color:var(--muted);cursor:pointer;background:none;width:100%}\n.link:hover{color:var(--blue)}\n.hint{font-size:12px;color:var(--muted);margin-top:4px}\n.adm textarea{width:100%;min-height:64px;background:#f8fafc;border:1px solid var(--line2);border-radius:12px;padding:10px 12px;font:inherit;resize:vertical}\n.chk{display:flex;align-items:center;gap:8px;margin-top:14px;font-size:13.5px;color:var(--ink2)}\n.chk input{width:16px;height:16px}\n.rowbtns{display:flex;gap:8px;margin-top:16px}\n.rowbtns .btn{margin-top:0}\n/* mei fullscreen */\n#screen-mei{position:fixed;inset:0;z-index:40;display:flex;flex-direction:column;background:#0f172a}\n.meibar{display:flex;align-items:center;gap:12px;padding:8px 14px;background:linear-gradient(135deg,var(--bluedk),var(--blue2));color:#fff;flex:0 0 auto}\n.meibar b{font-weight:600;letter-spacing:.08em}\n.meibar .who{font-size:12px;color:#bfdbfe}\n.meibar .sp{flex:1}\n.meibar button{background:rgba(255,255,255,.14);color:#fff;padding:6px 12px;font-size:13px}\n.meibar button:hover{background:rgba(255,255,255,.26)}\n#meiFrame{flex:1;border:0;width:100%;background:#fff}\n/* announcement toasts (over everything) */\n#toasts{position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483000;display:flex;flex-direction:column;gap:8px;width:min(420px,calc(100% - 24px));pointer-events:none}\n.toast{pointer-events:auto;background:#fff;color:var(--ink);border-left:5px solid var(--blue);border-radius:14px;box-shadow:0 18px 45px rgba(0,0,0,.35);padding:12px 34px 12px 14px;position:relative;animation:tin .25s ease}\n.toast b{display:block;font-size:11px;letter-spacing:.04em;text-transform:uppercase;color:var(--blue);margin-bottom:3px}\n.toast .x{position:absolute;top:6px;right:9px;background:none;border:0;color:#94a3b8;font-size:17px;cursor:pointer}\n@keyframes tin{from{transform:translateY(-10px);opacity:0}to{transform:none;opacity:1}}\n/* messages (hidden chat) */\n#chatEmojiPop{position:absolute;bottom:calc(100% + 6px);left:8px;z-index:5;background:#fff;border:1px solid var(--line);border-radius:14px;box-shadow:0 14px 40px rgba(15,23,42,.25);padding:8px;width:min(310px,80vw)}\n#chatEmojiPop[hidden]{display:none}\n#chatEmojiPop .et{display:flex;gap:4px;margin-bottom:6px;border-bottom:1px solid var(--line);padding-bottom:6px}\n#chatEmojiPop .et button{border:0;background:none;font-size:17px;padding:3px 6px;border-radius:7px;cursor:pointer}#chatEmojiPop .et button.on{background:var(--soft)}\n#chatEmojiPop .eg{display:grid;grid-template-columns:repeat(8,1fr);gap:2px;max-height:190px;overflow:auto}\n#chatEmojiPop .eg button{border:0;background:none;font-size:21px;padding:4px 0;border-radius:8px;cursor:pointer}#chatEmojiPop .eg button:hover{background:var(--soft)}\n.bgv{color:var(--muted);font-weight:500;margin-left:4px}\n#screen-bg input[type=range]{width:100%;accent-color:var(--blue2)}\n.bgprev{position:relative;aspect-ratio:16/10;border-radius:14px;overflow:hidden;background:#f8fafc;border:1px solid var(--line);box-shadow:inset 0 0 0 1px rgba(15,23,42,.04)}\n.bgprev .pv-h{position:absolute;left:0;right:0;top:0;height:15%;background:linear-gradient(135deg,#0f172a,#2563eb)}\n.bgprev .pv-l{position:absolute;left:4%;top:21%;width:52%;bottom:6%;display:flex;flex-direction:column;gap:6%}\n.bgprev .pv-r{position:absolute;right:4%;top:21%;width:34%;bottom:6%;display:flex;flex-direction:column;gap:6%}\n.bgprev i{display:block;height:9%;border-radius:6px;background:#e2e8f0}.bgprev i.tall{flex:1}.bgprev b{display:block;height:9%;border-radius:6px;background:#2563eb}\n.bglayer{position:absolute;inset:0;pointer-events:none;background-repeat:no-repeat}\n#chatLogPanel,#fbPanel{position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px}\n.fbitem{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin-bottom:8px;background:var(--soft)}\n.fbitem.done{opacity:.55}\n.fbitem .fbh{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:5px}\n.fbcat{font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.04em;padding:2px 7px;border-radius:999px;background:#e0edff;color:var(--blue2)}\n.fbcat.fix{background:#fee2e2;color:#b91c1c}.fbcat.feature{background:#dcfce7;color:#15803d}.fbcat.reco{background:#fef3c7;color:#92400e}\n.fbitem .fbtxt{font-size:14px;color:var(--ink);white-space:pre-wrap;word-break:break-word}\n.fbitem .fbmeta{font-size:11px;color:var(--muted)}\n.fbitem .fba{display:flex;gap:6px;margin-top:8px}\n/* Messages: a medium floating window (not a full-screen overlay), with a people list on the side for quick switching */\n#chatPanel{position:fixed;inset:auto 16px 16px auto;z-index:2147483600;background:none;display:block;padding:0}\n#chatPanel .chatcard{width:min(760px,94vw);height:min(560px,82vh)}\n.chat2{flex-direction:row}\n.chatside{display:flex;flex-direction:column;width:208px;flex:0 0 208px;border-right:1px solid var(--line);min-height:0}\n.chatside .chatconvos{max-height:none;flex:1;border-bottom:0}\n.chatmain{display:flex;flex-direction:column;flex:1;min-width:0;min-height:0}\n#chatThreadWrap:not([hidden]) + #chatEmpty{display:none}\n@media(max-width:600px){ #chatPanel{inset:8px} #chatPanel .chatcard{width:auto;height:auto} .chat2{flex-direction:column} .chatside{width:auto;flex:0 0 auto;border-right:0;border-bottom:1px solid var(--line)} .chatside .chatconvos{max-height:30vh} }\n.chatcard{background:#fff;border-radius:18px;width:min(560px,100%);max-height:86vh;display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 70px rgba(0,0,0,.5)}\n.chathead{display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,var(--bluedk),var(--blue2));color:#fff;padding:12px 16px}\n.chathead b{font-size:15px;flex:1;letter-spacing:.04em}\n.chathead .x{background:rgba(255,255,255,.18);color:#fff;border-radius:9px;padding:3px 11px;font-size:17px;line-height:1}\n.chatbody{display:flex;flex-direction:column;min-height:0;flex:1}\n.chatnew{display:flex;gap:8px;padding:10px 14px;border-bottom:1px solid var(--line)}\n.chatnew input{flex:1}\n.chatnew button,.chatsend button{flex:0 0 auto;width:auto;margin:0}\n.chatconvos{max-height:130px;overflow:auto;padding:6px 10px;border-bottom:1px solid var(--line)}\n.convo{display:block;width:100%;text-align:left;background:var(--soft);color:var(--ink);border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin:4px 0;font-weight:600;font-size:13px}\n.convo.on{background:#e0edff;border-color:var(--blue2)}\n.convo .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:var(--red);margin-left:6px;vertical-align:middle}\n.chatmsgs{flex:1;overflow:auto;padding:12px 14px;display:flex;flex-direction:column;gap:6px;background:#f8fafc;min-height:140px}\n.bub{max-width:78%;padding:8px 11px;border-radius:14px;font-size:14px;line-height:1.4;word-break:break-word;white-space:pre-wrap}\n.bub i{display:block;font-size:10px;opacity:.6;font-style:normal;margin-top:3px}\n.bub.me{align-self:flex-end;background:var(--blue2);color:#fff;border-bottom-right-radius:4px}\n.bub.them{align-self:flex-start;background:#fff;border:1px solid var(--line);border-bottom-left-radius:4px}\n.chatsend{display:flex;gap:8px;padding:10px 14px;border-top:1px solid var(--line)}\n.chatsend input{flex:1}\n.logmsg{border:1px solid var(--line);border-radius:10px;padding:8px 10px;margin-bottom:6px;font-size:13px;color:var(--ink2);white-space:pre-wrap;word-break:break-word}\n.logmsg b{color:var(--ink)}.logmsg i{font-style:normal;color:var(--muted);font-size:11px}\n";document.head.appendChild(_s);}catch(e){}
var _a=document.getElementById('app'); if(_a){ _a.innerHTML="<div class=\"wrap\" id=\"wrap\">\n\n  <!-- ===== AUTH ===== -->\n  <div class=\"card\" id=\"screen-auth\">\n    <div class=\"top\"><h1><b>Mei</b>Note</h1><p>Sign in to open your MeiNote</p></div>\n    <div class=\"body\">\n      <div class=\"tabs\"><button id=\"tabLogin\" class=\"on\">Log in</button><button id=\"tabReg\">Create account</button></div>\n\n      <div id=\"paneLogin\">\n        <label for=\"liEid\">EID</label><input id=\"liEid\" autocomplete=\"username\" placeholder=\"Your EID\">\n        <label for=\"liPw\">Password</label><input id=\"liPw\" type=\"password\" autocomplete=\"current-password\">\n        <button class=\"btn\" id=\"btnLogin\">Log in</button>\n        <p class=\"msg\" id=\"liMsg\"></p>\n        <p style=\"margin:6px 0 0;text-align:center\"><a href=\"#\" id=\"liForgot\" style=\"font-size:13px;color:var(--blue2);font-weight:600\">Forgot password?</a></p>\n        <div id=\"liForgotBox\" hidden style=\"margin-top:10px;padding:12px;border:1px solid var(--line);border-radius:12px;background:var(--soft);font-size:13px\"></div>\n        <button class=\"link\" id=\"toAdmin\">Admin access</button>\n        <div id=\"buildTag\" style=\"text-align:center;margin-top:10px;opacity:.55;font-size:10px;letter-spacing:.03em\"></div>\n      </div>\n\n      <div id=\"paneReg\" hidden>\n        <label for=\"rgEid\">EID (your username)</label><input id=\"rgEid\" placeholder=\"Your EID\"><div class=\"hint\">Use your EID. This is your username.</div>\n        <label for=\"rgSched\">Your schedule</label>\n        <select id=\"rgSched\">\n          <option value=\"openers\">Openers \u00b7 09:00 \u2013 18:30</option>\n          <option value=\"midshift\">Midshift \u00b7 10:00 \u2013 19:30</option>\n          <option value=\"closers\">Closers \u00b7 11:30 \u2013 21:00</option>\n        </select>\n        <div class=\"hint\">This is set once. It decides which MeiNote opens for you.</div>\n        <label for=\"rgPw\">Create a password</label><input id=\"rgPw\" type=\"password\" autocomplete=\"new-password\">\n        <label for=\"rgPw2\">Repeat password</label><input id=\"rgPw2\" type=\"password\" autocomplete=\"new-password\">\n        <button class=\"btn\" id=\"btnReg\">Create account</button>\n        <p class=\"msg\" id=\"rgMsg\"></p>\n      </div>\n\n      <div id=\"paneAdmin\" hidden>\n        <label for=\"adKey\">Admin key</label><input id=\"adKey\" type=\"password\" placeholder=\"Secret admin key\">\n        <button class=\"btn\" id=\"btnAdmin\">Log in as admin</button>\n        <p class=\"msg\" id=\"adMsg\"></p>\n        <button class=\"link\" id=\"backFromAdmin\">\u2190 Back to agent login</button>\n      </div>\n    </div>\n  </div>\n\n  <!-- ===== ADMIN PANEL ===== -->\n  <div class=\"card adm admwide\" id=\"screen-adminpanel\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Admin</h1><p>Announcements &amp; settings</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n\n      <div>\n        <label for=\"apSendTxt\">Send an announcement to all MeiNote users</label>\n        <textarea id=\"apSendTxt\" placeholder=\"Type the announcement\u2026\"></textarea>\n        <div class=\"adm-grid\">\n          <div><label for=\"apSendSched\">Who sees it</label>\n            <select id=\"apSendSched\"><option value=\"all\">Everyone</option><option value=\"openers\">Openers only</option><option value=\"midshift\">Midshift only</option><option value=\"closers\">Closers only</option></select></div>\n          <div><label for=\"apSendDur\">Show for</label>\n            <select id=\"apSendDur\"><option value=\"20\">20 seconds</option><option value=\"60\">1 minute</option><option value=\"300\">5 minutes</option><option value=\"1800\">30 minutes</option><option value=\"0\">Until I remove it</option></select></div>\n        </div>\n        <label class=\"chk\"><input type=\"checkbox\" id=\"apSendClose\" checked> Agents can close it</label>\n        <button class=\"btn\" id=\"apSend\">Send announcement now</button>\n        <p class=\"msg\" id=\"apSendMsg\"></p>\n        <label style=\"margin-top:12px\">Current announcements <span id=\"apAnnCount\" style=\"color:var(--muted);font-weight:500\"></span></label>\n        <div id=\"apAnnList\" style=\"max-height:30vh;overflow:auto\"></div>\n      </div>\n\n      <div>\n        <div class=\"rowbtns\"><button class=\"btn\" id=\"apAccounts\">Accounts &amp; access</button><button class=\"btn sec\" id=\"apChatLog\">Message log</button><button class=\"btn sec\" id=\"apFeedback\">Feedback <span id=\"apFbCount\" style=\"color:var(--muted);font-weight:500\"></span></button><button class=\"btn sec\" id=\"apBg\">Backgrounds</button></div>\n        <div class=\"rowbtns\"><button class=\"btn sec\" id=\"apMei\" hidden>\u2190 Back to MeiNote</button><button class=\"btn sec\" id=\"apLogout\">Log out</button></div>\n        <details class=\"settings\">\n          <summary>Settings</summary>\n          <label for=\"apToken\">Passcode \u2014 entered once, lets this computer send announcements and save changes (it stays here, never handed out)</label><input id=\"apToken\" type=\"password\" placeholder=\"Your passcode\">\n          <label for=\"apReg\" class=\"chk\"><input type=\"checkbox\" id=\"apReg\"> Allow agents to create new accounts</label>\n          <label for=\"apKey\">Change admin key (optional)</label><input id=\"apKey\" type=\"password\" placeholder=\"Leave blank to keep current\">\n          <label for=\"apRaw\">Update source</label><input id=\"apRaw\" placeholder=\"https://\u2026\">\n          <label for=\"apChatToken\">Chat passcode \u2014 turns on agent-to-agent messaging (one time)</label><input id=\"apChatToken\" type=\"password\" placeholder=\"Chat passcode\">\n          <button class=\"btn sec\" id=\"apChatEnable\">Enable messaging for everyone</button>\n          <div class=\"rowbtns\"><button class=\"btn sec\" id=\"apSave\">Save on this computer</button><button class=\"btn grn\" id=\"apExport\">Export portal \u25be</button></div>\n          <p class=\"msg\" id=\"apMsg\"></p>\n        </details>\n      </div>\n\n    </div></div>\n  </div>\n\n  <!-- ===== ACCOUNTS & ACCESS ===== -->\n  <div class=\"card adm admwide\" id=\"screen-accounts\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Accounts</h1><p>Who can access, their version, password resets</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n      <div>\n        <label>Registered / authorized EIDs <span id=\"acCount\" style=\"color:var(--muted);font-weight:500\"></span></label>\n        <input id=\"acSearch\" placeholder=\"Search EID or nickname\u2026\" style=\"margin-bottom:8px\">\n        <label class=\"chk\" style=\"margin:0 0 8px\"><input type=\"checkbox\" id=\"acChatOnly\"> Show only accounts with chat active</label>\n        <div id=\"acList\" style=\"max-height:52vh;overflow:auto\"></div>\n      </div>\n      <div>\n        <div id=\"acAdminCtrls\">\n          <label class=\"chk\"><input type=\"checkbox\" id=\"acMode\"> Only allow the EIDs listed (otherwise anyone can sign up)</label>\n          <label for=\"acNewEid\" style=\"margin-top:12px\">Add an EID</label>\n          <input id=\"acNewEid\" placeholder=\"EID\">\n          <label for=\"acNewDesign\">Version for this EID</label>\n          <select id=\"acNewDesign\"></select>\n          <button class=\"btn sec\" id=\"acAdd\">Add to list</button>\n        </div>\n        <div class=\"rowbtns\"><button class=\"btn grn\" id=\"acSave\">Save</button><button class=\"btn sec\" id=\"acBack\">\u2190 Back</button></div>\n        <p class=\"msg\" id=\"acMsg\"></p>\n        <p class=\"hint\" id=\"acHint\">Reset sends that agent to \u201ccreate a new password\u201d next login. Changes reach agents on their own within seconds.</p>\n      </div>\n    </div></div>\n  </div>\n\n  <div class=\"card adm admwide\" id=\"screen-bg\" hidden>\n    <div class=\"top\"><h1><b>Mei</b>Note \u00b7 Backgrounds</h1><p>Put a soft, see-through picture over any MeiNote design</p></div>\n    <div class=\"body\"><div class=\"adm-grid\">\n      <div>\n        <label for=\"bgTarget\">Design</label>\n        <select id=\"bgTarget\"></select>\n        <p class=\"hint\" style=\"margin-top:4px\">\u201cAll designs\u201d is used unless a design has its own background.</p>\n        <label for=\"bgFile\" style=\"margin-top:10px\">Picture</label>\n        <input type=\"file\" id=\"bgFile\" accept=\"image/*\">\n        <p class=\"hint\" id=\"bgFileInfo\">No picture set for this design.</p>\n        <label for=\"bgOp\" style=\"margin-top:10px\">Picture strength <span id=\"bgOpV\" class=\"bgv\"></span> <span class=\"bgv\">(low = faint, high = solid)</span></label>\n        <input type=\"range\" id=\"bgOp\" min=\"3\" max=\"100\" step=\"1\">\n        <label for=\"bgZoom\">Zoom <span id=\"bgZoomV\" class=\"bgv\"></span></label>\n        <input type=\"range\" id=\"bgZoom\" min=\"20\" max=\"300\" step=\"1\">\n        <label for=\"bgX\">Left \u2194 right <span id=\"bgXV\" class=\"bgv\"></span></label>\n        <input type=\"range\" id=\"bgX\" min=\"0\" max=\"100\" step=\"1\">\n        <label for=\"bgY\">Up \u2195 down <span id=\"bgYV\" class=\"bgv\"></span></label>\n        <input type=\"range\" id=\"bgY\" min=\"0\" max=\"100\" step=\"1\">\n        <label for=\"bgFit\">Fit</label>\n        <select id=\"bgFit\"><option value=\"cover\">Fill the screen</option><option value=\"contain\">Show the whole picture</option><option value=\"tile\">Repeat as a pattern</option></select>\n        <label class=\"chk\"><input type=\"checkbox\" id=\"bgHideFlowers\"> Hide the design's drifting flowers</label>\n      </div>\n      <div>\n        <label>Preview</label>\n        <div id=\"bgPreview\" class=\"bgprev\"><div class=\"pv-h\"></div><div class=\"pv-l\"><i></i><i></i><i></i><b></b></div><div class=\"pv-r\"><i></i><i class=\"tall\"></i></div><div id=\"bgPrevLayer\" class=\"bglayer\"></div></div>\n        <div class=\"rowbtns\"><button class=\"btn grn\" id=\"bgSave\">Save</button><button class=\"btn sec\" id=\"bgReset\">Reset position</button><button class=\"btn sec\" id=\"bgRemove\">Remove</button><button class=\"btn sec\" id=\"bgBack\">\u2190 Back</button></div>\n        <p class=\"msg\" id=\"bgMsg\"></p>\n        <p class=\"hint\">Agents see it the next time MeiNote refreshes (within a couple of minutes, or when they reopen). The picture never blocks clicks. Only use pictures you have the rights to share.</p>\n      </div>\n    </div></div>\n  </div>\n\n</div>\n\n<!-- ===== MEINOTE FULLSCREEN (agent) ===== -->\n<div id=\"screen-mei\" hidden>\n  <div class=\"meibar\"><b id=\"meiTitle\">MEINOTE</b><span class=\"who\" id=\"meiWho\"></span><span class=\"sp\"></span><button id=\"meiAdmin\" hidden style=\"margin-right:8px\">\u2699 Admin</button><button id=\"meiLogout\">Log out</button></div>\n  <iframe id=\"meiFrame\" title=\"MeiNote\" allow=\"display-capture; clipboard-write; clipboard-read\"></iframe>\n</div>\n\n<div id=\"toasts\"></div>\n\n<!-- ===== MESSAGES (agent, hidden \u2014 opened only by searching \"chat\" in MeiNote) ===== -->\n<div id=\"chatPanel\" hidden>\n  <div class=\"chatcard\">\n    <div class=\"chathead\"><b>Messages</b><button type=\"button\" class=\"x\" id=\"chatClose\" aria-label=\"Close\">&times;</button></div>\n    <div class=\"chatbody chat2\">\n      <div class=\"chatside\">\n        <div class=\"chatnew\"><input id=\"chatNewEid\" placeholder=\"EID to message\u2026\" inputmode=\"numeric\"><button class=\"btn\" id=\"chatStart\">Start</button></div>\n        <div class=\"chatconvos\" id=\"chatConvos\"></div>\n      </div>\n      <div class=\"chatmain\">\n        <div id=\"chatThreadWrap\" hidden style=\"display:flex;flex-direction:column;min-height:0;flex:1\">\n          <div style=\"padding:8px 14px;font-size:12px;color:var(--muted);border-bottom:1px solid var(--line)\" id=\"chatWith\"></div>\n          <div class=\"chatmsgs\" id=\"chatMsgs\"></div>\n          <div class=\"chatsend\" style=\"position:relative\"><button type=\"button\" id=\"chatEmojiBtn\" title=\"Emoji\" aria-label=\"Insert emoji\" style=\"border:0;background:none;font-size:21px;cursor:pointer;padding:0 6px\">\ud83d\ude0a</button><input id=\"chatInput\" placeholder=\"Type a message\u2026\"><button class=\"btn\" id=\"chatSendBtn\">Send</button><div id=\"chatEmojiPop\" hidden></div></div>\n          <p class=\"msg err\" id=\"chatMsg\" style=\"padding:0 14px;min-height:0\"></p>\n        </div>\n        <div id=\"chatEmpty\" style=\"flex:1;display:flex;align-items:center;justify-content:center;color:var(--muted);font-size:13px;padding:24px;text-align:center\">Pick a conversation on the left, or start one with an EID.</div>\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- ===== MESSAGE LOG (admin only) ===== -->\n<div id=\"chatLogPanel\" hidden>\n  <div class=\"chatcard\">\n    <div class=\"chathead\"><b>Message log</b><button type=\"button\" class=\"x\" id=\"clClose\" aria-label=\"Close\">&times;</button></div>\n    <div class=\"chatbody\">\n      <div class=\"chatconvos\" id=\"clList\" style=\"max-height:38vh\"></div>\n      <div id=\"clThread\" hidden style=\"flex:1;min-height:0;display:flex;flex-direction:column\">\n        <div style=\"padding:8px 14px;font-weight:600;border-bottom:1px solid var(--line)\" id=\"clThreadTitle\"></div>\n        <div class=\"chatmsgs\" id=\"clMsgs\" style=\"background:#fff\"></div>\n      </div>\n    </div>\n  </div>\n</div>\n\n<!-- ===== FEEDBACK (admin only) ===== -->\n<div id=\"fbPanel\" hidden>\n  <div class=\"chatcard\">\n    <div class=\"chathead\"><b>Feedback from agents</b><button type=\"button\" class=\"x\" id=\"fbClose\" aria-label=\"Close\">&times;</button></div>\n    <div class=\"chatbody\">\n      <div id=\"fbList\" style=\"padding:10px 14px;overflow:auto;max-height:80vh\"></div>\n    </div>\n  </div>\n</div>\n\n<!-- ===== NICKNAME ===== -->\n<div id=\"nickModal\" hidden style=\"position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;padding:16px\">\n  <div class=\"chatcard\" style=\"max-width:380px\">\n    <div class=\"chathead\"><b>Your nickname</b><button type=\"button\" class=\"x\" id=\"nickClose\" aria-label=\"Close\">&times;</button></div>\n    <div style=\"padding:16px\">\n      <label for=\"nickInput\" style=\"color:var(--muted)\">We\u2019ll greet you with this when you log in</label>\n      <input id=\"nickInput\" placeholder=\"Nickname\">\n      <button class=\"btn\" id=\"nickSave\" style=\"margin-top:12px\">Save</button>\n    </div>\n  </div>\n</div>"; }

(function(){
"use strict";
var CFG = JSON.parse(document.getElementById("portal-cfg").textContent);
var MEI = JSON.parse(document.getElementById("portal-mei").textContent);
var LS_USERS="meinote.portal.users", LS_SESS="meinote.portal.session", LS_CFG="meinote.portal.localcfg", LS_SEEN="meinote.portal.seen";
var SCHED={openers:"OPENERS · 09:00–18:30",midshift:"MIDSHIFT · 10:00–19:30",closers:"CLOSERS · 11:30–21:00"};
// A skin (colour/flower) is independent of the schedule. This drives the real shift label + countdown,
// injected into whichever skin the agent is given, so any skin works on any schedule.
var SCHEDINFO={
 openers:{name:"Openers", start:"09:00", end:"18:30", legacy:"index_openers.html"},
 midshift:{name:"Midshift", start:"10:00", end:"19:30", legacy:"index_midshift.html"},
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
var SCREENS=["screen-auth","screen-adminpanel","screen-accounts","screen-bg"];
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
      var sch=a.schedule||"all"; if(sch!=="all"&&sch!==mySchedule) return;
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
  $("meiWho").innerHTML=esc(user.eid)+" · "+(user.nick?esc(user.nick)+" · ":"")+esc(label)+' <span style="opacity:.6">✎</span>';
  $("meiWho").style.cursor="pointer"; $("meiWho").title="Set your nickname";
  $("wrap").hidden=true; $("screen-adminpanel").hidden=true; $("screen-accounts").hidden=true; $("screen-mei").hidden=false;
  updMeiAdmin();
  // Write the page into a SAME-ORIGIN iframe (inherits the file:// secure context) instead of a blob:
  // URL (opaque origin, NOT secure) — otherwise navigator.mediaDevices is undefined and Quick Screenshot fails.
  var fr=$("meiFrame");
  try{ fr.removeAttribute("src"); var d=fr.contentWindow.document; d.open(); d.write(html); d.close(); }
  catch(e){ if(curBlob){try{URL.revokeObjectURL(curBlob);}catch(_){}} curBlob=URL.createObjectURL(new Blob([html],{type:"text/html"})); fr.src=curBlob; }
  setTimeout(signalChat, 400);
  bgAppliedSig=""; setTimeout(function(){ (bgConf?Promise.resolve():loadBackgrounds(false)).then(applyBackground); }, 450);   // admin-set background picture
}
$("meiWho").onclick=function(){ if(!curUser)return; $("nickInput").value=curUser.nick||""; $("nickModal").hidden=false; $("nickInput").focus(); };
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
function shiftOf(user){ return (user.design && user.design!=="standard") ? user.design : (user.schedule||"openers"); }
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
function greetUser(user){
  var h=new Date().getHours(), part=h<12?"Good morning":(h<18?"Good afternoon":"Good evening");
  var name=(user.nick&&user.nick.trim())||user.eid;
  var t=document.createElement("div"); t.className="toast"; t.style.borderLeftColor="#15803d";
  var b=document.createElement("b"); b.style.color="#15803d"; b.textContent=part+", "+name; t.appendChild(b);
  t.appendChild(document.createTextNode("Welcome back — have a productive shift."));
  $("toasts").appendChild(t); setTimeout(function(){ if(t.parentNode)t.remove(); }, 9000);
}
/* tell the MeiNote page whether messaging is on + unread count (drives its chat bubble) */
function chatUnreadCount(){ var n=0; Object.keys(chatInbox||{}).forEach(function(th){ if((chatInbox[th].ts||0)>(chatSeenRead[th]||0)) n++; }); return n; }
function bubbleHidden(){ return lsraw("meinote.portal.chatbubblehidden")==="1"; }
function signalChat(){ try{ updMeiAdmin(); var w=$("meiFrame").contentWindow; if(!w)return; w.postMessage({type:"meinote-chat-available", on:!!CHAT.token, hidden:bubbleHidden(), role:myRole},"*"); w.postMessage({type:"meinote-chat-unread", n:chatUnreadCount()},"*"); }catch(e){} }
/* account directory in the chat repo, so the admin can see every account created */
async function publishDirectory(user){
  if(!CFG.chatRaw) return;
  var tok=await loadChatToken(); if(!tok) return;
  var path="accounts/"+(await chatHash("acct:"+user.eid.toLowerCase()))+".json";
  await chatPutRetry(path, function(o){ o.eid=user.eid; o.nick=(user.nick||o.nick||""); o.schedule=(user.schedule||o.schedule); o.design=(user.design||o.design||"standard"); if(!o.created)o.created=Date.now(); o.last=Date.now(); o.chat=true; }, "account");
}
function nickPromptedKey(eid){ return "meinote.portal.nickprompted."+String(eid).toLowerCase(); }
function maybePromptNick(user){
  if(user.nick) return;
  if(lsraw(nickPromptedKey(user.eid))) return;          // only ask once per account
  lsSetRaw(nickPromptedKey(user.eid),"1");
  setTimeout(function(){ $("nickInput").value=""; $("nickModal").hidden=false; try{$("nickInput").focus();}catch(e){} }, 800);
}
function setNickname(nick){
  var s=jget(LS_SESS,null); if(!s||!s.eid) return;
  var users=jget(LS_USERS,{}), key=s.eid.toLowerCase(), u=users[key]; if(!u) return;
  u.nick=(nick||"").trim(); users[key]=u; jset(LS_USERS,users); curUser=u;
  if(curShift){ var _l=SCHED[schedOf(u)]||schedOf(u); $("meiWho").innerHTML=esc(u.eid)+" · "+(u.nick?esc(u.nick)+" · ":"")+esc(_l)+' <span style="opacity:.6">✎</span>'; }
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
function updMeiAdmin(){ var b=$("meiAdmin"); if(b) b.hidden=!(myRole==="super"||myRole==="mini"); }

function buildAudience(){
  var sel=$("apSendSched"), cur=sel.value;
  var base='<option value="all">Everyone</option><option value="openers">Openers only</option><option value="midshift">Midshift only</option><option value="closers">Closers only</option>';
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
    else{ out.className="msg err"; out.textContent="The server refused (HTTP "+put.status+") — your passcode may not have permission."; }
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
var nickMap={}, dirPv={};
async function loadDirectory(){
  var out={}; await loadChatToken(); var auth=chatAuth(); if(!auth||!CFG.chatApi) return out;
  try{
    var r=await tfetch(CFG.chatApi+"accounts?ref="+encodeURIComponent(CFG.chatBranch||"main"),{headers:auth,cache:"no-store"},10000);
    if(!r.ok) return out;
    var files=(await r.json()).filter(function(f){ return /\.json$/.test(f.name); });
    var reads=await Promise.all(files.map(function(f){ return chatRawJson("accounts/"+f.name).then(function(d){ return {f:f,d:d}; }); }));   // parallel, not one-by-one
    reads.forEach(function(x){ var d=x.d; if(d&&d.eid){ var k=d.eid.toLowerCase(); out[k]={eid:d.eid, nick:d.nick||"", schedule:d.schedule||"", design:d.design||"standard", created:d.created, last:d.last, chat:!!d.chat, _file:x.f.name}; nickMap[k]=d.nick||""; dirPv[k]=!!(d.pv&&d.pv.h); } });
  }catch(e){}
  return out;
}
function nickOf(eid){ if(!eid) return ""; var n=nickMap[String(eid).toLowerCase()]; return n?(n+" ("+eid+")"):String(eid); }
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
  if((Date.now()-last) < 6*60000) return {on:true, active:true, dot:"#16a34a", label:"active on chat now"};
  return {on:true, active:false, dot:"#f59e0b", label:"chat on · last seen "+relTime(last)};
}
var BUILD="2026.12.19-f";    // bump each release; shown on the login screen so you can confirm the self-update landed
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
  $("acCount").textContent="("+all.length+" "+(all.length===1?"account":"accounts")+" · "+chatOnN+" on chat · "+activeN+" active now)";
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
    out.className="msg err"; out.textContent="The server refused (HTTP "+put.status+") — your passcode may not have permission."; return false;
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
  if(!okT) return {ok:false,err:"Couldn’t send — tap to retry."};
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
    if(!$("chatPanel").hidden){ renderConvos(); if(chatOpenThread) await fetchThread(true); }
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
    return '<button type="button" class="convo'+(th===chatOpenThread?' on':'')+'" data-with="'+esc(m["with"])+'">'+esc(m["with"])+(unread?' <span class="dot"></span>':'')+'</button>'; }).join('');
  [].forEach.call(box.querySelectorAll('.convo'),function(b){ b.onclick=function(){ startThread(b.dataset["with"]); }; });
}
async function startThread(otherEid){
  otherEid=String(otherEid||"").trim(); if(!otherEid) return;
  if(otherEid.toLowerCase()===CHAT.eid.toLowerCase()){ $("chatMsg").textContent="That's your own EID."; $("chatThreadWrap").hidden=false; return; }
  chatOpenWith=otherEid; chatJoined=false; chatOpenPair=pairKey(CHAT.eid,otherEid); chatOpenThread=await chatHash(chatOpenPair);
  $("chatWith").textContent="Chat with "+nickOf(otherEid); $("chatMsg").textContent=""; $("chatThreadWrap").hidden=false;
  renderConvos(); renderThreadNow(); $("chatInput").focus(); fetchThread(true);     // show instantly from cache, refresh in background
}
async function joinThread(a,b){                                                    // admin steps into an existing conversation
  chatOpenWith=null; chatJoined=true; chatOpenPair=pairKey(a,b); chatOpenThread=await chatHash(chatOpenPair);
  $("chatPanel").hidden=false; $("chatNewEid").value="";
  $("chatWith").textContent="Joined — "+nickOf(a)+" ↔ "+nickOf(b); $("chatMsg").textContent=""; $("chatThreadWrap").hidden=false;
  renderConvos(); renderThreadNow(); fetchThread(true); $("chatInput").focus();
}
function chatText(t){ var s=esc(t||""); return s.replace(/\[\[game:([a-f0-9]{8,32})\]\]/g,function(_,id){ return '<br><button type="button" class="gjoin" data-game="'+id+'">▶ Play</button>'; }); }
function renderThreadNow(){
  if(!chatOpenThread) return;
  var server=chatThreadCache[chatOpenThread]||[], ids={}; server.forEach(function(m){ ids[m.id]=1; });
  var local=(chatLocal[chatOpenThread]||[]).filter(function(m){ return !ids[m.id]; });   // drop any the server now has
  chatLocal[chatOpenThread]=local;
  var msgs=server.concat(local).slice().sort(function(a,b){ return (a.ts||0)-(b.ts||0); });
  var meK=CHAT.eid?CHAT.eid.toLowerCase():"", parts=(chatOpenPair||"").split("__"), otherK=parts[0]===meK?parts[1]:parts[0];
  var read=chatReadCache[chatOpenThread]||{}, lastSeenIdx=-1;
  if(!chatJoined && otherK){ for(var j=0;j<msgs.length;j++){ var mm=msgs[j]; if(String(mm.from).toLowerCase()===meK && (read[otherK]||0)>=mm.ts) lastSeenIdx=j; } }
  $("chatMsgs").innerHTML=msgs.map(function(m,i){ var mine=(String(m.from).toLowerCase()===meK);
    var who=chatJoined?('<b style="font-size:10px;opacity:.75;display:block">'+esc(nickOf(m.from))+'</b>'):"";
    var tag=m._failed?" · failed — tap to retry":(m._pending?" · sending…":(i===lastSeenIdx?" · Seen":""));
    return '<div class="bub '+(mine?'me':'them')+'"'+(m._failed?' data-retry="'+esc(m.id)+'" style="cursor:pointer"':'')+'>'+who+'<span>'+chatText(m.text)+'</span><i>'+fmtTime(m.ts)+esc(tag)+'</i></div>'; }).join('');
  var box=$("chatMsgs"); box.scrollTop=box.scrollHeight;
  [].forEach.call(box.querySelectorAll('[data-retry]'),function(el){ el.onclick=function(){ retrySend(el.getAttribute("data-retry")); }; });
  [].forEach.call(box.querySelectorAll('[data-game]'),function(el){ el.onclick=function(e){ e.stopPropagation(); gOpen("game",el.getAttribute("data-game")); }; });
}
function markThreadRead(th,meK,ts){ chatReadCache[th]=chatReadCache[th]||{}; chatReadCache[th][meK]=ts;
  chatPutRetry("t/"+th+".json",function(o){ o.read=o.read||{}; if((o.read[meK]||0)<ts) o.read[meK]=ts; },"read"); }
async function fetchThread(markRead){
  if(!chatOpenThread) return; var th=chatOpenThread;
  var data=await chatRawJson("t/"+th+".json");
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
    $("chatWith").textContent="Chat with "+nickOf(to); $("chatThreadWrap").hidden=false;
  }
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
  else if(d.type==="meinote-chat-hide"){ lsSetRaw("meinote.portal.chatbubblehidden", d.hidden?"1":""); signalChat(); }
  else if(d.type==="meinote-feedback") submitFeedback(d);
  else if(d.type==="meinote-games"){ try{ gOpen(d.view==="leaderboard"||d.view==="sudoku"||d.view==="solo"?d.view:"lobby", d.game||""); }catch(x){} }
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
$("nickSave").onclick=function(){ setNickname($("nickInput").value); $("nickModal").hidden=true; };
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
/* ===== GAMES START ===== */
/* MeiNote hidden games: Chess, Dama (Filipino checkers) and Tic-tac-toe between agents, plus a leaderboard.
   Opened only from MeiNote's search box (keywords like "chess", "dama", "games", "leaderboard").
   State lives in the chat repo:  g/<id>.json (a game), gi/<hash>.json (each player's game list), lb.json (leaderboard).
   Source of truth: games.src.js  ->  injected into portal.tpl.html by build/inject_games.py. */

/* ---------- rules (pure functions; tested on their own) ---------- */
var GAMES_ENGINE=(function(){
  function clone(o){ return JSON.parse(JSON.stringify(o)); }

  /* ----- CHESS ----- board[0..63], index = row*8+col, row 0 = rank 8. White = uppercase. */
  var N8=[-17,-15,-10,-6,6,10,15,17], KD=[-9,-8,-7,-1,1,7,8,9], RD=[-8,-1,1,8], BD=[-9,-7,7,9];
  function rc(i){ return [i>>3,i&7]; }
  function onb(r,c){ return r>=0&&r<8&&c>=0&&c<8; }
  function isW(p){ return p&&p===p.toUpperCase(); }
  function side(p){ return p? (isW(p)?"w":"b") : ""; }
  function chessInit(){
    var b="rnbqkbnrpppppppp"+"".padEnd(32,".")+"PPPPPPPPRNBQKBNR";
    return {b:b.split("").map(function(x){return x==="."?"":x;}), t:"w", c:"KQkq", ep:-1, h:0, n:1};
  }
  function attacked(b,sq,by){   // is square sq attacked by side "w"/"b"?
    var r=sq>>3,c=sq&7,i,p,rr,cc,d;
    var pawn=by==="w"?"P":"p", pr=by==="w"?r+1:r-1;
    for(d of [-1,1]){ cc=c+d; if(onb(pr,cc)&&b[pr*8+cc]===pawn) return true; }
    var kn=by==="w"?"N":"n";
    for(d of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&b[rr*8+cc]===kn) return true; }
    var kg=by==="w"?"K":"k";
    for(d of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&b[rr*8+cc]===kg) return true; }
    var rq=by==="w"?["R","Q"]:["r","q"], bq=by==="w"?["B","Q"]:["b","q"];
    for(d of [[-1,0],[1,0],[0,-1],[0,1]]){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)){ p=b[rr*8+cc]; if(p){ if(rq.indexOf(p)>=0) return true; break; } rr+=d[0];cc+=d[1]; } }
    for(d of [[-1,-1],[-1,1],[1,-1],[1,1]]){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)){ p=b[rr*8+cc]; if(p){ if(bq.indexOf(p)>=0) return true; break; } rr+=d[0];cc+=d[1]; } }
    return false;
  }
  function kingSq(b,s){ var k=s==="w"?"K":"k"; return b.indexOf(k); }
  function pseudo(st){
    var b=st.b,s=st.t,out=[],i,p,r,c,rr,cc,d,t;
    for(i=0;i<64;i++){ p=b[i]; if(!p||side(p)!==s) continue; r=i>>3;c=i&7; var u=p.toUpperCase();
      if(u==="P"){ var dir=s==="w"?-1:1, start=s==="w"?6:1, last=s==="w"?0:7;
        rr=r+dir; if(onb(rr,c)&&!b[rr*8+c]){ add(i,rr*8+c,rr===last);
          if(r===start&&!b[(r+2*dir)*8+c]) out.push({f:i,t:(r+2*dir)*8+c}); }
        for(d of [-1,1]){ cc=c+d; if(!onb(rr,cc)) continue; t=rr*8+cc;
          if((b[t]&&side(b[t])!==s)||t===st.ep) add(i,t,rr===last); }
      } else if(u==="N"){ for(d of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&side(b[rr*8+cc])!==s) out.push({f:i,t:rr*8+cc}); } }
      else if(u==="K"){ for(d of [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]]){ rr=r+d[0];cc=c+d[1]; if(onb(rr,cc)&&side(b[rr*8+cc])!==s) out.push({f:i,t:rr*8+cc}); }
        var o=s==="w"?"b":"w", home=s==="w"?60:4;
        if(i===home&&!attacked(b,home,o)){
          if(st.c.indexOf(s==="w"?"K":"k")>=0&&!b[home+1]&&!b[home+2]&&!attacked(b,home+1,o)&&!attacked(b,home+2,o)) out.push({f:i,t:home+2});
          if(st.c.indexOf(s==="w"?"Q":"q")>=0&&!b[home-1]&&!b[home-2]&&!b[home-3]&&!attacked(b,home-1,o)&&!attacked(b,home-2,o)) out.push({f:i,t:home-2}); }
      } else { var dirs=u==="R"?[[-1,0],[1,0],[0,-1],[0,1]]:u==="B"?[[-1,-1],[-1,1],[1,-1],[1,1]]:[[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[-1,1],[1,-1],[1,1]];
        for(d of dirs){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)){ t=rr*8+cc; if(!b[t]) out.push({f:i,t:t}); else { if(side(b[t])!==s) out.push({f:i,t:t}); break; } rr+=d[0];cc+=d[1]; } } }
    }
    function add(f,t,promo){ if(promo){ ["Q","R","B","N"].forEach(function(q){ out.push({f:f,t:t,p:q}); }); } else out.push({f:f,t:t}); }
    return out;
  }
  function chessApply(st,m){
    var n=clone(st), b=n.b, p=b[m.f], s=side(p), u=p.toUpperCase(), cap=b[m.t];
    if(u==="P"&&m.t===st.ep&&!cap){ var cs=s==="w"?m.t+8:m.t-8; b[cs]=""; cap="p"; }
    b[m.t]=p; b[m.f]="";
    if(u==="P"&&((m.t>>3)===0||(m.t>>3)===7)){ var q=(m.p||"Q"); b[m.t]=s==="w"?q.toUpperCase():q.toLowerCase(); }
    if(u==="K"&&Math.abs(m.t-m.f)===2){ if(m.t>m.f){ b[m.f+1]=b[m.f+3]; b[m.f+3]=""; } else { b[m.f-1]=b[m.f-4]; b[m.f-4]=""; } }
    var c=n.c;
    if(u==="K") c=c.replace(s==="w"?/[KQ]/g:/[kq]/g,"");
    [[63,"K"],[56,"Q"],[7,"k"],[0,"q"]].forEach(function(x){ if(m.f===x[0]||m.t===x[0]) c=c.replace(x[1],""); });
    n.c=c; n.ep=(u==="P"&&Math.abs(m.t-m.f)===16)?(m.f+m.t)/2:-1;
    n.h=(u==="P"||cap)?0:n.h+1; if(s==="b") n.n++; n.t=s==="w"?"b":"w";
    return n;
  }
  function chessMoves(st){ return pseudo(st).filter(function(m){ var n=chessApply(st,m); return !attacked(n.b,kingSq(n.b,st.t),n.t); }); }
  function chessResult(st){
    if(chessMoves(st).length===0){
      var inCheck=attacked(st.b,kingSq(st.b,st.t),st.t==="w"?"b":"w");
      return inCheck?{winner:st.t==="w"?1:0, reason:"checkmate"}:{winner:null, reason:"stalemate"};
    }
    var rest=st.b.filter(function(p){ return p&&p.toUpperCase()!=="K"; });
    if(rest.length===0||(rest.length===1&&/[NBnb]/.test(rest[0]))) return {winner:null, reason:"insufficient material"};
    if(st.h>=100) return {winner:null, reason:"50-move rule"};
    return null;
  }
  function chessInCheck(st){ return attacked(st.b,kingSq(st.b,st.t),st.t==="w"?"b":"w"); }

  /* ----- DAMA (Filipino checkers) -----  8x8, dark squares; men move forward, capture both ways;
     capturing is compulsory and multi-jumps continue; kings ("dama") fly along diagonals. White moves first. */
  function damaInit(){ var b=new Array(64).fill(""); for(var i=0;i<64;i++){ var r=i>>3,c=i&7; if((r+c)%2===1){ if(r<3) b[i]="b"; else if(r>4) b[i]="w"; } } return {b:b,t:"w",chain:-1,quiet:0}; }
  function dside(p){ return p? p.toLowerCase() : ""; }
  function caps(st,i){
    var b=st.b,p=b[i],s=dside(p),king=p===p.toUpperCase(),out=[],r=i>>3,c=i&7,d,rr,cc;
    for(d of [[-1,-1],[-1,1],[1,-1],[1,1]]){
      if(!king){ rr=r+d[0];cc=c+d[1]; var r2=r+2*d[0],c2=c+2*d[1];
        if(onb(r2,c2)&&b[rr*8+cc]&&dside(b[rr*8+cc])!==s&&!b[r2*8+c2]) out.push({f:i,t:r2*8+c2,x:rr*8+cc});
      } else { rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)&&!b[rr*8+cc]){ rr+=d[0];cc+=d[1]; }
        if(onb(rr,cc)&&dside(b[rr*8+cc])!==s){ var xr=rr,xc=cc; rr+=d[0];cc+=d[1];
          while(onb(rr,cc)&&!b[rr*8+cc]){ out.push({f:i,t:rr*8+cc,x:xr*8+xc}); rr+=d[0];cc+=d[1]; } } }
    }
    return out;
  }
  function damaMoves(st){
    var b=st.b,s=st.t,all=[],i;
    if(st.chain>=0) return caps(st,st.chain);
    for(i=0;i<64;i++) if(b[i]&&dside(b[i])===s) all=all.concat(caps(st,i));
    if(all.length) return all;                                   // capture is compulsory
    for(i=0;i<64;i++){ var p=b[i]; if(!p||dside(p)!==s) continue; var r=i>>3,c=i&7,king=p===p.toUpperCase(),d,rr,cc;
      var dirs=king?[[-1,-1],[-1,1],[1,-1],[1,1]]:(s==="w"?[[-1,-1],[-1,1]]:[[1,-1],[1,1]]);
      for(d of dirs){ rr=r+d[0];cc=c+d[1]; while(onb(rr,cc)&&!b[rr*8+cc]){ all.push({f:i,t:rr*8+cc}); if(!king) break; rr+=d[0];cc+=d[1]; } } }
    return all;
  }
  function damaApply(st,m){
    var n=clone(st),b=n.b,p=b[m.f],s=dside(p);
    b[m.t]=p; b[m.f]=""; var promoted=false;
    if(m.x!=null&&m.x>=0) b[m.x]="";
    if(p===s&&((s==="w"&&(m.t>>3)===0)||(s==="b"&&(m.t>>3)===7))){ b[m.t]=s.toUpperCase(); promoted=true; }
    n.quiet=(m.x!=null&&m.x>=0)?0:n.quiet+1;
    if(m.x!=null&&m.x>=0&&!promoted){ n.chain=m.t; if(caps(n,m.t).length){ return n; } }   // keep jumping with the same piece
    n.chain=-1; n.t=s==="w"?"b":"w"; return n;
  }
  function damaResult(st){
    var mine=st.b.filter(function(p){ return p&&dside(p)===st.t; }).length;
    if(!mine||!damaMoves(st).length) return {winner:st.t==="w"?1:0, reason:mine?"no moves left":"all pieces taken"};
    if(st.quiet>=80) return {winner:null, reason:"no captures in 80 moves"};
    return null;
  }

  /* ----- TIC-TAC-TOE ----- */
  var LINES=[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
  function tttInit(){ return {b:new Array(9).fill(""),t:"X"}; }
  function tttMoves(st){ if(tttResult(st)) return []; var o=[]; st.b.forEach(function(v,i){ if(!v) o.push({f:-1,t:i}); }); return o; }
  function tttApply(st,m){ var n=clone(st); n.b[m.t]=st.t; n.t=st.t==="X"?"O":"X"; return n; }
  function tttResult(st){ for(var L of LINES){ var v=st.b[L[0]]; if(v&&v===st.b[L[1]]&&v===st.b[L[2]]) return {winner:v==="X"?0:1, reason:"three in a row", line:L}; }
    return st.b.every(function(v){return v;})?{winner:null,reason:"board full"}:null; }

  var E={
    chess:{name:"Chess",icon:"♞",init:chessInit,moves:chessMoves,apply:chessApply,result:chessResult,turn:function(s){return s.t==="w"?0:1;},inCheck:chessInCheck},
    dama:{name:"Dama",icon:"⛀",init:damaInit,moves:damaMoves,apply:damaApply,result:damaResult,turn:function(s){return s.t==="w"?0:1;}},
    ttt:{name:"Tic-tac-toe",icon:"⭕",init:tttInit,moves:tttMoves,apply:tttApply,result:tttResult,turn:function(s){return s.t==="X"?0:1;}}
  };
  /* ----- BOT (minimax + alpha-beta, works for every board game here) ----- */
  var PV={P:100,N:320,B:335,R:500,Q:900,K:0};
  var CENTER=[0,1,2,3,3,2,1,0];
  function evalChess(st,me){        // score from side `me` (0 white / 1 black)
    var sc=0,b=st.b;
    for(var i=0;i<64;i++){ var p=b[i]; if(!p) continue; var u=p.toUpperCase(), w=p===u, r=i>>3,c=i&7, v=PV[u];
      if(u==="N"||u==="B") v+=(CENTER[r]+CENTER[c])*5;
      if(u==="P") v+=(w?6-r:r-1)*6+((c===3||c===4)&&(r===3||r===4)?12:0);
      if(u==="K") v+=(w?(r===7?8:-10):(r===0?8:-10));
      if(u==="Q") v+=(CENTER[r]+CENTER[c]);
      sc+=w?v:-v; }
    return me===0?sc:-sc;
  }
  function evalDama(st,me){
    var sc=0;
    st.b.forEach(function(p,i){ if(!p) return; var w=p.toLowerCase()==="w", king=p===p.toUpperCase(), r=i>>3, c=i&7;
      var v=king?320:100+(w?7-r:r)*6+((c===0||c===7)?4:0); sc+=w?v:-v; });
    return me===0?sc:-sc;
  }
  function evalTtt(){ return 0; }
  var EVAL={chess:evalChess,dama:evalDama,ttt:evalTtt,c4:evalC4,rev:evalRev};
  var DEPTH={ttt:[1,2,9],chess:[1,2,5],dama:[1,3,8],c4:[1,4,10],rev:[1,3,7]};
  function search(kind,st,depth,alpha,beta,me,ply,stop){
    var G=E[kind], res=G.result(st);
    if(res) return res.winner==null?0:(res.winner===me?100000-ply:-100000+ply);
    if(depth<=0||stop.t()) return EVAL[kind](st,me);
    var ms=G.moves(st); if(!ms.length) return EVAL[kind](st,me);
    order(kind,st,ms);
    var maxing=G.turn(st)===me, best=maxing?-Infinity:Infinity;
    for(var i=0;i<ms.length;i++){
      var n=G.apply(st,ms[i]), ext=(kind==="dama"&&G.turn(n)===G.turn(st))?0:1;   // a forced extra jump doesn't use up depth
      var v=search(kind,n,depth-ext,alpha,beta,me,ply+1,stop);
      if(maxing){ if(v>best) best=v; if(v>alpha) alpha=v; } else { if(v<best) best=v; if(v<beta) beta=v; }
      if(beta<=alpha) break;
    }
    return best;
  }
  function order(kind,st,ms){
    if(kind==="chess") ms.sort(function(a,b){ return (st.b[b.t]?PV[st.b[b.t].toUpperCase()]:0)+(b.p?800:0)-((st.b[a.t]?PV[st.b[a.t].toUpperCase()]:0)+(a.p?800:0)); });
  }
  // level: "easy" | "medium" | "hard"
  E.botMove=function(kind,st,level){
    var G=E[kind], ms=G.moves(st); if(!ms.length) return null; if(ms.length===1) return ms[0];
    var me=G.turn(st);
    if(level==="easy"&&Math.random()<0.35) return ms[Math.floor(Math.random()*ms.length)];
    var maxDepth=(DEPTH[kind]||[1,2,4])[level==="easy"?0:level==="medium"?1:2];
    var budget=level==="hard"?1500:600, t0=Date.now(), stop={t:function(){ return Date.now()-t0>budget; }}, never={t:function(){return false;}};
    ms=ms.slice(); for(var q=ms.length-1;q>0;q--){ var j=Math.floor(Math.random()*(q+1)),tmp=ms[q]; ms[q]=ms[j]; ms[j]=tmp; }   // variety between equal moves
    var bestMove=ms[0], d;
    for(d=1; d<=maxDepth; d++){
      var scored=[], alpha=-Infinity, aborted=false;
      for(var i=0;i<ms.length;i++){
        var n=G.apply(st,ms[i]), ext=(kind==="dama"&&G.turn(n)===me)?0:1;
        var v=search(kind,n,d-ext,level==="easy"?-Infinity:alpha,Infinity,me,1,d<=2?never:stop);   // easy: exact scores so noise is fair
        if(d>2&&stop.t()){ aborted=true; break; }
        scored.push([level==="easy"?v+Math.random()*150:v,ms[i]]); if(v>alpha) alpha=v;
      }
      if(aborted) break;
      scored.sort(function(a,b){ return b[0]-a[0]; }); bestMove=scored[0][1];
      ms=scored.map(function(x){ return x[1]; });           // best-first for the next, deeper pass
      if(scored[0][0]>90000) break;                          // found a forced win
    }
    return bestMove;
  };

  /* ----- SUDOKU (puzzle generator with a unique solution) ----- */
  function sdkCan(g,i,v){ var r=(i/9)|0,c=i%9,br=r-r%3,bc=c-c%3;
    for(var k=0;k<9;k++){ if(g[r*9+k]===v||g[k*9+c]===v||g[(br+((k/3)|0))*9+bc+k%3]===v) return false; } return true; }
  function sdkShuffle(a){ for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } return a; }
  function sdkFill(g){ var i=g.indexOf(0); if(i<0) return true;
    var vs=sdkShuffle([1,2,3,4,5,6,7,8,9]); for(var v of vs){ if(sdkCan(g,i,v)){ g[i]=v; if(sdkFill(g)) return true; g[i]=0; } } return false; }
  function sdkCount(g,limit){                  // number of solutions, stopping at `limit`
    var best=-1,bestN=10; for(var i=0;i<81;i++){ if(g[i]) continue; var n=0; for(var v=1;v<=9;v++) if(sdkCan(g,i,v)) n++; if(n<bestN){ bestN=n; best=i; if(n<2) break; } }
    if(best<0) return 1; if(!bestN) return 0;
    var cnt=0; for(var v2=1;v2<=9&&cnt<limit;v2++){ if(sdkCan(g,best,v2)){ g[best]=v2; cnt+=sdkCount(g,limit-cnt); g[best]=0; } } return cnt;
  }
  E.sudoku={
    clues:{easy:40,medium:32,hard:26},
    make:function(level){
      var sol=new Array(81).fill(0); sdkFill(sol);
      var g=sol.slice(), target=E.sudoku.clues[level]||32, filled=81;
      sdkShuffle(Array.from({length:81},function(_,i){return i;})).forEach(function(i){
        if(filled<=target) return; var keep=g[i]; g[i]=0; if(sdkCount(g.slice(),2)!==1) g[i]=keep; else filled--; });
      return {puzzle:g, solution:sol, level:level};
    },
    can:sdkCan, count:sdkCount
  };

  /* ----- WORD TILES (Scrabble-style, 15x15). Board: "A"-"Z" tiles, lowercase = blank tile ----- */
  var TV={A:1,B:3,C:3,D:2,E:1,F:4,G:2,H:4,I:1,J:8,K:5,L:1,M:3,N:1,O:1,P:3,Q:10,R:1,S:1,T:1,U:1,V:4,W:4,X:8,Y:4,Z:10,"?":0};
  var TD="A9B2C2D4E12F2G3H2I9J1K1L4M2N6O8P2Q1R6S4T6U4V2W2X1Y2Z1?2";
  var PREM=(function(){ var m=new Array(225).fill(""), put=function(t,l){ l.forEach(function(rc){ [[rc[0],rc[1]],[rc[1],rc[0]],[14-rc[0],rc[1]],[rc[0],14-rc[1]],[14-rc[0],14-rc[1]],[14-rc[1],rc[0]],[rc[1],14-rc[0]],[14-rc[1],14-rc[0]]].forEach(function(q){ m[q[0]*15+q[1]]=t; }); }); };
    put("DL",[[0,3],[2,6],[3,7],[6,6]]); put("TL",[[1,5],[5,5]]); put("DW",[[1,1],[2,2],[3,3],[4,4],[7,7]]); put("TW",[[0,0],[0,7]]); return m; })();
  function tv(ch){ return ch&&ch===ch.toUpperCase()?TV[ch]:0; }
  function wordAt(b,i,step){ var s=i; while(true){ var p=s-step; if(p<0||(step===1&&((p/15)|0)!==((i/15)|0))||!b[p]) break; s=p; }
    var cells=[],j=s; while(j<225&&b[j]&&(step!==1||((j/15)|0)===((i/15)|0))){ cells.push(j); j+=step; } return cells; }
  // check a placement: {ok,err,score,words:[{w,s}]} ; dict optional {has:fn}
  function scrCheck(st,tiles,dict){
    if(!tiles.length) return {ok:false,err:"Place some tiles first."};
    var b=st.b.slice(), isNew={}, rows={},cols={};
    for(var k=0;k<tiles.length;k++){ var t=tiles[k]; if(b[t.i]) return {ok:false,err:"That square is taken."}; b[t.i]=t.l; isNew[t.i]=1; rows[(t.i/15)|0]=1; cols[t.i%15]=1; }
    var nr=Object.keys(rows).length, nc=Object.keys(cols).length; if(nr>1&&nc>1) return {ok:false,err:"Tiles must be in one row or one column."};
    var first=st.b.every(function(x){ return !x; });
    var step=nr===1&&tiles.length>1?1:(nc===1&&tiles.length>1?15:0);
    if(!step){ var i0=tiles[0].i; step=wordAt(b,i0,1).length>1?1:15; }
    var main=wordAt(b,tiles[0].i,step); if(!tiles.every(function(t){ return main.indexOf(t.i)>=0; })) return {ok:false,err:"Tiles must form one connected word."};
    if(first){ if(!isNew[112]) return {ok:false,err:"The first word must cover the ★ centre square."}; if(main.length<2) return {ok:false,err:"Words need at least 2 letters."}; }
    var words=[main]; tiles.forEach(function(t){ var cw=wordAt(b,t.i,step===1?15:1); if(cw.length>1) words.push(cw); });
    if(!first&&!words.some(function(w){ return w.some(function(i){ return !isNew[i]; }); })) return {ok:false,err:"New words must connect to tiles already on the board."};
    if(main.length<2&&words.length===1) return {ok:false,err:"Words need at least 2 letters."};
    var total=0,out=[];
    for(var w=0;w<words.length;w++){ var cells=words[w]; if(cells.length<2) continue; var sum=0,mul=1,str="";
      cells.forEach(function(i){ var v=tv(b[i]); str+=b[i].toLowerCase(); if(isNew[i]){ var pm=PREM[i]; if(pm==="DL")v*=2; else if(pm==="TL")v*=3; else if(pm==="DW")mul*=2; else if(pm==="TW")mul*=3; } sum+=v; });
      if(dict&&!dict.has(str)) return {ok:false,err:"“"+str.toUpperCase()+"” isn't in the word list.",bad:str};
      out.push({w:str,s:sum*mul}); total+=sum*mul; }
    if(tiles.length===7) total+=50;
    return {ok:true,score:total,words:out,bingo:tiles.length===7};
  }
  function rackVal(r){ var v=0; for(var i=0;i<r.length;i++) v+=TV[r[i]]||0; return v; }
  E.scr={ name:"Word Tiles", icon:"🔤", TV:TV, PREM:PREM, check:scrCheck,
    init:function(){ var bag=[]; TD.replace(/(\D)(\d+)/g,function(_,l,n){ for(var i=0;i<+n;i++) bag.push(l); });
      for(var i=bag.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=bag[i]; bag[i]=bag[j]; bag[j]=t; } bag=bag.join("");
      return {b:new Array(225).fill(""),racks:[bag.slice(0,7),bag.slice(7,14)],bag:bag.slice(14),sc:[0,0],t:0,zero:0,over:null}; },
    turn:function(st){ return st.t; },
    result:function(st){ if(!st.over) return null; var a=st.sc[0],b=st.sc[1]; return {winner:a>b?0:b>a?1:null,reason:a+"–"+b+(st.over==="out"?"":" (no more moves)")}; },
    moves:function(){ return []; },
    shapeOk:function(st,m){ var r=st.racks[st.t];
      if(m.k==="pass") return true;
      if(m.k==="swap"){ if(st.bag.length<7||!m.l||!m.l.length) return false; for(var i=0;i<m.l.length;i++){ var p=r.indexOf(m.l[i]); if(p<0) return false; r=r.slice(0,p)+r.slice(p+1); } return true; }
      if(m.k!=="play") return false; for(var k=0;k<m.tiles.length;k++){ var t=m.tiles[k], need=t.l===t.l.toUpperCase()?t.l:"?", q=r.indexOf(need); if(q<0) return false; r=r.slice(0,q)+r.slice(q+1); }
      return scrCheck(st,m.tiles).ok; },
    apply:function(st,m){ var n=JSON.parse(JSON.stringify(st)), me=st.t, r=n.racks[me];
      if(m.k==="play"){ var chk=scrCheck(st,m.tiles); m.tiles.forEach(function(t){ n.b[t.i]=t.l; var need=t.l===t.l.toUpperCase()?t.l:"?", q=r.indexOf(need); r=r.slice(0,q)+r.slice(q+1); });
        n.sc[me]+=chk.score; var take=Math.min(7-r.length,n.bag.length); r+=n.bag.slice(0,take); n.bag=n.bag.slice(take); n.zero=chk.score?0:n.zero+1; n.racks[me]=r;
        if(!r.length&&!n.bag.length){ var ov=rackVal(n.racks[1-me]); n.sc[me]+=ov; n.sc[1-me]-=ov; n.over="out"; } }
      else if(m.k==="swap"){ for(var i=0;i<m.l.length;i++){ var p=r.indexOf(m.l[i]); r=r.slice(0,p)+r.slice(p+1); } var drawn=n.bag.slice(0,m.l.length); n.bag=n.bag.slice(m.l.length)+m.l; n.racks[me]=r+drawn; n.zero++; }
      else n.zero++;
      if(!n.over&&n.zero>=6){ n.over="stuck"; n.sc[0]-=rackVal(n.racks[0]); n.sc[1]-=rackVal(n.racks[1]); }
      n.t=1-me; return n; },
    // every legal play for the player to move; dict = {has(w), pre(p)}
    gen:function(st,dict){ var b=st.b, rack=st.racks[st.t], first=b.every(function(x){return !x;}), seen={}, out=[];
      [1,15].forEach(function(step){ var cross=step===1?15:1;
        for(var line=0;line<15;line++){
          var cells=[]; for(var k=0;k<15;k++) cells.push(step===1?line*15+k:k*15+line);
          var allow=[],anchor=[];
          cells.forEach(function(ci,k){ if(b[ci]){ allow[k]=null; return; }
            var bef="",aft="",j=ci-cross; while(j>=0&&(cross!==1||((j/15)|0)===((ci/15)|0))&&b[j]){ bef=b[j].toLowerCase()+bef; j-=cross; }
            j=ci+cross; while(j<225&&(cross!==1||((j/15)|0)===((ci/15)|0))&&b[j]){ aft+=b[j].toLowerCase(); j+=cross; }
            if(!bef&&!aft){ allow[k]="*"; } else { var ok=""; for(var c=97;c<123;c++){ var L=String.fromCharCode(c); if(dict.has(bef+L+aft)) ok+=L; } allow[k]=ok; }
            anchor[k]=!!(bef||aft)||(k>0&&b[cells[k-1]])||(k<14&&b[cells[k+1]])||(first&&ci===112); });
          for(var start=0;start<15;start++){ if(start>0&&b[cells[start-1]]) continue;
            (function ext(k,pre,placed,rk,touch){
              if(k<15&&b[cells[k]]){ var np=pre+b[cells[k]].toLowerCase(); if(dict.pre(np)) ext(k+1,np,placed,rk,true); return; }
              if(placed.length&&pre.length>1&&touch&&dict.has(pre)){ var key=placed.map(function(t){return t.i+t.l;}).sort().join(); if(!seen[key]){ seen[key]=1; out.push(placed.slice()); } }
              if(k>=15||!rk.length) return;
              var tried={};
              for(var q=0;q<rk.length;q++){ var ch=rk[q]; if(tried[ch]) continue; tried[ch]=1; var rest=rk.slice(0,q)+rk.slice(q+1);
                var letters=ch==="?"?"abcdefghijklmnopqrstuvwxyz":ch.toLowerCase();
                for(var x=0;x<letters.length;x++){ var L=letters[x]; if(allow[k]!=="*"&&allow[k].indexOf(L)<0) continue; if(!dict.pre(pre+L)) continue;
                  placed.push({i:cells[k],l:ch==="?"?L:L.toUpperCase()}); ext(k+1,pre+L,placed,rest,touch||anchor[k]); placed.pop(); } }
            })(start,"",[],rack,false);
          }
        } });
      return out.map(function(t){ var c=scrCheck(st,t); return c.ok?{k:"play",tiles:t,score:c.score,word:c.words[0].w}:null; }).filter(Boolean);
    },
    bot:function(st,dict,level){
      var all=E.scr.gen(st,dict).sort(function(a,b){ return b.score-a.score; });
      if(!all.length){ var r=st.racks[st.t]; return st.bag.length>=7?{k:"swap",l:r.split("").filter(function(c){ return "QZXJKVW".indexOf(c)>=0||Math.random()<.5; }).join("")||r}:{k:"pass"}; }
      if(level==="hard") return all[0];
      var lo=level==="easy"?Math.floor(all.length*0.45):Math.floor(all.length*0.05), hi=level==="easy"?Math.floor(all.length*0.85):Math.floor(all.length*0.3);
      return all[Math.min(all.length-1,lo+Math.floor(Math.random()*Math.max(1,hi-lo)))];
    },
    rackVal:rackVal
  };

  /* ----- CONNECT FOUR (6 rows x 7 columns, row 0 = top) ----- */
  var C4L=(function(){ var L=[],d=[[0,1],[1,0],[1,1],[1,-1]]; for(var r=0;r<6;r++)for(var c=0;c<7;c++)d.forEach(function(v){ var er=r+v[0]*3,ec=c+v[1]*3; if(er>=0&&er<6&&ec>=0&&ec<7) L.push([0,1,2,3].map(function(k){ return (r+v[0]*k)*7+c+v[1]*k; })); }); return L; })();
  E.c4={ name:"Connect Four", icon:"🔴",
    init:function(){ return {b:new Array(42).fill(""),t:"R"}; },
    turn:function(st){ return st.t==="R"?0:1; },
    result:function(st){ for(var i=0;i<C4L.length;i++){ var l=C4L[i],v=st.b[l[0]]; if(v&&v===st.b[l[1]]&&v===st.b[l[2]]&&v===st.b[l[3]]) return {winner:v==="R"?0:1,reason:"four in a row",line:l}; }
      return st.b.every(function(x){return x;})?{winner:null,reason:"board full"}:null; },
    moves:function(st){ if(E.c4.result(st)) return []; var m=[]; [3,2,4,1,5,0,6].forEach(function(c){ if(!st.b[c]) m.push({f:-1,t:c}); }); return m; },
    apply:function(st,m){ var n={b:st.b.slice(),t:st.t==="R"?"Y":"R"}; for(var r=5;r>=0;r--){ if(!n.b[r*7+m.t]){ n.b[r*7+m.t]=st.t; n.last=r*7+m.t; break; } } return n; }
  };
  function evalC4(st,me){ var mine=me===0?"R":"Y",sc=0;
    C4L.forEach(function(l){ var a=0,o=0; l.forEach(function(i){ var v=st.b[i]; if(v===mine)a++; else if(v)o++; }); if(a&&!o) sc+=a===3?50:a===2?6:1; else if(o&&!a) sc-=o===3?60:o===2?6:1; });
    for(var r=0;r<6;r++){ var v=st.b[r*7+3]; if(v) sc+=v===mine?4:-4; } return sc; }
  /* ----- REVERSI (8x8, black moves first) ----- */
  var RD=[-9,-8,-7,-1,1,7,8,9];
  function revFlips(b,i,me){ if(b[i]) return []; var op=me==="B"?"W":"B",all=[];
    RD.forEach(function(d){ var line=[],j=i; while(true){ var pr=j; j+=d; if(j<0||j>63||Math.abs((j&7)-(pr&7))>1) { line=[]; break; } if(b[j]===op) line.push(j); else { if(b[j]!==me) line=[]; break; } } all=all.concat(line); }); return all; }
  function revMovesFor(b,me){ var m=[]; for(var i=0;i<64;i++) if(!b[i]&&revFlips(b,i,me).length) m.push(i); return m; }
  E.rev={ name:"Reversi", icon:"⚫",
    init:function(){ var b=new Array(64).fill(""); b[27]=b[36]="W"; b[28]=b[35]="B"; return {b:b,t:"B"}; },
    turn:function(st){ return st.t==="B"?0:1; },
    result:function(st){ if(revMovesFor(st.b,"B").length||revMovesFor(st.b,"W").length) return null;
      var nb=0,nw=0; st.b.forEach(function(v){ if(v==="B")nb++; else if(v==="W")nw++; }); return {winner:nb>nw?0:nw>nb?1:null,reason:nb+"–"+nw}; },
    moves:function(st){ if(E.rev.result(st)) return []; var ms=revMovesFor(st.b,st.t).map(function(i){ return {f:-1,t:i}; }); return ms.length?ms:[{f:-1,t:-1}]; },
    apply:function(st,m){ var n={b:st.b.slice(),t:st.t==="B"?"W":"B"}; if(m.t<0) return n; revFlips(st.b,m.t,st.t).concat([m.t]).forEach(function(i){ n.b[i]=st.t; }); return n; },
    count:function(st){ var nb=0,nw=0; st.b.forEach(function(v){ if(v==="B")nb++; else if(v==="W")nw++; }); return [nb,nw]; }
  };
  var RW=[100,-20,10,5,5,10,-20,100,-20,-50,-2,-2,-2,-2,-50,-20,10,-2,1,1,1,1,-2,10,5,-2,1,0,0,1,-2,5,5,-2,1,0,0,1,-2,5,10,-2,1,1,1,1,-2,10,-20,-50,-2,-2,-2,-2,-50,-20,100,-20,10,5,5,10,-20,100];
  function evalRev(st,me){ var mine=me===0?"B":"W",op=me===0?"W":"B",sc=0,n=0;
    st.b.forEach(function(v,i){ if(v){ n++; sc+=(v===mine?1:-1)*RW[i]; } });
    sc+=(revMovesFor(st.b,mine).length-revMovesFor(st.b,op).length)*8;
    if(n>52){ var c=E.rev.count(st); sc+=(me===0?c[0]-c[1]:c[1]-c[0])*10; } return sc; }

  E.same=function(a,b){ return a.f===b.f&&a.t===b.t&&(a.p||"")===(b.p||"")&&((a.x==null?-1:a.x)===(b.x==null?-1:b.x)); };
  return E;
})();
/* ===== ENGINE END ===== */

/* ---------- panel, lobby, board, leaderboard ---------- */
var G={open:null, view:"lobby", poll:null, sel:-1, busy:false, lastV:-1, dir:null, dirAt:0, idx:{}, promo:null};
function gEl(id){ return document.getElementById(id); }
function gMe(){ return (CHAT&&CHAT.eid)?String(CHAT.eid):""; }
function gMeK(){ return gMe().toLowerCase(); }
function gRand(){ return Array.from(crypto.getRandomValues(new Uint8Array(8))).map(function(x){return x.toString(16).padStart(2,"0");}).join(""); }
async function gIdxPath(eid){ return "gi/"+(await chatHash("games:"+String(eid).toLowerCase()))+".json"; }
function gNick(eid,game){ var k=String(eid||"").toLowerCase(); return (game&&game.nick&&game.nick[k])||nickMap[k]||String(eid||"?"); }

(function gStyle(){
  var s=document.createElement("style");
  s.textContent=
  "#gamePanel{position:fixed;inset:0;z-index:2147483601;display:flex;align-items:center;justify-content:center;padding:14px;background:rgba(15,23,42,.35)}"+
  "#gamePanel[hidden]{display:none}"+
  "#gamePanel .gcard{background:#fff;border-radius:18px;width:min(880px,100%);height:min(680px,94vh);display:flex;flex-direction:column;overflow:hidden;box-shadow:0 30px 80px rgba(0,0,0,.45)}"+
  "#gamePanel .ghead{display:flex;align-items:center;gap:10px;padding:12px 16px;background:linear-gradient(135deg,#0f172a,#4338ca);color:#fff}"+
  "#gamePanel .ghead b{font-size:16px}#gamePanel .ghead .sp{flex:1}"+
  "#gamePanel .ghead button{border:0;background:rgba(255,255,255,.14);color:#fff;border-radius:9px;padding:6px 11px;font-weight:600;cursor:pointer}"+
  "#gamePanel .gbody{flex:1;overflow:auto;padding:16px;min-height:0}"+
  ".gsec{border:1px solid #e2e8f0;border-radius:14px;padding:14px;margin-bottom:12px;background:#f8fafc}"+
  ".gsec h3{margin:0 0 10px;font-size:13px;letter-spacing:.06em;text-transform:uppercase;color:#475569}"+
  ".gseg{display:flex;gap:6px;flex-wrap:wrap;margin-bottom:10px}.gseg button{border:1px solid #cbd5e1;background:#fff;border-radius:999px;padding:7px 14px;font-weight:600;cursor:pointer}"+
  ".gseg button.on{background:#4338ca;color:#fff;border-color:#4338ca}"+
  ".grow{display:flex;gap:8px;flex-wrap:wrap}.grow input{flex:1;min-width:160px;border:1px solid #cbd5e1;border-radius:10px;padding:9px 11px;font:inherit}"+
  ".gbtn{border:0;background:#4338ca;color:#fff;border-radius:10px;padding:9px 16px;font-weight:700;cursor:pointer}.gbtn.sec{background:#e2e8f0;color:#334155}.gbtn.red{background:#dc2626}.gbtn:disabled{opacity:.5;cursor:default}"+
  ".glist{display:flex;flex-direction:column;gap:6px}.gitem{display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:9px 12px;cursor:pointer}"+
  ".gitem:hover{border-color:#818cf8}.gitem .gi{font-size:22px;width:28px;text-align:center}.gitem .gt{flex:1;min-width:0}.gitem .gs{font-size:12px;font-weight:700;padding:3px 9px;border-radius:999px;background:#e0e7ff;color:#3730a3;white-space:nowrap}"+
  ".gitem .gs.turn{background:#dcfce7;color:#15803d}.gitem .gs.inv{background:#fef3c7;color:#92400e}.gitem .gs.done{background:#f1f5f9;color:#64748b}"+
  ".gmsg{font-size:13px;min-height:18px;margin-top:6px}.gmsg.err{color:#b91c1c}.gmsg.ok{color:#15803d}"+
  ".gplay{display:flex;gap:18px;flex-wrap:wrap;align-items:flex-start;justify-content:center}"+
  ".gside{flex:1;min-width:220px;max-width:300px}.gstatus{font-size:18px;font-weight:800;margin:4px 0 10px;color:#0f172a}"+
  ".gplayers{font-size:14px;color:#334155;line-height:1.7}.gplayers .me{font-weight:800}"+
  ".gmoves{max-height:180px;overflow:auto;font:12px ui-monospace,Menlo,monospace;color:#475569;background:#fff;border:1px solid #e2e8f0;border-radius:10px;padding:8px;margin-top:10px}"+
  ".gboard{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(440px,86vw);aspect-ratio:1;border-radius:10px;overflow:hidden;box-shadow:0 10px 30px rgba(15,23,42,.25);user-select:none}"+
  ".gsq{position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;font-size:min(42px,8.4vw);line-height:1}"+
  ".gsq.l{background:#f0d9b5}.gsq.d{background:#b58863}.gsq.dm.l{background:#f3e6c8}.gsq.dm.d{background:#5f8a4a}"+
  ".gsq.sel{box-shadow:inset 0 0 0 4px #4338ca}.gsq.last{box-shadow:inset 0 0 0 999px rgba(250,204,21,.35)}.gsq.chk{box-shadow:inset 0 0 0 999px rgba(239,68,68,.55)}"+
  ".gsq .dot{position:absolute;width:28%;height:28%;border-radius:50%;background:rgba(67,56,202,.55)}.gsq .ring{position:absolute;inset:6%;border-radius:50%;box-shadow:inset 0 0 0 5px rgba(67,56,202,.55)}"+
  ".gsq .co{position:absolute;font:600 9px Inter,sans-serif;opacity:.55;left:3px;bottom:2px}"+
  ".pw{color:#fff;text-shadow:0 0 2px #000,0 0 2px #000,0 1px 3px #000}.pb{color:#111;text-shadow:0 0 1px #fff}"+
  ".disc{width:76%;height:76%;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:min(20px,4vw)}"+
  ".disc.w{background:radial-gradient(circle at 35% 30%,#fff,#e7dcc2);box-shadow:0 3px 0 #b9a77e,0 4px 8px rgba(0,0,0,.35)}"+
  ".disc.b{background:radial-gradient(circle at 35% 30%,#5b4636,#1f1611);box-shadow:0 3px 0 #000,0 4px 8px rgba(0,0,0,.45)}"+
  ".tttb{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(3,1fr);gap:8px;width:min(330px,80vw);aspect-ratio:1}"+
  ".tttc{background:#eef2ff;border-radius:14px;display:flex;align-items:center;justify-content:center;font:900 min(64px,14vw) Inter,sans-serif;cursor:pointer;color:#4338ca}"+
  ".tttc.o{color:#db2777}.tttc.win{background:#dcfce7}"+
  ".gpromo{position:absolute;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;gap:8px;z-index:3}"+
  ".gpromo button{font-size:40px;width:64px;height:64px;border-radius:14px;border:0;background:#fff;cursor:pointer}"+
  ".glb{width:100%;border-collapse:collapse;font-size:14px}.glb th{text-align:left;font-size:11px;letter-spacing:.06em;text-transform:uppercase;color:#64748b;padding:8px;border-bottom:2px solid #e2e8f0}"+
  ".glb td{padding:9px 8px;border-bottom:1px solid #eef2f7}.glb tr.me td{background:#eef2ff;font-weight:700}.glb .rk{font-weight:800;width:44px}"+
  ".bub .gjoin{display:inline-block;margin-top:6px;border:0;background:#4338ca;color:#fff;border-radius:8px;padding:5px 12px;font-weight:700;cursor:pointer}";
  document.head.appendChild(s);
  var p=document.createElement("div"); p.id="gamePanel"; p.hidden=true;
  p.innerHTML='<div class="gcard"><div class="ghead"><b id="gTitle">🎮 MeiNote Games</b><span class="sp"></span><button type="button" id="gLobbyBtn">Games</button><button type="button" id="gClose" aria-label="Close">✕</button></div><div class="gbody" id="gBody"></div></div>';
  document.body.appendChild(p);
  p.addEventListener("mousedown",function(e){ if(e.target===p) gClose(); });
  gEl("gClose").onclick=gClose; gEl("gLobbyBtn").onclick=function(){ gShowLobby(); };
})();

function gClose(){ clearInterval(SO.tick); if(G.view==="sudoku"&&SDK.s&&!SDK.s.done){ gSdkCommitTime(); } clearInterval(SDK.tick); gEl("gamePanel").hidden=true; G.open=null; clearInterval(G.poll); G.poll=null; G.view=""; }
async function gEnsure(){
  if(!gMe()){ return "Sign in to MeiNote first."; }
  if(!(await loadChatToken())) return "Games use MeiNote messaging, which isn't set up yet — ask your admin.";
  return "";
}
async function gOpen(view,arg){
  gEl("gamePanel").hidden=false;
  if(view==="sudoku") return gSudoku(arg);
  if(view==="solo"&&SOLO[arg]) return gSolo(arg);
  if(view==="bot"&&arg) return gShowGame(arg);
  var err=await gEnsure(); G.noChat=err;
  if(err&&view!=="lobby"){ return gShowLobby(); }
  if(view==="leaderboard") return gShowLeaderboard(arg);
  if(view==="game"&&arg) return gShowGame(arg);
  return gShowLobby(arg);
}
async function gDirectory(){
  if(G.dir&&Date.now()-G.dirAt<600000) return G.dir;
  try{ await loadDirectory(); }catch(e){}
  G.dir=Object.keys(nickMap||{}); G.dirAt=Date.now(); return G.dir;
}

/* ----- lobby ----- */
async function gShowLobby(kind){
  clearInterval(G.poll); G.open=null; G.view="lobby"; gEl("gTitle").textContent="🎮 MeiNote Games";
  var k=kind&&GAMES_ENGINE[kind]?kind:(G.kind||"chess"); G.kind=k;
  var botSec=gBotLobbyHtml(), sdkSec=gSoloLobbyHtml()+gSudokuLobbyHtml();
  if(G.noChat){ gEl("gBody").innerHTML=botSec+sdkSec+'<div class="gsec"><h3>Challenge someone</h3><p class="gmsg err">'+esc(G.noChat)+'</p></div>'; gBotLobbyBind(); gSudokuLobbyBind(); gSoloLobbyBind(); return; }
  gEl("gBody").innerHTML=
    '<div class="gsec"><h3>Challenge someone</h3>'+
      '<div class="gseg" id="gKinds">'+GVS.map(function(x){ var e=GAMES_ENGINE[x]; return '<button type="button" data-k="'+x+'" class="'+(x===k?'on':'')+'">'+e.icon+' '+e.name+'</button>'; }).join("")+'</div>'+
      '<div class="grow"><input id="gOpp" list="gPeople" placeholder="Opponent\'s EID or nickname" autocomplete="off"><datalist id="gPeople"></datalist><button type="button" class="gbtn" id="gChallenge">Send challenge</button></div>'+
      '<p class="gmsg" id="gLobbyMsg"></p>'+
      '<p style="margin:4px 0 0;font-size:12px;color:#64748b">They get a chat message with a ▶ Play button. Dama = Filipino checkers: captures are compulsory, keep jumping when you can, and kings fly along the diagonals.</p></div>'+
    '<div class="gsec"><h3>Your games</h3><div class="glist" id="gList"><p style="color:#64748b;font-size:13px">Loading…</p></div></div>'+botSec+sdkSec;
  gBotLobbyBind(); gSudokuLobbyBind(); gSoloLobbyBind();
  [].forEach.call(gEl("gKinds").querySelectorAll("button"),function(b){ b.onclick=function(){ G.kind=b.dataset.k; [].forEach.call(gEl("gKinds").querySelectorAll("button"),function(x){ x.classList.toggle("on",x===b); }); }; });
  gEl("gChallenge").onclick=gChallenge;
  gEl("gOpp").addEventListener("keydown",function(e){ if(e.key==="Enter") gChallenge(); });
  gDirectory().then(function(list){ var dl=gEl("gPeople"); if(!dl) return; dl.innerHTML=list.filter(function(e){ return e!==gMeK(); }).map(function(e){ return '<option value="'+esc(e)+'">'+esc(nickMap[e]||"")+'</option>'; }).join(""); });
  await gRenderList();
  G.poll=setInterval(function(){ if(G.view==="lobby"&&!gEl("gamePanel").hidden) gRenderList(); }, 6000);
}
async function gRenderList(){
  var box=gEl("gList"); if(!box) return;
  var idx=await chatLiveJson(await gIdxPath(gMe())); var games=(idx&&idx.games)||{};
  var ids=Object.keys(games).sort(function(a,b){ return (games[b].ts||0)-(games[a].ts||0); }).slice(0,20);
  if(!ids.length){ box.innerHTML='<p style="color:#64748b;font-size:13px">No games yet. Challenge someone above!</p>'; return; }
  var live=await Promise.all(ids.map(function(id){ return games[id].status==="done"||games[id].status==="declined"?Promise.resolve(null):chatLiveJson("g/"+id+".json"); }));
  box.innerHTML=ids.map(function(id,i){
    var m=games[id], g=live[i], e=GAMES_ENGINE[m.kind]||{icon:"🎮",name:m.kind}, opp=m.opp, st, cls="";
    if(g){ var mi=g.p.map(function(x){return String(x).toLowerCase();}).indexOf(gMeK());
      if(g.status==="invited"){ st=mi===1?"Invitation — tap to accept":"Waiting for them to accept"; cls="inv"; }
      else if(g.status==="active"){ var t=GAMES_ENGINE[g.kind].turn(g.state); st=t===mi?"Your turn":"Their turn"; cls=t===mi?"turn":""; }
      else st=gResultText(g,mi), cls="done";
    } else { st=m.result||(m.status==="declined"?"Declined":"Finished"); cls="done"; }
    return '<div class="gitem" data-g="'+esc(id)+'"><span class="gi">'+e.icon+'</span><span class="gt"><b>'+esc(e.name)+'</b> vs '+esc(gNick(opp,g))+'<br><span style="font-size:12px;color:#64748b">'+new Date(m.ts||0).toLocaleString()+'</span></span><span class="gs '+cls+'">'+esc(st)+'</span></div>';
  }).join("");
  [].forEach.call(box.querySelectorAll("[data-g]"),function(el){ el.onclick=function(){ gShowGame(el.dataset.g); }; });
}
function gResultText(g,mi){
  if(g.status==="declined") return "Declined";
  var r=g.result||{}; if(r.winner==null) return "Draw";
  return r.winner===mi?"You won":"You lost";
}
async function gChallenge(){
  var msg=gEl("gLobbyMsg"), raw=(gEl("gOpp").value||"").trim(); msg.className="gmsg";
  if(!raw){ msg.className="gmsg err"; msg.textContent="Type your opponent's EID."; return; }
  var opp=raw; var lower=raw.toLowerCase();
  if(!nickMap[lower]){ var hit=Object.keys(nickMap).filter(function(e){ return (nickMap[e]||"").toLowerCase()===lower; }); if(hit.length===1) opp=hit[0]; }
  if(opp.toLowerCase()===gMeK()){ msg.className="gmsg err"; msg.textContent="Pick someone else — you can't play yourself."; return; }
  if(!/^[A-Za-z0-9._-]{3,}$/.test(opp)){ msg.className="gmsg err"; msg.textContent="That doesn't look like an EID."; return; }
  gEl("gChallenge").disabled=true; msg.textContent="Checking "+opp+"…";
  if(!nickMap[opp.toLowerCase()]){ var acc=null; try{ acc=await cloudAccount(opp); }catch(e){}
    if(!acc){ var al=await loadAccess(); if(!(al&&al.users&&al.users[opp.toLowerCase()])){ msg.className="gmsg err"; msg.textContent="No MeiNote account found for “"+raw+"”. Check the EID (nicknames work once the list loads)."; gEl("gChallenge").disabled=false; return; } }
    else if(acc.eid) opp=acc.eid; }
  msg.textContent="Sending challenge…";
  var kind=G.kind||"chess", id=gRand(), me=gMe(), now=Date.now(), nick={};
  nick[gMeK()]=(curUser&&curUser.nick)||""; nick[opp.toLowerCase()]=nickMap[opp.toLowerCase()]||"";
  var game={id:id,kind:kind,p:[me,opp],nick:nick,state:GAMES_ENGINE[kind].init(),v:0,status:"invited",moves:[],ts:now,updated:now};
  var ok=await chatPutRetry("g/"+id+".json",function(o){ Object.assign(o,game); },"game "+kind);
  if(!ok){ msg.className="gmsg err"; msg.textContent="Couldn't create the game — try again."; gEl("gChallenge").disabled=false; return; }
  await Promise.all([gIndex(me,id,{kind:kind,opp:opp,ts:now,status:"invited"}), gIndex(opp,id,{kind:kind,opp:me,ts:now,status:"invited",by:me,nick:nick[gMeK()]||""})]);
  var text="🎮 I challenged you to "+GAMES_ENGINE[kind].name+"! [[game:"+id+"]]";
  try{ await chatWrite(opp,{id:"m"+now+Math.random().toString(36).slice(2,6),from:me,to:opp,text:text,ts:now}); }catch(e){}
  gEl("gChallenge").disabled=false; msg.className="gmsg ok"; msg.textContent="Challenge sent to "+gNick(opp)+"! It starts when they accept.";
  gShowGame(id);
}
function gIndex(eid,id,entry){ return gIdxPath(eid).then(function(p){ return chatPutRetry(p,function(o){ o.games=o.games||{}; o.games[id]=Object.assign(o.games[id]||{},entry); var ks=Object.keys(o.games); if(ks.length>60){ ks.sort(function(a,b){return (o.games[a].ts||0)-(o.games[b].ts||0);}).slice(0,ks.length-60).forEach(function(k){ delete o.games[k]; }); } },"games"); }); }

/* ----- a game ----- */
async function gShowGame(id){
  clearInterval(G.poll); G.view="game"; G.sel=-1; G.promo=null; G.lastV=-1;
  gEl("gamePanel").hidden=false;
  if(String(id).indexOf("bot-")===0){ var bg=gBots()[id]; if(!bg){ return gShowLobby(); } G.open=bg; gRenderGame(); gBotMaybe(); return; }
  gEl("gBody").innerHTML='<p style="color:#64748b">Loading game…</p>';
  var g=await chatLiveJson("g/"+id+".json"); if(!g&&(await loadChatToken())){ var r=await chatApiGet("g/"+id+".json"); g=r&&r.json; }
  if(!g){ gEl("gBody").innerHTML='<p class="gmsg err">That game couldn\'t be found.</p>'; return; }
  G.open=g; gRenderGame();
  G.poll=setInterval(gPoll, 2500);
}
async function gPoll(){
  if(!G.open||G.open.bot||gEl("gamePanel").hidden||G.busy) return;
  var g=await chatLiveJson("g/"+G.open.id+".json");
  if(g&&g.id===G.open.id&&((g.v||0)>(G.open.v||0)||g.status!==G.open.status)){ G.open=g; G.sel=-1; gRenderGame(); if(g.status==="done") gSound(); }
}
function gMyIdx(g){ return g.p.map(function(x){return String(x).toLowerCase();}).indexOf(gMeK()); }
function gRenderGame(){
  var g=G.open, E=GAMES_ENGINE[g.kind], mi=gMyIdx(g), turn=E.turn(g.state), mine=(g.status==="active"&&turn===mi&&mi>=0);
  gEl("gTitle").textContent=E.icon+" "+E.name+" · vs "+gNick(g.p[mi===0?1:0],g);
  var status;
  if(g.status==="invited") status=mi===1?"You've been challenged!":"Waiting for "+gNick(g.p[1],g)+" to accept…";
  else if(g.status==="declined") status="Challenge declined.";
  else if(g.status==="done"){ var r=g.result||{}; status=(r.winner==null?"Draw":(r.winner===mi?"🏆 You won!":(mi<0?gNick(g.p[r.winner],g)+" won":"You lost")))+(r.reason?" — "+r.reason:""); }
  else status=mine?"Your turn":(mi<0?"Spectating":(g.bot?"🤖 MeiBot is thinking…":"Waiting for "+gNick(g.p[turn],g)+"…"));
  if(g.status==="active"&&g.kind==="chess"&&E.inCheck(g.state)) status+=" · Check!";
  if(g.status==="active"&&g.kind==="dama"&&g.state.chain>=0&&mine) status="Keep jumping!";
  var labels=g.kind==="chess"?["White","Black"]:g.kind==="dama"?["Light","Dark"]:g.kind==="c4"?["🔴 Red","🟡 Yellow"]:g.kind==="rev"?["⚫ Black","⚪ White"]:g.kind==="scr"?["Player 1","Player 2"]:["X","O"];
  if(g.kind==="rev"){ var rc=E.count(g.state); labels=["⚫ Black ("+rc[0]+")","⚪ White ("+rc[1]+")"]; if(mine&&E.moves(g.state)[0].t<0) status="No moves — you must pass."; }
  if(g.kind==="scr"&&g.status==="active") status+=" · Bag: "+g.state.bag.length;
  var side='<div class="gside"><div class="gstatus" id="gStatus">'+esc(status)+'</div>'+
    '<div class="gplayers">'+g.p.map(function(x,i){ return '<div class="'+(i===mi?'me':'')+'">'+(g.status==="active"&&i===turn?"▶ ":"")+labels[i]+': '+esc(gNick(x,g))+(i===mi?" (you)":"")+(g.kind==="scr"?' · <b>'+g.state.sc[i]+' pts</b>':'')+'</div>'; }).join("")+'</div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px">'+
      (g.status==="invited"&&mi===1?'<button type="button" class="gbtn" id="gAccept">Accept</button><button type="button" class="gbtn sec" id="gDecline">Decline</button>':'')+
      (g.status==="active"&&mi>=0?'<button type="button" class="gbtn red" id="gResign">Resign</button>':'')+
      (g.status==="done"&&mi>=0?'<button type="button" class="gbtn" id="gRematch">Rematch</button>':'')+
      '<button type="button" class="gbtn sec" id="gBack">← Games</button></div>'+
    '<p class="gmsg" id="gGameMsg"></p>'+
    (g.moves&&g.moves.length?'<div class="gmoves">'+g.moves.map(function(m,i){ return (i+1)+". "+esc(m); }).join("<br>")+'</div>':'')+'</div>';
  if(g.kind==="scr"){ var sv=g.id+":"+(g.v||0); if(G.scrV!==sv){ G.scrV=sv; G.scr={placed:[],sel:-1,swap:false,sw:{}}; } }
  gEl("gBody").innerHTML='<div class="gplay"><div style="position:relative" id="gBoardWrap">'+gBoardHtml(g,mi,mine)+'</div>'+side+'</div>';
  var mv=gEl("gBody").querySelector(".gmoves"); if(mv) mv.scrollTop=mv.scrollHeight;
  gBind(g,mi,mine);
}
function gBoardHtml(g,mi,mine){
  var E=GAMES_ENGINE[g.kind], st=g.state, legal=mine?E.moves(st):[], last=g.last||{};
  if(g.kind==="c4") return gC4Html(g,st,mine);
  if(g.kind==="rev") return gRevHtml(g,st,legal);
  if(g.kind==="scr") return gScrHtml(g,mi,mine);
  if(g.kind==="ttt"){
    var res=E.result(st), win=(res&&res.line)||[];
    return '<div class="tttb">'+st.b.map(function(v,i){ return '<div class="tttc'+(v==="O"?' o':'')+(win.indexOf(i)>=0?' win':'')+'" data-sq="'+i+'">'+(v||"")+'</div>'; }).join("")+'</div>';
  }
  var flip=(mi===1), targets={}, from={};
  legal.forEach(function(m){ from[m.f]=1; if(m.f===G.sel) targets[m.t]=1; });
  var chk=(g.kind==="chess"&&g.status==="active"&&E.inCheck(st))?st.b.indexOf(st.t==="w"?"K":"k"):-1;
  var h='<div class="gboard">';
  for(var vi=0;vi<64;vi++){
    var i=flip?63-vi:vi, r=i>>3,c=i&7, dark=(r+c)%2===1, p=st.b[i];
    var cls="gsq "+(dark?"d":"l")+(g.kind==="dama"?" dm":"")+(i===G.sel?" sel":"")+((i===last.f||i===last.t)?" last":"")+(i===chk?" chk":"");
    var inner="";
    if(g.kind==="chess"&&p){ var W=p===p.toUpperCase(); inner='<span class="'+(W?'pw':'pb')+'">'+({K:"♚",Q:"♛",R:"♜",B:"♝",N:"♞",P:"♟"})[p.toUpperCase()]+'</span>'; }
    if(g.kind==="dama"&&p){ var w=p.toLowerCase()==="w"; inner='<span class="disc '+(w?'w':'b')+'">'+(p===p.toUpperCase()?'👑':'')+'</span>'; }
    if(targets[i]) inner+=(p?'<span class="ring"></span>':'<span class="dot"></span>');
    if((flip?(vi%8===0):(c===0))&&g.kind==="chess") inner+='<span class="co">'+(8-r)+'</span>';
    h+='<div class="'+cls+'" data-sq="'+i+'">'+inner+'</div>';
  }
  return h+'</div>';
}
function gBind(g,mi,mine){
  var b=gEl("gBack"); if(b) b.onclick=function(){ gShowLobby(); };
  var a=gEl("gAccept"); if(a) a.onclick=function(){ gSetStatus("active"); };
  var d=gEl("gDecline"); if(d) d.onclick=function(){ gSetStatus("declined"); };
  var rs=gEl("gResign"); if(rs) rs.onclick=function(){ if(rs.dataset.sure){ gResign(); } else { rs.dataset.sure="1"; rs.textContent="Tap again to resign"; setTimeout(function(){ if(rs){ rs.textContent="Resign"; delete rs.dataset.sure; } },3000); } };
  var rm=gEl("gRematch"); if(rm&&g.bot) rm.onclick=function(){ gBotStart(g.kind,g.bot.level,mi===0?"second":"first"); };
  if(rm&&!g.bot) rm.onclick=function(){ G.kind=g.kind; gShowLobby(g.kind); setTimeout(function(){ var o=gEl("gOpp"); if(o){ o.value=g.p[mi===0?1:0]; gChallenge(); } },50); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-sq]"),function(el){ el.onclick=function(){ if(mine) gClickSq(+el.dataset.sq); }; });
  var ps=gEl("gRevPass"); if(ps) ps.onclick=function(){ gMove({f:-1,t:-1}); };
  if(g.kind==="scr") gScrBind(g,mi,mine);
}
function gClickSq(i){
  var g=G.open, E=GAMES_ENGINE[g.kind], legal=E.moves(g.state);
  if(g.kind==="ttt"||g.kind==="rev"){ var m=legal.find(function(x){return x.t===i;}); if(m) gMove(m); return; }
  if(g.kind==="c4"){ var mc=legal.find(function(x){return x.t===i%7;}); if(mc) gMove(mc); return; }
  var picks=legal.filter(function(m){ return m.f===G.sel&&m.t===i; });
  if(picks.length){
    if(picks.length>1&&g.kind==="chess"){ return gPromo(picks); }
    return gMove(picks[0]);
  }
  if(legal.some(function(m){ return m.f===i; })){ G.sel=i; gRenderGame(); }
  else if(G.sel>=0){ G.sel=-1; gRenderGame(); }
  else if(g.kind==="dama"&&legal.length&&legal[0].x!=null){ var gm=gEl("gGameMsg"); if(gm){ gm.className="gmsg err"; gm.textContent="A capture is available — you must take it."; } }
}
function gPromo(picks){
  var w=gEl("gBoardWrap"), white=GAMES_ENGINE.chess.turn(G.open.state)===0, sym={Q:"♛",R:"♜",B:"♝",N:"♞"};
  var o=document.createElement("div"); o.className="gpromo";
  o.innerHTML=["Q","R","B","N"].map(function(q){ return '<button type="button" data-q="'+q+'"><span class="'+(white?'pw':'pb')+'">'+sym[q]+'</span></button>'; }).join("");
  w.appendChild(o);
  [].forEach.call(o.querySelectorAll("button"),function(b){ b.onclick=function(){ var m=picks.find(function(x){return x.p===b.dataset.q;}); o.remove(); gMove(m); }; });
}
function gMoveText(g,m){
  var f=function(i){ return "abcdefgh"[i&7]+(8-(i>>3)); };
  if(g.kind==="c4") return (g.state.t==="R"?"🔴":"🟡")+" column "+(m.t+1);
  if(g.kind==="rev") return (g.state.t==="B"?"⚫ ":"⚪ ")+(m.t<0?"pass":f(m.t));
  if(g.kind==="scr"){ var who=gNick(g.p[g.state.t],g); if(m.k==="pass") return who+" passed"; if(m.k==="swap") return who+" swapped "+m.l.length+" tile"+(m.l.length>1?"s":"");
    var c=GAMES_ENGINE.scr.check(g.state,m.tiles); return who+": "+(c.ok?c.words.map(function(w){ return w.w.toUpperCase(); }).join(", ")+" +"+c.score+(c.bingo?" 🎉 BINGO":""):"?"); }
  if(g.kind==="ttt") return (g.state.t)+" → "+["top-left","top","top-right","left","centre","right","bottom-left","bottom","bottom-right"][m.t];
  return f(m.f)+(m.x!=null&&m.x>=0?"×":"-")+f(m.t)+(m.p?"="+m.p:"");
}
async function gMove(m){
  if(G.open&&G.open.bot) return gBotPlay(m);
  if(G.busy) return; G.busy=true;
  var g=G.open, id=g.id, E=GAMES_ENGINE[g.kind], mi=gMyIdx(g), msg=gEl("gGameMsg");
  // optimistic local update so the move appears instantly
  var local=JSON.parse(JSON.stringify(g)); local.state=E.apply(g.state,m); local.v=(g.v||0)+1; local.last=g.kind==="scr"?{tiles:(m.tiles||[]).map(function(t){return t.i;})}:{f:m.f,t:m.t}; local.moves=(g.moves||[]).concat([gMoveText(g,m)]);
  var res=E.result(local.state); if(res){ local.status="done"; local.result=res; }
  G.open=local; G.sel=-1; gRenderGame();
  var conflict=false;
  var ok=await chatPutRetry("g/"+id+".json",function(o){
    if(!o||o.status!=="active"||(o.v||0)!==(g.v||0)||E.turn(o.state)!==mi||!(g.kind==="scr"?E.shapeOk(o.state,m):E.moves(o.state).some(function(x){return GAMES_ENGINE.same(x,m);}))){ conflict=true; return false; }
    o.state=local.state; o.v=local.v; o.last=local.last; o.moves=local.moves; o.updated=Date.now();
    if(res){ o.status="done"; o.result=res; }
    local=o;
  },"move");
  if(ok&&!conflict) chatLiveSet("g/"+id+".json",local);
  G.busy=false;
  if(conflict||!ok){ var fresh=await chatLiveJson("g/"+id+".json"); if(fresh) G.open=fresh; gRenderGame(); var gm=gEl("gGameMsg"); if(gm){ gm.className="gmsg err"; gm.textContent=conflict?"The board changed — refreshed.":"Couldn't send your move — tap again."; } return; }
  if(res) gFinish(local);
  else { var nxt=g.p[E.turn(local.state)], t=Date.now();                       // tell the other player it's their move
    if(String(nxt).toLowerCase()!==gMeK()){ gIndex(nxt,id,{status:"active",turn:String(nxt).toLowerCase(),tts:t,ev:"move",nick:(curUser&&curUser.nick)||""}); gIndex(gMe(),id,{status:"active",turn:"",tts:t}); } }
}
async function gSetStatus(s){
  var g=G.open, mi=gMyIdx(g); if(mi!==1||G.busy) return;
  G.busy=true; var msg=gEl("gGameMsg"), btns=gEl("gBody").querySelectorAll("#gAccept,#gDecline");
  [].forEach.call(btns,function(b){ b.disabled=true; }); if(msg){ msg.className="gmsg"; msg.textContent=s==="active"?"Starting the game…":"Declining…"; }
  var saved=null, already=null;
  var ok=await chatPutRetry("g/"+g.id+".json",function(o){ if(!o||!o.id){ return false; } if(o.status!=="invited"){ already=o; return false; } o.status=s; o.updated=Date.now(); saved=o; },"game "+s);
  G.busy=false;
  if(!ok&&!already){ [].forEach.call(btns,function(b){ b.disabled=false; }); if(msg){ msg.className="gmsg err"; msg.textContent="Couldn't reach the server — tap again."; } return; }
  if(already){ G.open=already; gRenderGame(); return; }
  chatLiveSet("g/"+g.id+".json",saved); G.open=saved; gRenderGame();
  if(s==="declined"){ await Promise.all(g.p.map(function(x,i){ return gIndex(x,g.id,{status:"declined",result:"Declined"}); })); }
  if(s==="active"){ var t=Date.now(); gIndex(g.p[1],g.id,{status:"active",turn:"",tts:t}); gIndex(g.p[0],g.id,{status:"active",turn:String(g.p[0]).toLowerCase(),tts:t,ev:"accepted",nick:(curUser&&curUser.nick)||""}); }
}
async function gResign(){
  var g=G.open, mi=gMyIdx(g); if(mi<0||g.status!=="active") return;
  if(g.bot){ g.status="done"; g.result={winner:mi===0?1:0,reason:"resigned"}; gBotSave(g); gRenderGame(); return; }
  var res={winner:mi===0?1:0, reason:"resigned"};
  await chatPutRetry("g/"+g.id+".json",function(o){ if(o.status==="active"){ o.status="done"; o.result=res; o.updated=Date.now(); } },"resign");
  g.status="done"; g.result=res; G.open=g; gRenderGame(); gFinish(g);
}
async function gFinish(g){
  var r=g.result||{};
  await Promise.all(g.p.map(function(x,i){ return gIndex(x,g.id,{status:"done",turn:"",tts:Date.now(),ev:(String(x).toLowerCase()===gMeK()?"":"over"),result:(r.winner==null?"Draw":(r.winner===i?"Won":"Lost")),nick:(curUser&&curUser.nick)||""}); }));
  await chatPutRetry("lb.json",function(o){
    o.players=o.players||{}; o.counted=o.counted||{}; if(o.counted[g.id]) return; o.counted[g.id]=Date.now();
    g.p.forEach(function(x,i){ var k=String(x).toLowerCase(), pl=o.players[k]=o.players[k]||{eid:x,stats:{}};
      pl.nick=(g.nick&&g.nick[k])||pl.nick||""; var s=pl.stats[g.kind]=pl.stats[g.kind]||{w:0,l:0,d:0};
      if(r.winner==null) s.d++; else if(r.winner===i) s.w++; else s.l++; pl.last=Date.now(); });
  },"leaderboard");
  gSound();
}
function gSound(){ try{ beepTwice(); }catch(e){} }

/* ----- game notifications (works even if the challenge arrived while you were offline) ----- */
function gNotified(){ try{ return JSON.parse(localStorage.getItem("meinote.games.notified")||"{}"); }catch(e){ return {}; } }
function gSetNotified(o){ try{ localStorage.setItem("meinote.games.notified",JSON.stringify(o)); }catch(e){} }
function gToast(title,text,id,sticky){
  var t=document.createElement("div"); t.className="toast"; t.style.borderLeftColor="#4338ca"; t.style.cursor="pointer";
  var b=document.createElement("b"); b.textContent=title; b.style.color="#4338ca"; t.appendChild(b);
  t.appendChild(document.createTextNode(text));
  var go=document.createElement("button"); go.type="button"; go.className="gjoin"; go.style.marginTop="8px"; go.style.display="block"; go.textContent="▶ Play";
  t.appendChild(go);
  var x=document.createElement("button"); x.type="button"; x.textContent="×"; x.title="Dismiss";
  x.style.cssText="position:absolute;top:6px;right:8px;border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:#64748b";
  x.onclick=function(ev){ ev.stopPropagation(); t.remove(); }; t.appendChild(x);
  t.onclick=function(){ t.remove(); gOpen("game",id); };
  var host=document.getElementById("toasts")||document.body; host.appendChild(t);
  if(!sticky) setTimeout(function(){ if(t.parentNode) t.remove(); }, 45000);     // challenges stay until answered or dismissed
}
var gWatching=false;
async function gWatch(){
  if(gWatching||!gMe()||!CFG.chatRaw) return; gWatching=true;
  try{
    var idx=await chatLiveJson(await gIdxPath(gMe())), games=(idx&&idx.games)||{}, seen=gNotified(), me=gMeK(), now=Date.now(), changed=false, fresh=[];
    Object.keys(games).forEach(function(id){
      var m=games[id], ts=Math.max(m.ts||0,m.tts||0), name=GAMES_ENGINE[m.kind]?GAMES_ENGINE[m.kind].name:"a game", who=m.nick||gNick(m.opp);
      if(now-ts>86400000||(seen[id]||0)>=ts) return;                                     // old, or already told
      if(G.open&&G.open.id===id&&!gEl("gamePanel").hidden){ seen[id]=ts; changed=true; return; }   // they're looking at it
      var msg=null;
      if(m.status==="invited"&&m.by&&String(m.by).toLowerCase()!==me) msg=["🎮 Game challenge", who+" challenged you to "+name+"!"];
      else if(m.status==="active"&&m.turn===me) msg=[m.ev==="accepted"?"🎮 Challenge accepted":"🎮 Your move", m.ev==="accepted"?(who+" accepted — you move first in "+name+"."):("It's your turn in "+name+" vs "+who+".")];
      else if(m.status==="done"&&m.ev==="over") msg=["🏁 Game over", name+" vs "+who+": you "+String(m.result||"").toLowerCase()+"."];
      if(msg){ fresh.push([msg,id]); }
      seen[id]=ts; changed=true;
    });
    if(changed) gSetNotified(seen);
    fresh.slice(0,3).forEach(function(f){ gToast(f[0][0]," "+f[0][1],f[1],f[0][0].indexOf("challenge")>=0); });
    if(fresh.length){ try{ beepTwice(); }catch(e){} }
  }catch(e){}finally{ gWatching=false; }
}
setInterval(gWatch, 15000); setTimeout(gWatch, 4000);


var GVS=["chess","dama","ttt","c4","rev","scr"];
/* ----- vs MeiBot (local only, never touches the leaderboard) ----- */
var BOTLV={easy:"Easy",medium:"Medium",hard:"Hard"};
function gBots(){ try{ return JSON.parse(localStorage.getItem("meinote.games.bots")||"{}"); }catch(e){ return {}; } }
function gBotSave(g){ var all=gBots(); all[g.id]=g; var ks=Object.keys(all).sort(function(a,b){ return (all[b].updated||0)-(all[a].updated||0); }); ks.slice(12).forEach(function(k){ delete all[k]; }); try{ localStorage.setItem("meinote.games.bots",JSON.stringify(all)); }catch(e){} }
function gBotLobbyHtml(){
  var k=G.botKind||"chess", lv=G.botLv||"medium", sd=G.botSide||"first";
  var mine=gBots(), live=Object.keys(mine).map(function(id){ return mine[id]; }).filter(function(g){ return g.status==="active"; }).sort(function(a,b){ return (b.updated||0)-(a.updated||0); }).slice(0,5);
  return '<div class="gsec"><h3>🤖 Play MeiBot</h3>'+
    '<div class="gseg" id="gBotKinds">'+GVS.map(function(x){ var e=GAMES_ENGINE[x]; return '<button type="button" data-k="'+x+'" class="'+(x===k?'on':'')+'">'+e.icon+' '+e.name+'</button>'; }).join("")+'</div>'+
    '<div class="gseg" id="gBotLv">'+Object.keys(BOTLV).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===lv?'on':'')+'">'+({easy:"🙂",medium:"😐",hard:"😈"})[x]+' '+BOTLV[x]+'</button>'; }).join("")+'</div>'+
    '<div class="gseg" id="gBotSide">'+[["first","I move first"],["second","Bot moves first"],["random","Random"]].map(function(x){ return '<button type="button" data-k="'+x[0]+'" class="'+(x[0]===sd?'on':'')+'">'+x[1]+'</button>'; }).join("")+'</div>'+
    '<button type="button" class="gbtn" id="gBotGo">Start game</button>'+
    (live.length?'<div class="glist" style="margin-top:10px">'+live.map(function(g){ var e=GAMES_ENGINE[g.kind]; return '<div class="gitem" data-bot="'+esc(g.id)+'"><span class="gi">'+e.icon+'</span><span class="gt"><b>'+esc(e.name)+'</b> vs MeiBot ('+BOTLV[g.bot.level]+')<br><span style="font-size:12px;color:#64748b">'+new Date(g.updated||0).toLocaleString()+'</span></span><span class="gs turn">Continue</span></div>'; }).join("")+'</div>':'')+
    '<p style="margin:8px 0 0;font-size:12px;color:#64748b">Practice games stay on this PC and don\'t count on the leaderboard.</p></div>';
}
function gSeg(id,key){ var box=gEl(id); if(!box) return; [].forEach.call(box.querySelectorAll("button"),function(b){ b.onclick=function(){ G[key]=b.dataset.k; [].forEach.call(box.querySelectorAll("button"),function(x){ x.classList.toggle("on",x===b); }); }; }); }
function gBotLobbyBind(){
  gSeg("gBotKinds","botKind"); gSeg("gBotLv","botLv"); gSeg("gBotSide","botSide");
  var go=gEl("gBotGo"); if(go) go.onclick=function(){ gBotStart(G.botKind||"chess",G.botLv||"medium",G.botSide||"first"); };
  [].forEach.call(document.querySelectorAll("#gBody [data-bot]"),function(el){ el.onclick=function(){ gShowGame(el.dataset.bot); }; });
}
function gBotStart(kind,level,side){
  if(side==="random") side=Math.random()<0.5?"first":"second";
  var me=gMe()||"you", now=Date.now(), nick={}; nick[me.toLowerCase()]=(curUser&&curUser.nick)||"You"; nick.meibot="MeiBot ("+BOTLV[level]+")";
  var g={id:"bot-"+now.toString(36)+gRand().slice(0,4),kind:kind,p:side==="first"?[me,"meibot"]:["meibot",me],nick:nick,state:GAMES_ENGINE[kind].init(),v:0,status:"active",moves:[],ts:now,updated:now,bot:{level:level}};
  gBotSave(g); gShowGame(g.id);
}
function gBotApply(g,m){
  var E=GAMES_ENGINE[g.kind]; g.moves=(g.moves||[]).concat([gMoveText(g,m)]); g.state=E.apply(g.state,m); g.v=(g.v||0)+1; g.last=g.kind==="scr"?{tiles:(m.tiles||[]).map(function(t){return t.i;})}:{f:m.f,t:m.t}; g.updated=Date.now();
  var res=E.result(g.state); if(res){ g.status="done"; g.result=res; }
}
function gBotPlay(m){
  var g=G.open; if(!g||g.status!=="active") return;
  gBotApply(g,m); G.sel=-1; gBotSave(g); gRenderGame();
  if(g.status==="done") return gSound();
  gBotMaybe();
}
function gBotMaybe(){
  var g=G.open; if(!g||!g.bot||g.status!=="active") return;
  var E=GAMES_ENGINE[g.kind], botIdx=g.p.indexOf("meibot"); if(E.turn(g.state)!==botIdx) return;
  var id=g.id, v=g.v;
  setTimeout(function(){
    if(!G.open||G.open.id!==id||G.open.v!==v||G.open.status!=="active") return;
    var go=function(m){ if(!m||!G.open||G.open.id!==id||G.open.v!==v) return;
    gBotApply(g,m); gBotSave(g);
    if(G.open&&G.open.id===id){ gRenderGame(); if(g.status==="done") gSound(); else gBotMaybe(); } };   // dama: keep jumping
    if(g.kind==="scr") gDict().then(function(d){ go(GAMES_ENGINE.scr.bot(g.state,d,g.bot.level)); }).catch(function(){ go({k:"pass"}); });
    else go(GAMES_ENGINE.botMove(g.kind,g.state,g.bot.level));
  }, g.kind==="ttt"?450:350);
}

/* ----- Sudoku ----- */
function gSdkLoad(){ try{ return JSON.parse(localStorage.getItem("meinote.games.sudoku")||"null"); }catch(e){ return null; } }
function gSdkSave(s){ try{ localStorage.setItem("meinote.games.sudoku",JSON.stringify(s)); }catch(e){} }
function gSudokuLobbyHtml(){
  var s=gSdkLoad(), cont=s&&!s.done;
  return '<div class="gsec"><h3>🔢 Sudoku</h3><div class="gseg" id="gSdkLv">'+
    [["easy","🙂 Easy"],["medium","😐 Medium"],["hard","😈 Hard"]].map(function(x){ return '<button type="button" data-lv="'+x[0]+'">'+x[1]+'</button>'; }).join("")+
    (cont?'<button type="button" data-lv="continue" class="on">▶ Continue ('+esc(s.level)+', '+gSdkClock(s.ms||0)+')</button>':'')+
    '</div><p style="margin:0;font-size:12px;color:#64748b">Fill every row, column and 3×3 box with 1–9. Your best times go on the Sudoku leaderboard.</p></div>';
}
function gSudokuLobbyBind(){ [].forEach.call(document.querySelectorAll("#gSdkLv button"),function(b){ b.onclick=function(){ gSudoku(b.dataset.lv); }; }); }
function gSdkClock(ms){ var s=Math.floor(ms/1000); return Math.floor(s/60)+":"+String(s%60).padStart(2,"0"); }
var SDK={s:null,sel:-1,notes:false,tick:null,started:0};
function gSudoku(level){
  clearInterval(G.poll); clearInterval(SDK.tick); G.open=null; G.view="sudoku";
  var s=gSdkLoad();
  if(level&&level!=="continue"&&BOTLV[level]){ var p=GAMES_ENGINE.sudoku.make(level); s={level:level,puzzle:p.puzzle,solution:p.solution,cells:p.puzzle.slice(),notes:{},mistakes:0,hints:0,ms:0,done:false,id:Date.now().toString(36)}; gSdkSave(s); }
  if(!s){ return gShowLobby(); }
  SDK.s=s; SDK.sel=-1; SDK.started=Date.now();
  gEl("gTitle").textContent="🔢 Sudoku · "+BOTLV[s.level];
  gSdkRender();
  SDK.tick=setInterval(function(){ if(G.view!=="sudoku"||gEl("gamePanel").hidden||SDK.s.done){ return; } var t=gEl("sdkTime"); if(t) t.textContent=gSdkClock(gSdkMs()); }, 1000);
}
function gSdkMs(){ return (SDK.s.ms||0)+(SDK.s.done?0:Date.now()-SDK.started); }
function gSdkCommitTime(){ SDK.s.ms=gSdkMs(); SDK.started=Date.now(); gSdkSave(SDK.s); }
(function(){ var st=document.createElement("style"); st.textContent=
  ".sdk{display:grid;grid-template-columns:repeat(9,1fr);grid-template-rows:repeat(9,1fr);width:min(432px,88vw);aspect-ratio:1;border:3px solid #1e1b4b;border-radius:10px;overflow:hidden;background:#fff;user-select:none}"+
  ".sdkc{display:flex;align-items:center;justify-content:center;border-right:1px solid #cbd5e1;border-bottom:1px solid #cbd5e1;font:700 min(24px,5vw) Inter,sans-serif;color:#4338ca;cursor:pointer;position:relative}"+
  ".sdkc.g{color:#0f172a}.sdkc.c3{border-right:2px solid #1e1b4b}.sdkc.r3{border-bottom:2px solid #1e1b4b}"+
  ".sdkc.peer{background:#eef2ff}.sdkc.same{background:#c7d2fe}.sdkc.sel{background:#a5b4fc}.sdkc.bad{color:#dc2626;background:#fee2e2}"+
  ".sdkc .nt{position:absolute;inset:2px;display:grid;grid-template-columns:repeat(3,1fr);font:600 min(9px,2vw) Inter,sans-serif;color:#64748b}.sdkc .nt span{display:flex;align-items:center;justify-content:center}"+
  ".sdkpad{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-top:10px}.sdkpad button{border:0;background:#eef2ff;color:#3730a3;border-radius:10px;padding:10px 0;font:800 18px Inter,sans-serif;cursor:pointer}"+
  ".sdkpad button.on{background:#4338ca;color:#fff}.sdkpad button.dim{opacity:.35}.sdkpad .w{font-size:12px}";
  document.head.appendChild(st); })();
function gSdkRender(){
  var s=SDK.s, sel=SDK.sel, selV=sel>=0?s.cells[sel]:0, counts={};
  s.cells.forEach(function(v){ if(v) counts[v]=(counts[v]||0)+1; });
  var h='<div class="sdk" id="sdkGrid">';
  for(var i=0;i<81;i++){
    var r=(i/9)|0,c=i%9,v=s.cells[i],giv=!!s.puzzle[i], cls="sdkc"+(giv?" g":"")+(c%3===2&&c<8?" c3":"")+(r%3===2&&r<8?" r3":"");
    if(sel>=0){ var sr=(sel/9)|0,sc=sel%9; if(i===sel) cls+=" sel"; else if(selV&&v===selV) cls+=" same"; else if(r===sr||c===sc||(((r/3)|0)===((sr/3)|0)&&((c/3)|0)===((sc/3)|0))) cls+=" peer"; }
    if(v&&!giv&&v!==s.solution[i]) cls+=" bad";
    var inner=v?String(v):"";
    if(!v&&s.notes[i]&&s.notes[i].length){ inner='<span class="nt">'+[1,2,3,4,5,6,7,8,9].map(function(n){ return '<span>'+(s.notes[i].indexOf(n)>=0?n:"")+'</span>'; }).join("")+'</span>'; }
    h+='<div class="'+cls+'" data-c="'+i+'">'+inner+'</div>';
  }
  h+='</div><div class="sdkpad">'+[1,2,3,4,5,6,7,8,9].map(function(n){ return '<button type="button" data-n="'+n+'" class="'+((counts[n]||0)>=9?'dim':'')+'">'+n+'</button>'; }).join("")+
    '<button type="button" data-n="0" class="w">⌫ Erase</button></div>'+
    '<div class="sdkpad" style="grid-template-columns:repeat(2,1fr)"><button type="button" id="sdkNotes" class="w'+(SDK.notes?' on':'')+'">✏️ Notes '+(SDK.notes?'ON':'OFF')+'</button><button type="button" id="sdkHint" class="w">💡 Hint</button></div>';
  var status=s.done?"🎉 Solved in "+gSdkClock(s.ms)+"!":"⏱ <span id=\"sdkTime\">"+gSdkClock(gSdkMs())+"</span>";
  var side='<div class="gside"><div class="gstatus" id="gStatus">'+status+'</div><div class="gplayers">Level: <b>'+BOTLV[s.level]+'</b><br>Mistakes: <b>'+s.mistakes+'</b> · Hints: <b>'+s.hints+'</b></div>'+
    '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="gbtn" id="sdkNew">New puzzle</button><button type="button" class="gbtn sec" id="gBack">← Games</button></div>'+
    '<p class="gmsg" id="gGameMsg">'+(s.done?(s.hints?"Hints were used, so this time isn't ranked.":"Your time was sent to the Sudoku leaderboard."):"Tip: type numbers on your keyboard, use arrow keys to move.")+'</p></div>';
  gEl("gBody").innerHTML='<div class="gplay"><div>'+h+'</div>'+side+'</div>';
  [].forEach.call(gEl("gBody").querySelectorAll("[data-c]"),function(el){ el.onclick=function(){ SDK.sel=+el.dataset.c; gSdkRender(); }; });
  [].forEach.call(gEl("gBody").querySelectorAll("[data-n]"),function(el){ el.onclick=function(){ gSdkInput(+el.dataset.n); }; });
  gEl("sdkNotes").onclick=function(){ SDK.notes=!SDK.notes; gSdkRender(); };
  gEl("sdkHint").onclick=gSdkHint;
  gEl("sdkNew").onclick=function(){ gSudoku(s.level); };
  gEl("gBack").onclick=function(){ gSdkCommitTime(); clearInterval(SDK.tick); gShowLobby(); };
}
function gSdkInput(n){
  var s=SDK.s, i=SDK.sel; if(s.done||i<0||s.puzzle[i]) return;
  if(SDK.notes&&n){ var a=s.notes[i]||[]; var k=a.indexOf(n); if(k>=0) a.splice(k,1); else a.push(n); s.notes[i]=a; gSdkSave(s); return gSdkRender(); }
  if(n&&s.cells[i]!==n&&n!==s.solution[i]) s.mistakes++;
  s.cells[i]=n; delete s.notes[i];
  if(n&&n===s.solution[i]){ var r=(i/9)|0,c=i%9; Object.keys(s.notes).forEach(function(j){ j=+j; var jr=(j/9)|0,jc=j%9; if(jr===r||jc===c||(((jr/3)|0)===((r/3)|0)&&((jc/3)|0)===((c/3)|0))){ s.notes[j]=(s.notes[j]||[]).filter(function(x){ return x!==n; }); } }); }
  gSdkCheckDone(); gSdkSave(s); gSdkRender();
}
function gSdkHint(){
  var s=SDK.s; if(s.done) return;
  var i=SDK.sel; if(i<0||s.puzzle[i]||s.cells[i]===s.solution[i]){ i=-1; for(var k=0;k<81;k++){ if(s.cells[k]!==s.solution[k]){ i=k; break; } } }
  if(i<0) return; s.cells[i]=s.solution[i]; delete s.notes[i]; s.hints++; SDK.sel=i; gSdkCheckDone(); gSdkSave(s); gSdkRender();
}
function gSdkCheckDone(){
  var s=SDK.s; if(s.done) return;
  for(var i=0;i<81;i++) if(s.cells[i]!==s.solution[i]) return;
  s.ms=gSdkMs(); s.done=true; gSdkSave(s); gSound();
  try{ if(typeof meiCelebrate==="function") meiCelebrate(); }catch(e){}
  if(!s.hints&&gMe()&&CFG.chatRaw) gSdkRecord(s);
}
async function gSdkRecord(s){
  var k=gMeK(), nick=(curUser&&curUser.nick)||"";
  try{ if(!(await loadChatToken())) return;
    await chatPutRetry("lb.json",function(o){ o.sudoku=o.sudoku||{}; o.sudokuSeen=o.sudokuSeen||{}; var key=k+":"+s.id; if(o.sudokuSeen[key]) return false; o.sudokuSeen[key]=1;
      var keys=Object.keys(o.sudokuSeen); if(keys.length>3000) keys.slice(0,keys.length-3000).forEach(function(x){ delete o.sudokuSeen[x]; });
      var p=o.sudoku[k]=o.sudoku[k]||{eid:gMe(),best:{},solved:{}}; p.nick=nick||p.nick||""; p.solved[s.level]=(p.solved[s.level]||0)+1;
      if(!p.best[s.level]||s.ms<p.best[s.level]) p.best[s.level]=s.ms; p.last=Date.now(); },"sudoku");
  }catch(e){}
}
function gSudokuBoard(lb){
  var box=gEl("gLbBox"), note=gEl("gLbNote"); if(note) note.textContent="Fastest solve per level without hints. Solved = number of puzzles finished.";
  var all=(lb&&lb.sudoku)||{}, lv=G.sdkLbLv||"medium";
  var rows=Object.keys(all).map(function(k){ var p=all[k]; return {k:k,eid:p.eid||k,nick:p.nick||nickMap[k]||"",t:(p.best||{})[lv],n:(p.solved||{})[lv]||0}; }).filter(function(r){ return r.t; }).sort(function(a,b){ return a.t-b.t; });
  var seg='<div class="gseg" id="gSdkLbLv">'+Object.keys(BOTLV).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===lv?'on':'')+'">'+BOTLV[x]+'</button>'; }).join("")+'</div>';
  var medal=["🥇","🥈","🥉"];
  box.innerHTML=seg+(rows.length?'<table class="glb"><thead><tr><th>#</th><th>Player</th><th>Best time</th><th>Solved</th></tr></thead><tbody>'+rows.map(function(r,i){ return '<tr class="'+(r.k===gMeK()?'me':'')+'"><td class="rk">'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td><b>'+gSdkClock(r.t)+'</b></td><td>'+r.n+'</td></tr>'; }).join("")+'</tbody></table>':'<p style="color:#64748b">No '+BOTLV[lv]+' puzzles solved yet.</p>');
  [].forEach.call(box.querySelectorAll("#gSdkLbLv button"),function(b){ b.onclick=function(){ G.sdkLbLv=b.dataset.k; gSudokuBoard(lb); }; });
}
document.addEventListener("keydown",function(e){
  if(G.view!=="sudoku"||!SDK.s||gEl("gamePanel").hidden) return;
  var t=e.target&&e.target.tagName; if(t==="INPUT"||t==="TEXTAREA") return;
  if(/^[1-9]$/.test(e.key)){ gSdkInput(+e.key); e.preventDefault(); }
  else if(e.key==="Backspace"||e.key==="Delete"||e.key==="0"){ gSdkInput(0); e.preventDefault(); }
  else if(e.key==="n"||e.key==="N"){ SDK.notes=!SDK.notes; gSdkRender(); }
  else if(/^Arrow/.test(e.key)){ var i=SDK.sel<0?40:SDK.sel; if(e.key==="ArrowUp") i=(i+72)%81; if(e.key==="ArrowDown") i=(i+9)%81; if(e.key==="ArrowLeft") i=i%9?i-1:i+8; if(e.key==="ArrowRight") i=i%9===8?i-8:i+1; SDK.sel=i; gSdkRender(); e.preventDefault(); }
});

/* ===== word list (fetched once, only when a word game needs it) ===== */
var GDICT=null;
function gDict(){
  if(GDICT) return GDICT;
  var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,"");
  GDICT=fetch(base+"games/words.txt",{cache:"force-cache"}).then(function(r){ if(!r.ok) throw new Error("http "+r.status); return r.text(); }).then(function(t){
    var W=t.split("\n").map(function(x){ return x.trim(); }).filter(Boolean), S=new Set(W);
    function lb(p){ var lo=0,hi=W.length; while(lo<hi){ var m=(lo+hi)>>1; if(W[m]<p) lo=m+1; else hi=m; } return lo; }
    return {has:function(w){ return S.has(w); }, pre:function(p){ var i=lb(p); return i<W.length&&W[i].lastIndexOf(p,0)===0; }, list:W};
  }).catch(function(e){ GDICT=null; throw e; });
  return GDICT;
}
(function(){ var st=document.createElement("style"); st.textContent=
  ".c4b{display:grid;grid-template-columns:repeat(7,1fr);grid-template-rows:repeat(6,1fr);gap:6px;padding:10px;width:min(440px,86vw);aspect-ratio:7/6;background:#1d4ed8;border-radius:14px;box-shadow:0 10px 30px rgba(15,23,42,.25)}"+
  ".c4c{border-radius:50%;background:#eff6ff;box-shadow:inset 0 3px 6px rgba(0,0,0,.25);cursor:pointer}.c4c.R{background:radial-gradient(circle at 35% 30%,#fca5a5,#dc2626)}.c4c.Y{background:radial-gradient(circle at 35% 30%,#fef08a,#eab308)}.c4c.win{outline:3px solid #fff;outline-offset:-3px}.c4c.lastp{box-shadow:0 0 0 3px #0f172a inset}"+
  ".revb{display:grid;grid-template-columns:repeat(8,1fr);grid-template-rows:repeat(8,1fr);width:min(440px,86vw);aspect-ratio:1;background:#15803d;border:4px solid #14532d;border-radius:10px;gap:2px;padding:2px}"+
  ".revc{background:#16a34a;display:flex;align-items:center;justify-content:center;cursor:pointer}.revc i{width:80%;height:80%;border-radius:50%;display:block}.revc i.B{background:radial-gradient(circle at 35% 30%,#475569,#020617)}.revc i.W{background:radial-gradient(circle at 35% 30%,#fff,#cbd5e1)}.revc .dot{width:22%;height:22%;border-radius:50%;background:rgba(0,0,0,.25)}"+
  ".scrw{display:flex;flex-direction:column;gap:10px;align-items:center}.scrb{display:grid;grid-template-columns:repeat(15,1fr);grid-template-rows:repeat(15,1fr);width:min(480px,88vw);aspect-ratio:1;background:#0f766e;border:3px solid #134e4a;border-radius:10px;gap:1px;padding:1px;user-select:none}"+
  ".scrc{background:#f5f0e1;display:flex;align-items:center;justify-content:center;font:700 min(9px,2vw) Inter,sans-serif;color:#64748b;cursor:pointer;position:relative;overflow:hidden}"+
  ".scrc.TW{background:#f87171;color:#fff}.scrc.DW{background:#fbcfe8;color:#9d174d}.scrc.TL{background:#3b82f6;color:#fff}.scrc.DL{background:#bfdbfe;color:#1e40af}"+
  ".tile{position:absolute;inset:1px;border-radius:3px;background:linear-gradient(#fde68a,#f59e0b);color:#422006;font:800 min(17px,3.4vw) Inter,sans-serif;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 0 #92400e}"+
  ".tile sub{position:absolute;right:2px;bottom:0;font-size:min(8px,1.7vw);font-weight:700}.tile.blank{color:#7c2d12;font-style:italic}.tile.new{background:linear-gradient(#bbf7d0,#22c55e);color:#052e16}.tile.lastt{box-shadow:0 0 0 2px #0f172a}"+
  ".scrrack{display:flex;gap:6px;justify-content:center;flex-wrap:wrap}.scrrack button{position:relative;width:42px;height:42px;border:0;border-radius:6px;background:linear-gradient(#fde68a,#f59e0b);color:#422006;font:800 20px Inter,sans-serif;cursor:pointer;box-shadow:0 3px 0 #92400e}"+
  ".scrrack button sub{position:absolute;right:4px;bottom:1px;font-size:10px}.scrrack button.sel{transform:translateY(-6px);box-shadow:0 0 0 3px #4338ca}.scrrack button.used{opacity:.25}.scrrack button.sw{background:linear-gradient(#c7d2fe,#6366f1);color:#fff}"+
  ".scrbar{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}.scrbar .gbtn{padding:8px 12px;font-size:13px}.scrprev{font-size:13px;min-height:18px;color:#334155;text-align:center}"+
  ".blankpick{position:absolute;inset:0;background:rgba(15,23,42,.55);display:flex;align-items:center;justify-content:center;z-index:5;border-radius:10px}.blankpick div{background:#fff;padding:14px;border-radius:12px;display:grid;grid-template-columns:repeat(7,34px);gap:5px}.blankpick button{height:34px;border:0;border-radius:6px;background:#fde68a;font:800 15px Inter,sans-serif;cursor:pointer}"+
  ".sgrid{display:grid;gap:4px;user-select:none}.t48{width:min(360px,80vw);aspect-ratio:1;background:#bbada0;border-radius:10px;padding:8px;grid-template-columns:repeat(4,1fr);grid-template-rows:repeat(4,1fr);gap:8px}"+
  ".t48 div{border-radius:6px;background:#cdc1b4;display:flex;align-items:center;justify-content:center;font:800 min(30px,6vw) Inter,sans-serif;color:#776e65}"+
  ".mine{grid-auto-rows:1fr;background:#94a3b8;padding:3px;border-radius:8px;gap:2px}.mine div{width:min(26px,4.6vw);aspect-ratio:1;background:#e2e8f0;border-radius:3px;display:flex;align-items:center;justify-content:center;font:800 min(14px,3vw) Inter,sans-serif;cursor:pointer;box-shadow:inset 0 -2px 0 #94a3b8}"+
  ".mine div.o{background:#f8fafc;box-shadow:none;cursor:default}.mine div.boom{background:#fca5a5}"+
  ".wg{display:grid;grid-template-columns:repeat(5,52px);gap:6px}.wg div{height:52px;border:2px solid #cbd5e1;border-radius:8px;display:flex;align-items:center;justify-content:center;font:800 24px Inter,sans-serif;text-transform:uppercase;background:#fff}"+
  ".wg div.g{background:#16a34a;border-color:#16a34a;color:#fff}.wg div.y{background:#eab308;border-color:#eab308;color:#fff}.wg div.x{background:#64748b;border-color:#64748b;color:#fff}"+
  ".wk{display:flex;flex-direction:column;gap:5px;margin-top:12px}.wk div{display:flex;gap:4px;justify-content:center}.wk button{min-width:32px;height:42px;border:0;border-radius:6px;background:#e2e8f0;font:700 14px Inter,sans-serif;cursor:pointer;text-transform:uppercase}"+
  ".wk button.g{background:#16a34a;color:#fff}.wk button.y{background:#eab308;color:#fff}.wk button.x{background:#94a3b8;color:#fff}.wk button.w{padding:0 10px}"+
  ".mem{grid-template-columns:repeat(4,1fr);width:min(380px,82vw)}.mem button{aspect-ratio:1;border:0;border-radius:12px;font-size:min(38px,8vw);cursor:pointer;background:linear-gradient(135deg,#6366f1,#a855f7);color:transparent;transition:transform .2s}"+
  ".mem button.up,.mem button.done{background:#fff;color:inherit;box-shadow:inset 0 0 0 2px #c7d2fe}.mem button.done{opacity:.55}"+
  ".sololist{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}.sololist button{border:0;border-radius:12px;padding:12px;background:#eef2ff;color:#312e81;font:700 14px Inter,sans-serif;cursor:pointer;text-align:left}.sololist button small{display:block;font-weight:500;color:#64748b;margin-top:2px}";
  document.head.appendChild(st); })();

/* ===== Connect Four / Reversi boards ===== */
function gC4Html(g,st,mine){
  var E=GAMES_ENGINE.c4, res=E.result(st), win=(res&&res.line)||[], last=-1;
  if(g.last&&g.last.t!=null){ for(var r=0;r<6;r++){ if(st.b[r*7+g.last.t]){ last=r*7+g.last.t; break; } } }
  return '<div class="c4b">'+st.b.map(function(v,i){ return '<div class="c4c '+v+(win.indexOf(i)>=0?' win':'')+(i===last?' lastp':'')+'" data-sq="'+i+'" title="Drop in column '+(i%7+1)+'"></div>'; }).join("")+'</div>';
}
function gRevHtml(g,st,legal){
  var ok={}; legal.forEach(function(m){ if(m.t>=0) ok[m.t]=1; });
  var pass=legal.length===1&&legal[0].t<0;
  return '<div class="revb">'+st.b.map(function(v,i){ return '<div class="revc" data-sq="'+i+'">'+(v?'<i class="'+v+'"></i>':(ok[i]?'<span class="dot"></span>':''))+'</div>'; }).join("")+'</div>'+
    (pass?'<div style="text-align:center;margin-top:10px"><button type="button" class="gbtn" id="gRevPass">Pass</button></div>':'');
}

/* ===== Word Tiles board ===== */
function gScrTile(ch,cls){ var blank=ch!==ch.toUpperCase(); return '<span class="tile'+(blank?' blank':'')+(cls?' '+cls:'')+'">'+ch.toUpperCase()+(blank?'':'<sub>'+GAMES_ENGINE.scr.TV[ch]+'</sub>')+'</span>'; }
function gScrHtml(g,mi,mine){
  var E=GAMES_ENGINE.scr, st=g.state, S=G.scr||{placed:[]}, at={}, lastT={};
  S.placed.forEach(function(p){ at[p.i]=p; }); ((g.last&&g.last.tiles)||[]).forEach(function(i){ lastT[i]=1; });
  var h='<div class="scrw"><div class="scrb" id="scrBoard">';
  for(var i=0;i<225;i++){ var pm=E.PREM[i], v=st.b[i], lab=i===112?"★":({TW:"3W",DW:"2W",TL:"3L",DL:"2L"})[pm]||"";
    h+='<div class="scrc '+pm+'" data-cell="'+i+'">'+(v?gScrTile(v,lastT[i]?'lastt':''):at[i]?gScrTile(at[i].l,'new'):lab)+'</div>'; }
  h+='</div>';
  if(mi>=0){ var rack=st.racks[mi]||"", used={}; S.placed.forEach(function(p){ used[p.ri]=1; });
    h+='<div class="scrprev" id="scrPrev"></div><div class="scrrack" id="scrRack">'+rack.split("").map(function(ch,ri){ return '<button type="button" data-ri="'+ri+'" class="'+(used[ri]?'used':'')+(S.sel===ri?' sel':'')+(S.swap&&S.sw[ri]?' sw':'')+'">'+(ch==="?"?"&nbsp;":ch)+(ch==="?"?'':'<sub>'+E.TV[ch]+'</sub>')+'</button>'; }).join("")+'</div>';
    if(mine) h+='<div class="scrbar">'+(S.swap?
      '<button type="button" class="gbtn" id="scrSwapGo">Swap selected</button><button type="button" class="gbtn sec" id="scrSwapCancel">Cancel</button>':
      '<button type="button" class="gbtn" id="scrPlay">Play word</button><button type="button" class="gbtn sec" id="scrRecall">Recall</button><button type="button" class="gbtn sec" id="scrShuffle">Shuffle</button>'+
      (st.bag.length>=7?'<button type="button" class="gbtn sec" id="scrSwap">Swap tiles</button>':'')+'<button type="button" class="gbtn sec" id="scrPass">Pass</button>')+'</div>';
    h+='<p style="margin:0;font-size:12px;color:#64748b">Tap a rack tile, then a square. Tap a green tile to take it back. '+gNick(g.p[1-mi],g)+' has '+((st.racks[1-mi]||"").length)+' tiles.</p>';
  }
  return h+'</div>';
}
function gScrPreview(g){
  var el=gEl("scrPrev"); if(!el) return; var S=G.scr; if(!S.placed.length){ el.textContent=""; return; }
  var tiles=S.placed.map(function(p){ return {i:p.i,l:p.l}; }), basic=GAMES_ENGINE.scr.check(g.state,tiles);
  if(!basic.ok){ el.innerHTML='<span style="color:#b45309">'+esc(basic.err)+'</span>'; return; }
  el.innerHTML='Checking…';
  gDict().then(function(d){ var c=GAMES_ENGINE.scr.check(g.state,tiles,d); if(G.scr!==S) return;
    el.innerHTML=c.ok?'✅ '+c.words.map(function(w){ return '<b>'+esc(w.w.toUpperCase())+'</b> '+w.s; }).join(" + ")+(c.bingo?' + 50 bingo':'')+' = <b>'+c.score+'</b>':'<span style="color:#dc2626">❌ '+esc(c.err)+'</span>'; })
  .catch(function(){ el.innerHTML='Score if valid: <b>'+basic.score+'</b> (word list unavailable)'; });
}
function gScrBind(g,mi,mine){
  var S=G.scr, st=g.state, rack=(st.racks[mi]||"");
  gScrPreview(g);
  [].forEach.call(gEl("gBody").querySelectorAll("#scrRack button"),function(b){ b.onclick=function(){ var ri=+b.dataset.ri;
    if(S.swap){ S.sw[ri]=!S.sw[ri]; return gRenderGame(); }
    if(S.placed.some(function(p){ return p.ri===ri; })) return; S.sel=S.sel===ri?-1:ri; gRenderGame(); }; });
  [].forEach.call(gEl("gBody").querySelectorAll("#scrBoard [data-cell]"),function(c){ c.onclick=function(){ if(!mine||S.swap) return; var i=+c.dataset.cell;
    var k=S.placed.findIndex(function(p){ return p.i===i; }); if(k>=0){ S.placed.splice(k,1); return gRenderGame(); }
    if(st.b[i]||S.sel<0) return; var ch=rack[S.sel], ri=S.sel; S.sel=-1;
    if(ch==="?"){ return gScrBlank(function(L){ S.placed.push({i:i,l:L.toLowerCase(),ri:ri}); gRenderGame(); }); }
    S.placed.push({i:i,l:ch,ri:ri}); var nx=rack.split("").findIndex(function(_,r){ return !S.placed.some(function(p){ return p.ri===r; }); }); gRenderGame(); }; });
  var on=function(id,fn){ var e=gEl(id); if(e) e.onclick=fn; };
  on("scrRecall",function(){ S.placed=[]; S.sel=-1; gRenderGame(); });
  on("scrShuffle",function(){ if(S.placed.length) return; var a=rack.split(""); for(var i=a.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)),t=a[i]; a[i]=a[j]; a[j]=t; } st.racks[mi]=a.join(""); gRenderGame(); });
  on("scrSwap",function(){ S.placed=[]; S.swap=true; S.sw={}; gRenderGame(); });
  on("scrSwapCancel",function(){ S.swap=false; gRenderGame(); });
  on("scrSwapGo",function(){ var l=rack.split("").filter(function(_,ri){ return S.sw[ri]; }).join(""); if(!l) return; gMove({k:"swap",l:l}); });
  on("scrPass",function(){ var b=gEl("scrPass"); if(!b.dataset.sure){ b.dataset.sure=1; b.textContent="Tap again to pass"; return; } gMove({k:"pass"}); });
  on("scrPlay",function(){ var tiles=S.placed.map(function(p){ return {i:p.i,l:p.l}; }), el=gEl("scrPrev");
    gDict().then(function(d){ var c=GAMES_ENGINE.scr.check(g.state,tiles,d); if(!c.ok){ el.innerHTML='<span style="color:#dc2626">❌ '+esc(c.err)+'</span>'; return; } gMove({k:"play",tiles:tiles}); })
    .catch(function(){ el.innerHTML='<span style="color:#dc2626">Couldn\'t load the word list — check your connection and try again.</span>'; }); });
}
function gScrBlank(cb){
  var w=gEl("gBoardWrap"), o=document.createElement("div"); o.className="blankpick";
  o.innerHTML='<div>'+"ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("").map(function(L){ return '<button type="button">'+L+'</button>'; }).join("")+'</div>';
  w.appendChild(o); [].forEach.call(o.querySelectorAll("button"),function(b){ b.onclick=function(){ o.remove(); cb(b.textContent); }; });
}

/* ===== Solo games ===== */
var SOLO={
  "2048":{name:"2048",icon:"🔢",tip:"Slide & merge tiles"},
  mines:{name:"Minesweeper",icon:"💣",tip:"Clear the field"},
  words:{name:"Word Guess",icon:"🟩",tip:"Guess the 5-letter word"},
  memory:{name:"Memory Match",icon:"🃏",tip:"Find all the pairs"}
};
var SOLO_LB={"2048":{label:"2048 · best score",high:true,fmt:function(v){ return String(v); }},
  "mines-easy":{label:"Minesweeper · Easy",fmt:gSdkClock},"mines-medium":{label:"Minesweeper · Medium",fmt:gSdkClock},"mines-hard":{label:"Minesweeper · Hard",fmt:gSdkClock},
  words:{label:"Word Guess · wins",high:true,fmt:function(v){ return String(v); }},memory:{label:"Memory Match · fewest moves",fmt:function(v){ return v+" moves"; }}};
function gSoloLobbyHtml(){ return '<div class="gsec"><h3>🧩 Solo games</h3><div class="sololist">'+Object.keys(SOLO).map(function(k){ var x=SOLO[k]; return '<button type="button" data-solo="'+k+'">'+x.icon+' '+x.name+'<small>'+x.tip+'</small></button>'; }).join("")+'</div></div>'; }
function gSoloLobbyBind(){ [].forEach.call(document.querySelectorAll("#gBody [data-solo]"),function(b){ b.onclick=function(){ gSolo(b.dataset.solo); }; }); }
function gLs(k,v){ try{ if(v===undefined) return JSON.parse(localStorage.getItem("meinote.games."+k)||"null"); localStorage.setItem("meinote.games."+k,JSON.stringify(v)); }catch(e){ return null; } }
var SO={};
function gSolo(kind,opt){
  clearInterval(G.poll); clearInterval(SDK.tick); clearInterval(SO.tick); G.open=null; G.view="solo:"+kind; gEl("gamePanel").hidden=false;
  var x=SOLO[kind]; if(!x) return gShowLobby(); gEl("gTitle").textContent=x.icon+" "+x.name;
  ({"2048":g48Start,mines:gMineStart,words:gWordStart,memory:gMemStart})[kind](opt);
}
function gSoloFrame(boardHtml,sideHtml){ gEl("gBody").innerHTML='<div class="gplay"><div style="position:relative">'+boardHtml+'</div><div class="gside">'+sideHtml+'<div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:12px"><button type="button" class="gbtn" id="soNew">New game</button><button type="button" class="gbtn sec" id="gBack">← Games</button></div><p class="gmsg" id="gGameMsg"></p></div></div>';
  gEl("gBack").onclick=function(){ clearInterval(SO.tick); gShowLobby(); }; }
async function gSoloRecord(key,value,runId){
  var meta=SOLO_LB[key]; if(!meta||!gMe()||!CFG.chatRaw) return;
  var k=gMeK(), nick=(curUser&&curUser.nick)||"";
  try{ if(!(await loadChatToken())) return;
    await chatPutRetry("lb.json",function(o){ o.solo=o.solo||{}; o.soloSeen=o.soloSeen||{}; var tag=key+":"+k+":"+runId; if(o.soloSeen[tag]) return false; o.soloSeen[tag]=1;
      var ks=Object.keys(o.soloSeen); if(ks.length>4000) ks.slice(0,ks.length-4000).forEach(function(x){ delete o.soloSeen[x]; });
      var t=o.solo[key]=o.solo[key]||{}, p=t[k]=t[k]||{eid:gMe(),best:null,n:0}; p.nick=nick||p.nick||""; p.n++;
      if(key==="words") p.best=p.n; else if(p.best==null||(meta.high?value>p.best:value<p.best)) p.best=value; p.last=Date.now(); },"solo score");
  }catch(e){}
}
function gSoloBoard(lb){
  var box=gEl("gLbBox"), note=gEl("gLbNote"); if(note) note.textContent="Best result per game. Played = number of finished games.";
  var key=G.soloLb||"2048", meta=SOLO_LB[key], tbl=((lb&&lb.solo)||{})[key]||{};
  var rows=Object.keys(tbl).map(function(k){ var p=tbl[k]; return {k:k,eid:p.eid||k,nick:p.nick||nickMap[k]||"",b:p.best,n:p.n||0}; }).filter(function(r){ return r.b!=null; }).sort(function(a,b){ return meta.high?b.b-a.b:a.b-b.b; });
  var medal=["🥇","🥈","🥉"];
  box.innerHTML='<div class="gseg" id="gSoloLb">'+Object.keys(SOLO_LB).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===key?'on':'')+'">'+SOLO_LB[x].label+'</button>'; }).join("")+'</div>'+
    (rows.length?'<table class="glb"><thead><tr><th>#</th><th>Player</th><th>Best</th><th>Played</th></tr></thead><tbody>'+rows.map(function(r,i){ return '<tr class="'+(r.k===gMeK()?'me':'')+'"><td class="rk">'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td><b>'+esc(meta.fmt(r.b))+'</b></td><td>'+r.n+'</td></tr>'; }).join("")+'</tbody></table>':'<p style="color:#64748b">No results yet.</p>');
  [].forEach.call(box.querySelectorAll("#gSoloLb button"),function(b){ b.onclick=function(){ G.soloLb=b.dataset.k; gSoloBoard(lb); }; });
}

/* --- 2048 --- */
var T48C={2:"#eee4da",4:"#ede0c8",8:"#f2b179",16:"#f59563",32:"#f67c5f",64:"#f65e3b",128:"#edcf72",256:"#edcc61",512:"#edc850",1024:"#edc53f",2048:"#edc22e"};
function g48Start(opt){ var s=opt==="new"?null:gLs("2048"); if(!s||s.over){ s={b:new Array(16).fill(0),score:0,over:false,won:false,id:Date.now().toString(36)}; g48Add(s); g48Add(s); gLs("2048",s); } SO.s48=s; g48Render(); }
function g48Add(s){ var e=[]; s.b.forEach(function(v,i){ if(!v) e.push(i); }); if(e.length) s.b[e[Math.floor(Math.random()*e.length)]]=Math.random()<.9?2:4; }
function g48Slide(s,dir){ var moved=false, gain=0;
  for(var a=0;a<4;a++){ var idx=[]; for(var k=0;k<4;k++){ idx.push(dir==="L"?a*4+k:dir==="R"?a*4+3-k:dir==="U"?k*4+a:(3-k)*4+a); }
    var vals=idx.map(function(i){ return s.b[i]; }).filter(Boolean), out=[];
    for(var j=0;j<vals.length;j++){ if(vals[j]===vals[j+1]){ out.push(vals[j]*2); gain+=vals[j]*2; j++; } else out.push(vals[j]); }
    while(out.length<4) out.push(0); idx.forEach(function(i,k){ if(s.b[i]!==out[k]) moved=true; s.b[i]=out[k]; }); }
  return moved?gain:-1; }
function g48CanMove(s){ for(var i=0;i<16;i++){ if(!s.b[i]) return true; if(i%4<3&&s.b[i]===s.b[i+1]) return true; if(i<12&&s.b[i]===s.b[i+4]) return true; } return false; }
function g48Move(dir){ var s=SO.s48; if(!s||s.over) return; var g=g48Slide(s,dir); if(g<0) return; s.score+=g; g48Add(s);
  if(!s.won&&s.b.indexOf(2048)>=0){ s.won=true; gSound(); }
  if(!g48CanMove(s)){ s.over=true; gSound(); gSoloRecord("2048",s.score,s.id); var b=gLs("2048best")||0; if(s.score>b) gLs("2048best",s.score); }
  gLs("2048",s); g48Render(); }
function g48Render(){ var s=SO.s48, best=Math.max(gLs("2048best")||0,s.score);
  gSoloFrame('<div class="sgrid t48" id="t48">'+s.b.map(function(v){ return '<div style="'+(v?'background:'+(T48C[v]||"#3c3a32")+';color:'+(v>4?'#fff':'#776e65')+(v>=1024?';font-size:min(22px,4.5vw)':''):'')+'">'+(v||"")+'</div>'; }).join("")+'</div>',
    '<div class="gstatus">'+(s.over?"Game over":s.won?"🎉 2048!":"Score")+'</div><div class="gplayers">Score: <b>'+s.score+'</b><br>Best: <b>'+best+'</b></div>'+
    '<div class="sdkpad" style="grid-template-columns:repeat(3,48px);margin-top:10px"><span></span><button type="button" data-d="U">↑</button><span></span><button type="button" data-d="L">←</button><button type="button" data-d="D">↓</button><button type="button" data-d="R">→</button></div>'+
    '<p style="font-size:12px;color:#64748b">Use the arrow keys (or swipe).</p>');
  gEl("soNew").onclick=function(){ if(s.score&&!s.over){ gSoloRecord("2048",s.score,s.id); } g48Start("new"); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-d]"),function(b){ b.onclick=function(){ g48Move(b.dataset.d); }; });
  var bd=gEl("t48"), sx=0, sy=0; bd.addEventListener("touchstart",function(e){ sx=e.touches[0].clientX; sy=e.touches[0].clientY; },{passive:true});
  bd.addEventListener("touchend",function(e){ var dx=e.changedTouches[0].clientX-sx, dy=e.changedTouches[0].clientY-sy; if(Math.max(Math.abs(dx),Math.abs(dy))<25) return; g48Move(Math.abs(dx)>Math.abs(dy)?(dx>0?"R":"L"):(dy>0?"D":"U")); });
}

/* --- Minesweeper --- */
var MLV={easy:[9,9,10],medium:[14,14,32],hard:[16,20,60]};
function gMineStart(opt){ var lv=MLV[opt]?opt:(SO.mlv||"easy"); SO.mlv=lv; var d=MLV[lv];
  SO.m={lv:lv,r:d[0],c:d[1],n:d[2],mines:null,open:{},flag:{},over:false,won:false,t0:0,ms:0,flagMode:false,id:Date.now().toString(36)}; gMineRender(); }
function gMineNb(m,i){ var r=(i/m.c)|0,c=i%m.c,o=[]; for(var dr=-1;dr<=1;dr++)for(var dc=-1;dc<=1;dc++){ if(!dr&&!dc) continue; var rr=r+dr,cc=c+dc; if(rr>=0&&rr<m.r&&cc>=0&&cc<m.c) o.push(rr*m.c+cc); } return o; }
function gMineOpen(i){ var m=SO.m; if(m.over||m.flag[i]||m.open[i]) return;
  if(!m.mines){ var safe=[i].concat(gMineNb(m,i)), cells=[]; for(var k=0;k<m.r*m.c;k++) if(safe.indexOf(k)<0) cells.push(k);
    for(var a=cells.length-1;a>0;a--){ var b=Math.floor(Math.random()*(a+1)),t=cells[a]; cells[a]=cells[b]; cells[b]=t; } m.mines={}; cells.slice(0,m.n).forEach(function(k){ m.mines[k]=1; });
    m.t0=Date.now(); clearInterval(SO.tick); SO.tick=setInterval(function(){ var e=gEl("mTime"); if(e&&!m.over) e.textContent=gSdkClock(Date.now()-m.t0); },1000); }
  if(m.mines[i]){ m.over=true; m.boom=i; m.ms=Date.now()-m.t0; clearInterval(SO.tick); return gMineRender(); }
  var stack=[i]; while(stack.length){ var j=stack.pop(); if(m.open[j]||m.flag[j]) continue; m.open[j]=1; var nb=gMineNb(m,j); if(!nb.some(function(x){ return m.mines[x]; })) stack=stack.concat(nb); }
  if(Object.keys(m.open).length===m.r*m.c-m.n){ m.over=m.won=true; m.ms=Date.now()-m.t0; clearInterval(SO.tick); gSound(); gSoloRecord("mines-"+m.lv,m.ms,m.id); }
  gMineRender(); }
function gMineChord(i){ var m=SO.m, nb=gMineNb(m,i), cnt=nb.filter(function(x){ return m.mines[x]; }).length; if(nb.filter(function(x){ return m.flag[x]; }).length===cnt) nb.forEach(function(x){ if(!m.open[x]&&!m.flag[x]) gMineOpen(x); }); }
function gMineRender(){ var m=SO.m, h='<div class="sgrid mine" style="grid-template-columns:repeat('+m.c+',auto)">', col=["","#2563eb","#16a34a","#dc2626","#7c3aed","#b45309","#0891b2","#0f172a","#64748b"];
  for(var i=0;i<m.r*m.c;i++){ var inner="",cls="";
    if(m.open[i]){ cls="o"; var n=gMineNb(m,i).filter(function(x){ return m.mines[x]; }).length; inner=n?'<span style="color:'+col[n]+'">'+n+'</span>':""; }
    else if(m.over&&m.mines&&m.mines[i]){ cls="o"+(i===m.boom?" boom":""); inner="💣"; }
    else if(m.flag[i]) inner="🚩";
    h+='<div class="'+cls+'" data-m="'+i+'">'+inner+'</div>'; }
  var flags=Object.keys(m.flag).length;
  gSoloFrame(h+'</div>','<div class="gstatus">'+(m.won?"🎉 Cleared in "+gSdkClock(m.ms)+"!":m.over?"💥 Boom!":"⏱ <span id=\"mTime\">"+gSdkClock(m.t0?Date.now()-m.t0:0)+"</span>")+'</div>'+
    '<div class="gplayers">Mines: <b>'+m.n+'</b> · Flags: <b>'+flags+'</b></div><div class="gseg" id="mLv">'+Object.keys(MLV).map(function(x){ return '<button type="button" data-k="'+x+'" class="'+(x===m.lv?'on':'')+'">'+BOTLV[x]+'</button>'; }).join("")+'</div>'+
    '<button type="button" class="gbtn sec" id="mFlag">'+(m.flagMode?"🚩 Flag mode ON":"⛏ Dig mode")+'</button><p style="font-size:12px;color:#64748b">Right-click (or Flag mode) to flag. Click a number to open around it.</p>');
  gEl("soNew").onclick=function(){ gMineStart(m.lv); };
  gEl("mFlag").onclick=function(){ m.flagMode=!m.flagMode; gMineRender(); };
  [].forEach.call(gEl("gBody").querySelectorAll("#mLv button"),function(b){ b.onclick=function(){ gMineStart(b.dataset.k); }; });
  [].forEach.call(gEl("gBody").querySelectorAll("[data-m]"),function(el){ var i=+el.dataset.m;
    el.onclick=function(){ if(m.over) return; if(m.open[i]) return gMineChord(i); if(m.flagMode){ if(m.flag[i]) delete m.flag[i]; else m.flag[i]=1; return gMineRender(); } gMineOpen(i); };
    el.oncontextmenu=function(e){ e.preventDefault(); if(m.over||m.open[i]) return; if(m.flag[i]) delete m.flag[i]; else m.flag[i]=1; gMineRender(); }; });
}

/* --- Word Guess --- */
var WANS=null;
function gWordList(){ if(WANS) return WANS; var base=(CFG.rawBase||"https://raw.githubusercontent.com/castelnoleal/meinote/main/offline/").replace(/[?#].*$/,"");
  WANS=fetch(base+"games/answers5.txt",{cache:"force-cache"}).then(function(r){ if(!r.ok) throw 0; return r.text(); }).then(function(t){ return t.split("\n").map(function(x){ return x.trim(); }).filter(Boolean); }).catch(function(e){ WANS=null; throw e; }); return WANS; }
function gWordStart(opt){
  var s=opt==="new"?null:gLs("words"); gEl("gBody").innerHTML='<p style="color:#64748b">Loading words…</p>';
  Promise.all([gWordList(),gDict()]).then(function(r){ var ans=r[0];
    if(!s||s.done){ s={ans:ans[Math.floor(Math.random()*ans.length)],rows:[],cur:"",done:false,won:false,id:Date.now().toString(36)}; gLs("words",s); }
    SO.w=s; gWordRender(); }).catch(function(){ gEl("gBody").innerHTML='<p class="gmsg err">Couldn\'t load the word list — check your connection.</p><button type="button" class="gbtn sec" id="gBack">← Games</button>'; gEl("gBack").onclick=function(){ gShowLobby(); }; });
}
function gWordMarks(guess,ans){ var res=["x","x","x","x","x"], left={}; for(var i=0;i<5;i++){ if(guess[i]===ans[i]) res[i]="g"; else left[ans[i]]=(left[ans[i]]||0)+1; }
  for(var j=0;j<5;j++){ if(res[j]!=="g"&&left[guess[j]]){ res[j]="y"; left[guess[j]]--; } } return res; }
function gWordKey(k){ var s=SO.w; if(!s||s.done) return; var msg=gEl("gGameMsg");
  if(k==="enter"){ if(s.cur.length<5){ msg.className="gmsg err"; msg.textContent="Not enough letters."; return; }
    gDict().then(function(d){ if(!d.has(s.cur)){ msg.className="gmsg err"; msg.textContent="“"+s.cur.toUpperCase()+"” isn't in the word list."; return; }
      s.rows.push(s.cur); s.cur="";
      if(s.rows[s.rows.length-1]===s.ans){ s.done=s.won=true; gSound(); var st=gLs("wordstats")||{w:0,p:0,streak:0,best:0}; st.w++; st.p++; st.streak++; st.best=Math.max(st.best,st.streak); gLs("wordstats",st); gSoloRecord("words",s.rows.length,s.id); }
      else if(s.rows.length>=6){ s.done=true; var st2=gLs("wordstats")||{w:0,p:0,streak:0,best:0}; st2.p++; st2.streak=0; gLs("wordstats",st2); }
      gLs("words",s); gWordRender(); }); return; }
  if(k==="back"){ s.cur=s.cur.slice(0,-1); } else if(/^[a-z]$/.test(k)&&s.cur.length<5){ s.cur+=k; } else return;
  gLs("words",s); gWordRender(); }
function gWordRender(){ var s=SO.w, h='<div class="wg">', keys={};
  for(var r=0;r<6;r++){ var w=s.rows[r]||(r===s.rows.length?s.cur:""), mk=s.rows[r]?gWordMarks(s.rows[r],s.ans):null;
    for(var c=0;c<5;c++){ h+='<div class="'+(mk?mk[c]:"")+'">'+(w[c]||"")+'</div>'; if(mk){ var L=w[c], pr={g:3,y:2,x:1}; if(!keys[L]||pr[mk[c]]>pr[keys[L]]) keys[L]=mk[c]; } } }
  h+='</div><div class="wk">'+["qwertyuiop","asdfghjkl","zxcvbnm"].map(function(row,ri){ return '<div>'+(ri===2?'<button type="button" class="w" data-wk="enter">Enter</button>':'')+row.split("").map(function(L){ return '<button type="button" class="'+(keys[L]||"")+'" data-wk="'+L+'">'+L+'</button>'; }).join("")+(ri===2?'<button type="button" class="w" data-wk="back">⌫</button>':'')+'</div>'; }).join("")+'</div>';
  var st=gLs("wordstats")||{w:0,p:0,streak:0,best:0};
  gSoloFrame(h,'<div class="gstatus">'+(s.won?"🎉 Got it in "+s.rows.length+"!":s.done?"The word was "+s.ans.toUpperCase():"Guess "+(s.rows.length+1)+" of 6")+'</div>'+
    '<div class="gplayers">Won: <b>'+st.w+'</b> of '+st.p+'<br>Streak: <b>'+st.streak+'</b> · Best: <b>'+st.best+'</b></div><p style="font-size:12px;color:#64748b">🟩 right spot · 🟨 in the word · ⬛ not in it. Type on your keyboard.</p>');
  gEl("soNew").onclick=function(){ if(!s.done){ var x=gLs("wordstats")||{w:0,p:0,streak:0,best:0}; if(s.rows.length){ x.p++; x.streak=0; gLs("wordstats",x); } } gWordStart("new"); };
  [].forEach.call(gEl("gBody").querySelectorAll("[data-wk]"),function(b){ b.onclick=function(){ gWordKey(b.dataset.wk); }; });
}

/* --- Memory Match --- */
var MEMSET=["🐶","🐱","🦊","🐼","🐸","🦁","🐵","🐙","🦄","🐝","🍓","🍉","🌻","🚀","⚽","🎧"];
function gMemStart(){ var pick=MEMSET.slice().sort(function(){ return Math.random()-.5; }).slice(0,8), deck=pick.concat(pick).sort(function(){ return Math.random()-.5; });
  SO.mem={deck:deck,up:[],done:{},moves:0,t0:0,id:Date.now().toString(36),lock:false}; gMemRender(); }
function gMemFlip(i){ var m=SO.mem; if(m.lock||m.done[i]||m.up.indexOf(i)>=0) return; if(!m.t0) m.t0=Date.now(); m.up.push(i);
  if(m.up.length===2){ m.moves++; var a=m.up[0],b=m.up[1];
    if(m.deck[a]===m.deck[b]){ m.done[a]=m.done[b]=1; m.up=[]; if(Object.keys(m.done).length===16){ m.ms=Date.now()-m.t0; gSound(); gSoloRecord("memory",m.moves,m.id); } }
    else { m.lock=true; setTimeout(function(){ m.up=[]; m.lock=false; if(SO.mem===m) gMemRender(); },800); } }
  gMemRender(); }
function gMemRender(){ var m=SO.mem, fin=Object.keys(m.done).length===16;
  gSoloFrame('<div class="sgrid mem">'+m.deck.map(function(e,i){ return '<button type="button" data-mm="'+i+'" class="'+(m.done[i]?'done':m.up.indexOf(i)>=0?'up':'')+'">'+e+'</button>'; }).join("")+'</div>',
    '<div class="gstatus">'+(fin?"🎉 All pairs in "+m.moves+" moves!":"Find the pairs")+'</div><div class="gplayers">Moves: <b>'+m.moves+'</b>'+(fin?' · Time: <b>'+gSdkClock(m.ms)+'</b>':'')+'</div>');
  gEl("soNew").onclick=gMemStart;
  [].forEach.call(gEl("gBody").querySelectorAll("[data-mm]"),function(b){ b.onclick=function(){ gMemFlip(+b.dataset.mm); }; });
}
document.addEventListener("keydown",function(e){
  if(!G.view||G.view.indexOf("solo:")!==0||gEl("gamePanel").hidden) return;
  var t=e.target&&e.target.tagName; if(t==="INPUT"||t==="TEXTAREA") return;
  if(G.view==="solo:2048"){ var d={ArrowLeft:"L",ArrowRight:"R",ArrowUp:"U",ArrowDown:"D"}[e.key]; if(d){ e.preventDefault(); g48Move(d); } }
  if(G.view==="solo:words"){ if(e.key==="Enter"){ e.preventDefault(); gWordKey("enter"); } else if(e.key==="Backspace"){ e.preventDefault(); gWordKey("back"); } else if(/^[a-zA-Z]$/.test(e.key)&&!e.ctrlKey&&!e.metaKey){ gWordKey(e.key.toLowerCase()); } }
});

/* ----- leaderboard (search-only) ----- */
async function gShowLeaderboard(kind){
  clearInterval(G.poll); G.open=null; G.view="lb"; gEl("gTitle").textContent="🏆 Games Leaderboard";
  var k=kind&&(kind==="all"||kind==="sudoku"||kind==="solo"||GAMES_ENGINE[kind])?kind:(G.lbKind||"all"); G.lbKind=k;
  gEl("gBody").innerHTML='<div class="gseg" id="gLbKinds">'+[["all","🏅 Overall"]].concat(GVS.map(function(x){ return [x,GAMES_ENGINE[x].icon+" "+GAMES_ENGINE[x].name]; })).concat([["sudoku","🔢 Sudoku"],["solo","🧩 Solo"]]).map(function(x){ return '<button type="button" data-k="'+x[0]+'" class="'+(x[0]===k?'on':'')+'">'+x[1]+'</button>'; }).join("")+'</div><div id="gLbBox"><p style="color:#64748b">Loading…</p></div>'+
    '<p style="font-size:12px;color:#64748b;margin-top:10px" id="gLbNote">Points: win = 3, draw = 1. Tied players are ordered by wins, then fewer losses. Games against MeiBot don\'t count.</p>';
  [].forEach.call(gEl("gLbKinds").querySelectorAll("button"),function(b){ b.onclick=function(){ gShowLeaderboard(b.dataset.k); }; });
  var lb=await chatRawJson("lb.json"), players=(lb&&lb.players)||{};
  if(k==="sudoku") return gSudokuBoard(lb);
  if(k==="solo") return gSoloBoard(lb);
  var rows=Object.keys(players).map(function(key){ var pl=players[key], t={w:0,l:0,d:0};
    (k==="all"?GVS:[k]).forEach(function(x){ var s=(pl.stats||{})[x]; if(s){ t.w+=s.w||0; t.l+=s.l||0; t.d+=s.d||0; } });
    return {k:key,eid:pl.eid||key,nick:pl.nick||nickMap[key]||"",w:t.w,l:t.l,d:t.d,pts:t.w*3+t.d,n:t.w+t.l+t.d}; })
    .filter(function(r){ return r.n>0; })
    .sort(function(a,b){ return b.pts-a.pts||b.w-a.w||a.l-b.l; });
  var box=gEl("gLbBox"); if(!box) return;
  if(!rows.length){ box.innerHTML='<p style="color:#64748b">No finished games yet — be the first on the board!</p>'; return; }
  var medal=["🥇","🥈","🥉"];
  box.innerHTML='<table class="glb"><thead><tr><th>#</th><th>Player</th><th>W</th><th>L</th><th>D</th><th>Pts</th></tr></thead><tbody>'+
    rows.map(function(r,i){ return '<tr class="'+(r.k===gMeK()?'me':'')+'"><td class="rk">'+(medal[i]||(i+1))+'</td><td>'+esc(r.nick||r.eid)+(r.nick?' <span style="color:#94a3b8;font-size:12px">'+esc(r.eid)+'</span>':'')+'</td><td>'+r.w+'</td><td>'+r.l+'</td><td>'+r.d+'</td><td><b>'+r.pts+'</b></td></tr>'; }).join("")+'</tbody></table>';
}
/* ===== GAMES END ===== */

})();

})();
