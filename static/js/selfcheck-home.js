/* same verdict token as the single-page office: ALLPASS2 when the office page checks out.
   The 3D canvas and the sky arrive a few seconds after load, so it keeps checking until they do. */
(function(){
  var want=['The office','One job one output','Office group chat','Latest job for each agent','House rules'];
  var tries=0;
  function check(){
    tries++;
    var h=[].map.call(document.querySelectorAll('h2'),function(x){return x.textContent.trim()});
    var sky=!!(window.OFFICE&&OFFICE.skyNow);
    var ok=h.join('|')===want.join('|')&&!!document.querySelector('canvas')&&!!document.getElementById('chatText')&&!!document.getElementById('chatDebateQuick')&&sky;
    window.__chk=ok?'ALLPASS2':'FAIL2:'+h.join('|')+'|sky='+sky;
    if(ok||tries>=25){document.body.setAttribute('data-chk',window.__chk);return true}
    return false;
  }
  var iv=setInterval(function(){if(check())clearInterval(iv)},2000);
})();
