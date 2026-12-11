/* same verdict token as the single-page office: ALLPASS2 when the office page checks out */
setTimeout(function(){try{
  var want=['The office','One job one output','Office group chat','Latest job for each agent','House rules'];
  var h=[].map.call(document.querySelectorAll('h2'),function(x){return x.textContent.trim()});
  var sky=!!(window.OFFICE&&OFFICE.skyNow);
  var ok=h.join('|')===want.join('|')&&!!document.querySelector('canvas')&&!!document.getElementById('chatText')&&!!document.getElementById('chatDebateQuick')&&sky;
  window.__chk=ok?'ALLPASS2':'FAIL2:'+h.join('|')+'|sky='+sky;
  document.body.setAttribute('data-chk',window.__chk);
}catch(e){document.title='ERR2 '+e.message}},11000)
