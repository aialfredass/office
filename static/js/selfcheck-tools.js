/* same verdict token as the single-page office: ALLPASS2 when every free tool is listed */
setTimeout(function(){try{
  var n=document.querySelectorAll('.ftools a').length, want=31;
  var ok=n===want;
  window.__chk=ok?'ALLPASS2':'FAIL2:ft='+n;
  document.body.setAttribute('data-chk',window.__chk);
}catch(e){document.title='ERR2 '+e.message}},1200)
