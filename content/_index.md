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
<section class="card chatsimple" aria-label="Office group chat" style="margin: 16px 0px 0px;">
  <h2>Office group chat</h2>
  <ul class="chatlog" id="chatlog"></ul>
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
