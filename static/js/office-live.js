/* Live board: reads the published status sheet in the browser at load time, so the board is
   current whenever someone opens the page. The server-rendered board stays as the fallback:
   if the fetch fails, returns junk, or the sheet is older than what is already on the page,
   nothing is replaced. The age line always shows the age of whatever is displayed. */
(function(){
  'use strict';
  var SHEET='1aQmGbX1jXsOZDJBuWgviBg_Hst9APXV-sMyiAe-OnVQ';
  var STALE_MIN=90;

  function csvUrl(tab,id){
    return 'https://docs.google.com/spreadsheets/d/'+(id||SHEET)+'/gviz/tq?tqx=out:csv&sheet='+encodeURIComponent(tab)+'&_='+Date.now();
  }
  function parseCsv(text){
    var rows=[],row=[],cur='',q=false,i=0,c;
    for(;i<text.length;i++){
      c=text[i];
      if(q){
        if(c==='"'){ if(text[i+1]==='"'){cur+='"';i++;} else q=false; }
        else cur+=c;
      }else if(c==='"'){ q=true; }
      else if(c===','){ row.push(cur); cur=''; }
      else if(c==='\n'){ row.push(cur); rows.push(row); row=[]; cur=''; }
      else if(c!=='\r'){ cur+=c; }
    }
    if(cur!==''||row.length){ row.push(cur); rows.push(row); }
    return rows;
  }
  function cells(rows,tab){
    return (rows||[]).filter(function(r){ return r && r.length && String(r[0]||'').trim()!==''; });
  }
  function parseSheet(board,activity,meta){
    var errs=[];
    var m={};
    cells(meta).forEach(function(r){ if(r[0]) m[String(r[0]).trim()]=String(r[1]||'').trim(); });
    if(!m.as_of||!m.as_of_label) errs.push('meta missing as_of');
    var agents=cells(board).slice(1).map(function(r){
      return {name:String(r[0]||'').trim(), status:String(r[1]||'').trim().toLowerCase(),
              task:String(r[2]||'').trim()||null, line:String(r[3]||'').trim()||null};
    });
    if(agents.length<13) errs.push('only '+agents.length+' agents');
    agents.forEach(function(a){
      if(!a.name) errs.push('an agent has no name');
      if(a.status!=='working'&&a.status!=='idle') errs.push(a.name+' has status '+a.status);
      if(a.status==='working'&&!a.task) errs.push(a.name+' working with no task');
      if(a.status==='idle'&&!a.line) errs.push(a.name+' idle with no line');
    });
    var acts=cells(activity).slice(1).map(function(r){
      return {time:String(r[0]||'').trim(), text:String(r[1]||'').trim()};
    }).filter(function(e){ return e.time&&e.text; });
    if(!acts.length) errs.push('no activity entries');
    if(m.as_of && isNaN(Date.parse(m.as_of))) errs.push('as_of is not a date');
    return {ok:!errs.length, errs:errs, agents:agents, activity:acts, as_of:m.as_of||'', as_of_label:m.as_of_label||''};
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
  function load(id){
    return Promise.all([fetch(csvUrl('Board',id),{cache:'no-store'}),
                        fetch(csvUrl('Activity',id),{cache:'no-store'}),
                        fetch(csvUrl('Meta',id),{cache:'no-store'})])
      .then(function(rs){
        return Promise.all(rs.map(function(r){
          if(!r.ok) throw new Error('http '+r.status);
          return r.text();
        }));
      })
      .then(function(t){ return parseSheet(parseCsv(t[0]),parseCsv(t[1]),parseCsv(t[2])); })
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
