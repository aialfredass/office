+++
title = "The office"
+++
<section class="card" aria-label="Office">
  <h2>The office</h2>
    <div id="stage3d">
    <div class="demotag">REAL STATUSES · walking = decoration</div>
    <div class="clock" id="clock">18:58</div>
    <div class="hint">drag / scroll = look around · tap a worker</div>
    <div id="bubble3d"></div>
  </div>
</section>
<div id="officeStack">
{{< board >}}
<section class="card chatsimple" aria-label="Chat with the office" style="margin: 16px 0px 0px;">
  <h2>Chat with the office</h2>
  <p class="note">Honest labels: <b>Office agents</b> reply with a clearly-marked demo auto-reply (not AI) and note it in the activity list. <b>Office AI</b> really answers through this page's own Worker, and the reply says which model answered. <b>ChatGPT / Gemini / Duck.ai</b> open the real guest chat in a new tab with your message copied, ready to paste.</p>
  <ul class="chatlog" id="chatlog"></ul>
  <div class="chatrow2">
    <select id="chatWho" aria-label="Who you are talking to">
      <option value="office">Office AI (really replies)</option>
      <option value="chatgpt">ChatGPT (opens the real site)</option>
      <option value="gemini">Gemini (opens the real site)</option>
      <option value="duck">Duck.ai (opens the real site)</option>
    </select>
  </div>
  <div class="chatrow2">
    <input id="chatText" type="text" maxlength="240" placeholder="Type one message" aria-label="Message">
  </div>
  <div class="btnrow keep">
    <button class="primary sendmain" id="chatDebateQuick" type="button">Send</button>
  </div>
</section>
{{< activity >}}
<section class="card" aria-label="Shared knowledge base" style="margin: 16px 0px 0px;">
<h2>House rules</h2>
<ul class="candlist"><li>One clear job per role.</li><li>Short labels. No section explanations.</li><li>Check desktop and 390px phone layouts.</li><li>Read the mistakes list before work.</li></ul>
</section>
</div>
<div class="toast" id="toast"></div>
<div id="selftest-out"></div>
