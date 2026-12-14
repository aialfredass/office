/* Live board: reads the status file the site itself publishes (status.json, built from
   data/office.json at every publish), so an open page picks up the next publish without a
   reload. The server-rendered board stays as the fallback: if the fetch fails, returns junk,
   or the file is older than what is already on the page, nothing is replaced. The age line
   always shows the age of whatever is displayed. No Google account is involved. */
(function(){
  'use strict';
  var SRC='status.json';
  var STALE_MIN=90;

  function parse(d){
    var errs=[];
    if(!d||typeof d!=='object'){ return {ok:false,errs:['not an object'],agents:[],activity:[],as_of:'',as_of_label:''}; }
    if(!d.as_of||!d.as_of_label) errs.push('missing as_of');
    var agents=(Array.isArray(d.agents)?d.agents:[]).map(function(a){
      a=a||{};
      return {name:String(a.name||'').trim(), status:String(a.status||'').trim().toLowerCase(),
              task:String(a.task||'').trim()||null, line:String(a.line||'').trim()||null};
    });
    if(agents.length<13) errs.push('only '+agents.length+' agents');
    agents.forEach(function(a){
      if(!a.name) errs.push('an agent has no name');
      if(a.status!=='working'&&a.status!=='idle') errs.push(a.name+' has status '+a.status);
      if(a.status==='working'&&!a.task) errs.push(a.name+' working with no task');
      if(a.status==='idle'&&!a.line) errs.push(a.name+' idle with no line');
    });
    var acts=(Array.isArray(d.activity)?d.activity:[]).map(function(e){
      e=e||{};
      return {time:String(e.time||'').trim(), text:String(e.text||'').trim()};
    }).filter(function(e){ return e.time&&e.text; });
    if(!acts.length) errs.push('no activity entries');
    if(d.as_of && isNaN(Date.parse(d.as_of))) errs.push('as_of is not a date');
    return {ok:!errs.length, errs:errs, agents:agents, activity:acts, as_of:d.as_of||'', as_of_label:d.as_of_label||''};
  }
  function esc(s){ var d=document.createElement('div'); d.textContent=s==null?'':String(s); return d.innerHTML; }
  function render(data){
    var board=document.getElementById('board');
    if(!board||!data.ok) return false;
    board.innerHTML=data.agents.map(function(a){
      var word=a.status==='working'?'working now':'idle';
      var body=a.status==='working'?'<b>'+esc(a.task)+'</b>':'<span class="small">'+esc(a.line)+'</span>';
      return '<div class="boardrow" data-b="1"><span class="who">'+esc(a.name)+'</span>'+
        '<span class="task"><span class="statusdot '+a.status+'"></span>'+
        '<span class="statword '+a.status+'">'+word+'</span> · '+body+'</span></div>';
    }).join('');
    var diary=document.getElementById('diary');
    if(diary&&data.activity.length){
      diary.innerHTML=data.activity.map(function(e){
        return '<li><time>'+esc(e.time)+'</time><span class="tag real">real</span><span>'+esc(e.text)+'</span></li>';
      }).join('');
    }
    var sec=board.closest('section')||board.parentNode;
    sec.setAttribute('data-as-of',data.as_of);
    sec.setAttribute('data-as-of-label',data.as_of_label);
    ageLine(data.as_of,data.as_of_label);
    return true;
  }
  function ageLine(iso,label){
    var sec=document.querySelector('section[aria-label="Task board"]');
    if(!sec) return;
    iso=iso||sec.getAttribute('data-as-of');
    label=label||sec.getAttribute('data-as-of-label');
    if(!iso||!label) return;
    var mins=(Date.now()-Date.parse(iso))/60000;
    var el=sec.querySelector('.asof');
    if(mins>STALE_MIN){
      if(!el){ el=document.createElement('div'); el.className='asof'; sec.appendChild(el); }
      el.textContent='Statuses as of '+label;
    }else if(el){ el.remove(); }
  }
  function load(){
    return fetch(SRC+'?_='+Date.now(),{cache:'no-store'})
      .then(function(r){
        if(!r.ok) throw new Error('http '+r.status);
        return r.json();
      })
      .then(parse)
      .catch(function(e){ return {ok:false,errs:[String(e)],agents:[],activity:[],as_of:'',as_of_label:''}; });
  }
  function currentAsOf(){
    var sec=document.querySelector('section[aria-label="Task board"]');
    return sec?sec.getAttribute('data-as-of'):'';
  }
  window.officeLive={load:load,render:render,ageLine:ageLine,state:{}};
  function refresh(){
    load().then(function(d){
      window.officeLive.state=d;
      if(!d.ok){ ageLine(currentAsOf()); return; }
      var have=Date.parse(currentAsOf()||'')||0;
      if(Date.parse(d.as_of)>=have){ render(d); }
      else { ageLine(currentAsOf()); }
    });
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',refresh);
  else refresh();
  setInterval(refresh,5*60*1000);
  setInterval(function(){ ageLine(currentAsOf()); },60*1000);
})();
