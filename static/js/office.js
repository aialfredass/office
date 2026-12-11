
"use strict";
/* ---------------- Real data (snapshot republished by Instinct) ---------------- */
const AGENTS = [
 {id:"research", name:"Researcher", emoji:"🔎", color:"#e0a23b", skin:"#f2c79b", role:"I dig up facts, prices and sources for you.",
  status:"idle", now:null,
  job:"Finds facts, prices and sources; asks the guest AIs generic research questions and brings the answers back",
  last:"Nightly study agent runs 7pm to 12am", lastTime:"as of 12:10pm Fri 27 Nov"},
 {id:"planner", name:"Scheduler",        emoji:"⏰", color:"#3b6fe0", skin:"#eec39a", role:"I run your reminders and the 8am rundown.",
  status:"idle", now:null,
  job:"Rolling next-24-hours brief always prepped: rundowns, the 8am and 8pm checks, wake times",
  last:"Delivered the 8am morning rundown; next duty is the 8pm school-tomorrow check", lastTime:"today 8:00am"},
 {id:"parcel", name:"Parcel Tracker",    emoji:"📦", color:"#22a06b", skin:"#f0c8a0", role:"I watch your parcel tracking.",
  status:"idle", now:null,
  job:"Re-checks active trackings on a cadence; reports only status changes - contents and couriers stay private",
  last:"Re-checked live tracking; the tracked parcels show delivered (details kept private)", lastTime:"this morning"},
 {id:"video", name:"Video Maker",        emoji:"🎬", color:"#c0567d", skin:"#e9bd97", role:"I make your explainer videos.",
  status:"working", now:"Re-making unposted videos with the new voice",
  job:"Non-stop explainer production line: render, review, and keep learning to make better videos",
  last:"TikTok poster: posted T22, T23, T24; fixed slots 8:00am, 12:30pm, 5:00pm, 8:00pm, 10:00pm; T25 posts 12:30pm today; 58 new-voice videos queued", lastTime:"as of 12:10pm Fri 27 Nov"},
 {id:"web", name:"Web Builder",          emoji:"🛠️", color:"#7a4fd0", skin:"#f2c79b", role:"I build and test your websites.",
  status:"working", now:"Keeping this page up to date",
  job:"Owns this page - your layout asks as they come; standing duty to re-run the self-check and fix stale parts",
  last:"Removed two sections and refreshed statuses from real data", lastTime:"12:10pm today"},
 {id:"writer", name:"Writer / Scripts",  emoji:"✍️", color:"#d0672c", skin:"#eec39a", role:"I write scripts, posts and captions.",
  status:"idle", now:null,
  job:"Keeps the script backlog one video ahead - the next script is drafted and polished while one renders",
  last:"174 approved video topics, list sent to Alfred", lastTime:"as of 12:10pm Fri 27 Nov"},
 {id:"relay", name:"Message Relay",      emoji:"📨", color:"#3fa7a0", skin:"#f0c8a0", role:"I deliver updates and messages for you on WhatsApp.",
  status:"idle", now:null,
  job:"Runs standing generic-topic debate rounds with the no-login guest AIs, honestly labelled",
  last:"Delivered your morning rundown + video 1 on WhatsApp", lastTime:"today 8:00am"},
 {id:"review", name:"Reviewer",          emoji:"✅", color:"#5c8a3c", skin:"#e9bd97", role:"I fact-check and test before anything reaches you.",
  status:"idle", now:null,
  job:"Standing quality gate: reviews every video, script and page publish against dated public sources",
  last:"Studied a smooth AI video and found fixes for camera shake", lastTime:"this morning"},
 {id:"supervisor", name:"Supervisor · Boss",  emoji:"🕵️", color:"#33415c", skin:"#f2c79b", role:"I check every agent's work before it reaches you. (A role Instinct plays, not a separate program.)",
  status:"idle", now:null,
  job:"Status auditor: keeps every shown status matching real running work; final call when roles disagree",
  last:"Audited every worker's page status against real running tasks and fixed the stale ones", lastTime:"today ~4:52pm"},
 {id:"hiring", name:"Hiring Manager",  emoji:"🧲", color:"#5c6bc0", skin:"#e9bd97", role:"I look for more free no-login AI agents and AI websites for you.",
  status:"idle", now:null,
  job:"Owns the verified free-tools list - checks each candidate is really free with no login, keeps the AI tools room stocked with honest labels",
  last:"Verified ScholarSail as a free study toolkit (no account for the basics) and added it to the AI tools room", lastTime:"today 2:08pm"},
 {id:"eventupd", name:"Event Updater",  emoji:"🗓️", color:"#9c3fa0", skin:"#f0c8a0", role:"I keep the events website up to date: add the new event row, lay out the page, send you photo picks, and publish only after you approve.",
  status:"idle", now:null,
  job:"Keeps public event info current - school-tomorrow status and upcoming events, from public sources only",
  last:"School events site update published; its worker was closed after publishing", lastTime:"today"},
 {id:"biz", name:"Business Ideas", emoji:"\u{1F4A1}", color:"#b8860b", skin:"#eec39a", role:"I look for business ideas for you.",
  status:"idle", now:null,
  job:"Standing brief: one researched business idea per round built only on free tools, with public sources and honest effort estimates",
  last:"Idle, no schedule; being checked (as of 12:10pm Fri 27 Nov)", lastTime:"as of 12:10pm Fri 27 Nov"},
 {id:"accountant", name:"Accountant", emoji:"🧾", color:"#2e8b8b", skin:"#eac39b", role:"I track your spending and claims.",
  status:"idle", now:null,
  job:"Tracks your spending and claims; makes the plain and styled statements when you ask",
  last:"Ledger kept up to date; amounts stay off this public page", lastTime:"as of 12:10pm Fri 27 Nov"}
];

/* Guest AIs (Alfred's request 19 Nov ~7:35pm): one enclosed room in the 3D office.
   HONEST STATUSES: the three outside AIs are not connected live - they sit idle here
   unless a real debate is running (Instinct runs those off-page and pastes the transcript).
   Office AI is the in-page one: its typing is REAL and live, shown only while it is
   actually generating a reply on this page. */
const GUEST_AIS = [
 {id:"guest:chatgpt", name:"ChatGPT", emoji:"✦", color:"#10a37f", skin:"#f2c79b", seat:"the critic",
  note:"A real outside AI (chatgpt.com), not connected live to this page. Signed in with a free account, it really answered a generic test question on 20 Nov ~8:07pm. In real debates it plays the critic. Account version: signed in with the Gmail account Alfred made for Instinct (checked 24 Nov 2026, 1:06pm). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:gemini", name:"Gemini", emoji:"✧", color:"#4a86e8", skin:"#e9bd97", seat:"the challenger",
  note:"A real outside AI (gemini.google.com), not connected live to this page. In real debates it plays the challenger. Account version: signed in with the Gmail account Alfred made for Instinct (checked 24 Nov 2026, 1:06pm). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:duck", name:"Duck.ai", emoji:"🦆", color:"#de5833", skin:"#f0c8a0", seat:"the opener",
  note:"A real outside AI (duck.ai), not connected live to this page. In real debates it gives the opening. No account exists for it: free, no-login (label confirmed 24 Nov 2026). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:office", name:"Pollinations", emoji:"🤖", color:"#7c5cbf", skin:"#eec39a", seat:"the in-page one",
  note:"The in-page AI that really answers in the group chat and the debate hall. It is served by a Cloudflare Worker on this site's account, running real models from the Workers AI catalogue, and every reply names the model that answered. It types here only while it is really generating a reply on this page."},
 {id:"guest:deepai", name:"DeepAI", emoji:"🧠", color:"#8e44ad", skin:"#f0c8a0", seat:"extra voice",
  note:"A real outside AI (deepai.org/chat, standard chat), not connected live to this page. Verified free with no login on 19 Nov; signed in with a free account it really answered a generic test on 20 Nov ~8:09pm. Account version: signed in with the Gmail account Alfred made for Instinct (checked 24 Nov 2026, 1:06pm). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:brave", name:"Ask Brave", emoji:"🦁", color:"#fb542b", skin:"#e9bd97", seat:"answers with sources",
  note:"A real outside AI (search.brave.com/ask), not connected live to this page. Verified free with no login on 19 Nov - it answers with source links. No account exists for it: free, no-login (label confirmed 24 Nov 2026). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:perplexity", name:"Perplexity", emoji:"🔎", color:"#20808d", skin:"#f0c8a0", seat:"source finder",
  note:"A real outside AI (perplexity.ai), not connected live to this page. Signed in with a free account, it really answered a generic test question on 20 Nov ~8:10pm. Account version: signed in with the Gmail account Alfred made for Instinct (checked 24 Nov 2026, 1:06pm). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:qwen", name:"Qwen", emoji:"🌀", color:"#7b61ff", skin:"#f0c8a0", seat:"the new voice",
  note:"A real outside AI (chat.qwen.ai), not connected live to this page. Account version: signed in with the Gmail account Alfred made for Instinct (checked 27 Nov 2026, 12:04pm); it really answered a generic test on 22 Nov ~3:19pm. Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:notebook", name:"NotebookLM", emoji:"📓", color:"#1a73e8", skin:"#e9bd97", seat:"the notebook keeper",
  note:"A real outside AI (notebooklm.google.com), previously signed in with a Google account - it really answered a generic test on 22 Nov ~3:20pm. It works best with sources added. Account version: signed in with the Gmail account Alfred made for Instinct (checked 24 Nov 2026, 1:06pm). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:meta", name:"Meta AI", emoji:"♾", color:"#0866ff", skin:"#f0c8a0", seat:"the newcomer",
  note:"A real outside AI (meta.ai), not connected live to this page. Account version: signed in with the Gmail account Alfred made for Instinct (checked 24 Nov 2026, 1:12pm). Its status here is not live - it sits idle unless a real debate is running."},
 {id:"guest:instinct", name:"Instinct", emoji:"🎤", color:"#33415c", skin:"#f2c79b", seat:"the host",
  note:"That's me - I host the debates and run this office. Not an outside AI: I build and republish this page, so this seat is just the host's chair at the table."}
];
const REAL_ENTRIES = [
["27 Nov ~12:17pm", "Video Maker: new-voice re-dos done for T25 to T123 (T40 and T44 skipped as asked). Now on video 124."],
["27 Nov ~12:17pm", "TikTok uploader: T121 to T123 stored after T120 in the new-voice queue, with their captions."],
["27 Nov ~12:10pm", "TikTok: T22, T23 and T24 are posted. T25 posts at 12:30pm today. 58 new-voice videos are queued."],
["27 Nov ~12:07pm", "174 video topics approved for 5 posts a day through 31 Dec. The list was sent to Alfred."],
["27 Nov ~11:51am", "The new video voice was chosen."],
["27 Nov ~11:42am", "Fix for the buzz in the videos started: unposted videos are being re-made with the new voice."],
];
const LS = {user:"aio3_user_v1", reqs:"aio3_reqs_v1", night:"aio3_night_v1"};

/* ---------------- State ---------------- */
try{localStorage.removeItem(LS.user);localStorage.removeItem(LS.reqs)}catch(e){}
let userEntries = [];
let requests    = JSON.parse(localStorage.getItem(LS.reqs)||"[]");
function saveUser(){}
function saveReqs(){localStorage.setItem(LS.reqs,JSON.stringify(requests.slice(0,20)))}
function nowTime(){const d=new Date();return String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")}
function addUserEntry(text){}
function esc(s){return s.replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}

/* ---------------- Board (real statuses only) ---------------- */
const boardEl=document.getElementById("board");
const sim={};
AGENTS.forEach(a=>{sim[a.id]={status:a.status, task:a.now}});
function agentState(id){return sim[id]||{status:"idle",task:null}}
function renderBoard(){
  boardEl.innerHTML="";
  AGENTS.forEach(a=>{
    const s=agentState(a.id);
    const row=document.createElement("div"); row.className="boardrow";
    const statusWord=s.status==="working"?'<span class="statword working">working now</span>':'<span class="statword idle">idle</span>';
    const taskHtml=s.task?'<b>'+esc(s.task)+'</b>':'<span class="small">no live task running right now</span>';
    row.innerHTML='<span class="who">'+a.emoji+' '+a.name+'</span>'+
      '<span class="task"><span class="statusdot '+s.status+'"></span>'+statusWord+' &middot; '+taskHtml+
      '<span class="standjob">Standing job: '+esc(a.job)+'</span>'+
      '<span class="lastjob">Last job: '+esc(a.last)+' ('+esc(a.lastTime)+')</span>'+
      '<span class="rowage small">snapshot published just now</span>'+
      '<button class="mini" data-consult="'+a.id+'" type="button" title="Really ask Office AI (free, no login) for one suggestion for this role">🤝 AI advice</button></span>';
    boardEl.appendChild(row);
  });
}
/* renderBoard() not called: the board ships as static HTML on the page */

/* ---- honest liveness (Alfred 8:21-8:22pm): ages tick in the browser; the page checks for a fresher snapshot every minute, same-origin, free, no key ---- */
const SNAPSHOT_TS=(window.__SNAPSHOT_TS||1796985780000); // assembly replaces the 0 with the publish epoch (ms)
function ageText(ms){ const s=Math.max(0,Math.floor(ms/1000)); if(s<60)return s+"s"; const m=Math.floor(s/60); if(m<60)return m+"m"; return Math.floor(m/60)+"h "+(m%60)+"m"; }
setInterval(()=>{
  const el=document.getElementById("snapAge"); if(el) el.textContent=ageText(Date.now()-SNAPSHOT_TS)+" ago";
  document.querySelectorAll(".rowage").forEach(e=>{ e.textContent="snapshot published "+ageText(Date.now()-SNAPSHOT_TS)+" ago"; });
},15000);
if(location.protocol.indexOf("http")===0) setInterval(async()=>{
  try{
    const t=await (await fetch(location.pathname,{cache:"no-store"})).text();
    const m=t.match(/SNAPSHOT_TS=(\d{10,})/);
    if(m&&+m[1]>SNAPSHOT_TS){
      const toast=document.getElementById("toast");
      if(toast){ toast.textContent="Instinct published a fresher snapshot - tap to update"; toast.classList.add("on"); toast.onclick=()=>location.reload(); }
    }
  }catch(e){}
},60000);

/* ================= 3D OFFICE ================= */
const OFFICE = {ready:false, chars:{}, movers:{}, night:false};
window.OFFICE=OFFICE; OFFICE.snapshotTs=SNAPSHOT_TS;
const AISLE_Z = 0.8;
const DESK_POS = [ // 19 Nov 7:45pm: spread into the bigger office so the Guest AI room can sit against the left wall; same pattern: two groups of 4 + middle pair, all facing away from the whiteboard
  {x:-10.2,z:-5.9,side:1,corr:-8.6,turn:1},{x:-7.0,z:-5.9,side:-1,corr:-8.6,turn:1},{x:-3.8,z:-5.9,side:1,corr:-2.2,turn:1},{x:-0.6,z:-5.9,side:-1,corr:1.0,turn:1},
  {x:-10.2,z:-1.7,side:1,corr:-8.6,turn:1},{x:-7.0,z:-1.7,side:-1,corr:-8.6,turn:1},{x:-3.8,z:-1.7,side:1,corr:-2.2,turn:1},{x:-0.6,z:-1.7,side:-1,corr:1.0,turn:1},
  {x:13.0,z:8.0,side:1,rot:1},{x:2.6,z:-5.9,side:1,corr:1.0,turn:1},{x:2.6,z:-1.7,side:-1,corr:1.0,turn:1},
  {x:5.8,z:-3.8,side:1,corr:1.0,turn:1},{x:0,z:0,side:1}]; // 21 Nov 11:19pm: Accountant takes the last free desk - four full lines of 3 (3-3-3-3, Alfred 11:17pm)
{let n=0;DESK_POS.forEach(p=>{if(!p.rot){const row=n%3,col=Math.floor(n/3);p.x=-22.0+col*7.5;p.z=-11.4+row*3.8;p.corr=p.x+1.6;p.side=-1;p.turn=0;p.face=1;n++}});} // 20 Nov 10:26am: desks on the freed left side, wide gaps; still 4 front-to-back lines of 3 (3,3,3,2)
{const sd=DESK_POS.find(p=>p.rot);sd.x=21.25;sd.z=9.13;} // centred in the Supervisor room; he sits on the east side looking straight at the left-wall door
/* Supervisor's private room (back-right): real rectangle, used to guarantee no desk intersects it */
const SUP_ROOM = {x0:15.5, x1:27.2, z0:4.0666667, z1:14.2}; // 20 Nov 10:29am: stack fits inside the office - Supervisor front wall flush with the front rim, no overhang
const GUEST_ROOM = {x0:15.5, x1:27.2, z0:-6.0666667, z1:4.0666667}; // middle of the right-wall stack, exactly the same size
const SPOTS = {
  coffee:{x:8.5,z:-12.5},
  board:{x:0.1,z:-15.6},
  meet:(()=>{const a=[];for(let i=0;i<10;i++){a.push({x:-16.7+i*1.7,z:3.3});a.push({x:-16.7+i*1.7,z:11.5});}a.push({x:-19.4,z:5.9},{x:-19.4,z:8.9},{x:2.0,z:7.4});for(let i=0;i<11;i++){if(i!==4)a.push({x:-18.0+i*1.7,z:2.2});a.push({x:-18.0+i*1.7,z:12.6});}a.push({x:1.9,z:5.2},{x:1.9,z:9.6});return a})()
};
function initOffice(){
  const stage=document.getElementById("stage3d");
  const W=stage.clientWidth, H=stage.clientHeight;
  const renderer=new THREE.WebGLRenderer({antialias:true});
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));
  renderer.setSize(W,H);
  stage.appendChild(renderer.domElement);
  OFFICE.renderer=renderer;
  const scene=new THREE.Scene();
  scene.background=new THREE.Color(0xdfe6f2);
  OFFICE.scene=scene;
  const cam=new THREE.PerspectiveCamera(46,W/H,0.1,120);
  OFFICE.cam=cam;
  const orbit={theta:0, phi:0.78, r:26, tx:2, ty:0.1, tz:-1};
  OFFICE.orbit=orbit;
  function fitView(){ const a=cam.aspect; cam.fov = a<0.85?66:(a<1.25?54:42); orbit.r = a<0.85?70:(a<1.25?70:42); cam.updateProjectionMatrix(); applyCam(); }
  fitView();
  function applyCam(){
    const sp=Math.sin(orbit.phi), cp=Math.cos(orbit.phi);
    cam.position.set(orbit.tx+orbit.r*sp*Math.sin(orbit.theta), orbit.ty+orbit.r*cp, orbit.tz+orbit.r*sp*Math.cos(orbit.theta));
    cam.lookAt(orbit.tx,orbit.ty,orbit.tz);
  }
  applyCam();
  /* lights */
  const hemi=new THREE.HemisphereLight(0xffffff,0x8a94a8,0.72); scene.add(hemi);
  const dir=new THREE.DirectionalLight(0xfff2dd,0.5); dir.position.set(6,12,7); scene.add(dir);
  const dir2=new THREE.DirectionalLight(0xdde8ff,0.25); dir2.position.set(-7,9,-5); scene.add(dir2); // soft fill
  OFFICE.hemi=hemi; OFFICE.dir=dir;
  /* materials */
  const M=(c,r)=>new THREE.MeshLambertMaterial({color:c});
  const matFloor=M(0xcfd8e8), matWall=M(0xe6ebf5), matDesk=M(0x7a8494), matDeskTop=M(0xd8b58c),
        matScreen=M(0x101826), matChair=M(0x5a6a86), matGlass=new THREE.MeshLambertMaterial({color:0xbfe3f5,transparent:true,opacity:0.28}),
        matPlant=M(0x3f8f5a), matPot=M(0xb07050), matCounter=M(0x8a6f5c), matRug=M(0xbcc8de), matRug2=M(0xc9b8de);
  OFFICE.mats={matFloor,matWall,matRug,matRug2};
  const box=(w,h,d,mat,x,y,z,ry)=>{const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);if(ry)m.rotation.y=ry;scene.add(m);return m};
  /* floor + walls (back + sides, open front) */
  box(51,0.3,31,matFloor,2,-0.15,-1); OFFICE.officeBigger=true; OFFICE.officeBigger2=true; OFFICE.officeBigger3=true; OFFICE.rightFlush=true; // 20 Nov ~2:30pm Alfred: whole office bigger, all rooms + desks flush against the walls // Alfred 19 Nov ~7:36pm: walls moved out, more floor, bigger view
  box(51,3.2,0.3,matWall,2,1.6,-16.5);
  box(0.3,3.2,31,matWall,-23.5,1.6,-1);
  box(0.3,3.2,31,matWall,27.5,1.6,-1);
  box(51,0.5,0.3,matWall,2,0.25,14.5); // low front rail
  /* skirting stripe */
  box(51,0.12,0.34,M(0x9fb0cc),2,0.06,-16.48);
  /* tiled floor overlay */
  const fcv=document.createElement("canvas"); fcv.width=fcv.height=256;
  const fg=fcv.getContext("2d");
  fg.fillStyle="#d9e0ec"; fg.fillRect(0,0,256,256);
  fg.fillStyle="rgba(255,255,255,0.35)";
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){ if((i+j)%2) fg.fillRect(i*64+3,j*64+3,58,58); }
  fg.strokeStyle="#c2ccde"; fg.lineWidth=4;
  for(let i=0;i<=4;i++){ fg.beginPath(); fg.moveTo(i*64,0); fg.lineTo(i*64,256); fg.stroke(); fg.beginPath(); fg.moveTo(0,i*64); fg.lineTo(256,i*64); fg.stroke(); }
  const ftex=new THREE.CanvasTexture(fcv); ftex.wrapS=ftex.wrapT=THREE.RepeatWrapping; ftex.repeat.set(9.5,6.4);
  const floorTop=new THREE.Mesh(new THREE.PlaneGeometry(50.4,30.4),new THREE.MeshLambertMaterial({map:ftex}));
  floorTop.rotation.x=-Math.PI/2; floorTop.position.set(2,0.006,-1); scene.add(floorTop);
  /* rugs: desk zone + meeting room */
  const rug1=box(29,0.03,12.64,matRug,-8.7,0.015,8.02); OFFICE.meetingWider=true; OFFICE.roomsFillWall=true;      // meeting room rug
  const rug2=box(24.7,0.03,10.5,matRug,-10.75,0.015,-8.25);
  /* dotted walkway along the aisle */
  const dotMat=M(0xffffff);
  for(let x=-6.5;x<=13.5;x+=1.1){
    const d=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.05,10),dotMat);
    d.position.set(x,0.03,AISLE_Z); scene.add(d);
  }
  for(let z=-0.1;z>=-3.2;z-=0.9){ // branch to coffee
    const d=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.05,10),dotMat);
    d.position.set(13.7,0.03,z); scene.add(d);
  }
  /* desks with emoji screens */
  function screenTexture(emoji,color){
    const cv=document.createElement("canvas"); cv.width=128; cv.height=80;
    const g=cv.getContext("2d");
    g.fillStyle="#0d1420"; g.fillRect(0,0,128,80);
    g.fillStyle=color; g.fillRect(0,0,128,6);
    g.font="34px sans-serif"; g.textAlign="center"; g.textBaseline="middle";
    g.fillText(emoji,64,34);
    g.fillStyle="#33415c"; g.fillRect(20,58,88,4); g.fillRect(20,66,60,4);
    const tx=new THREE.CanvasTexture(cv); return tx;
  }
  OFFICE.lShapedDesks=true; OFFICE.desksLeft=true;
  OFFICE.supRoomClear=true; OFFICE.guestRoomClear=true; // checked below against the real room rectangles
  OFFICE.facingAway=true;   // every normal desk faces away from the whiteboard (checked below)
  OFFICE.wallsClear=true;   // no desk furniture pokes into the back or side walls (checked below)
  AGENTS.forEach((a,i)=>{
    const p=DESK_POS[i];
    if(p.rot){ // Supervisor's boss office (Alfred 20 Nov 10:40am): big executive desk, tall chair, rug, shelves, plant - he still sits on the east side facing his door
      OFFICE.supFacesDoor=true; OFFICE.bossDecor=true;
      box(6.0,0.03,4.2,M(0x3d4663),21.5,0.055,9.13);                   // rug under the desk area (above the room rug)
      box(2.6,0.1,1.2,matDeskTop,20.8,0.74,9.13);                      // executive desk top
      box(0.12,0.72,1.1,matDesk,19.6,0.37,9.13); box(0.12,0.72,1.1,matDesk,22.0,0.37,9.13); // panel ends
      box(2.4,0.5,0.07,matDesk,20.8,0.45,9.66);                        // modesty panel, door side
      box(0.05,0.54,0.86,matScreen,20.3,1.12,9.13);                    // monitor, facing him
      box(0.06,0.2,0.1,matScreen,20.3,0.85,9.13);
      const scr=new THREE.Mesh(new THREE.PlaneGeometry(0.78,0.46),new THREE.MeshBasicMaterial({map:screenTexture(a.emoji,a.color)}));
      scr.position.set(20.36,1.12,9.13); scr.rotation.y=Math.PI/2; scene.add(scr);
      box(0.2,0.03,0.5,M(0x2a3547),21.4,0.8,9.13);                     // keyboard
      box(0.6,0.08,0.6,matChair,22.45,0.48,9.13);                      // executive chair, east side - he looks straight at the door
      box(0.08,0.9,0.6,matChair,22.8,0.9,9.13);                        // tall chair back
      box(0.08,0.45,0.08,matChair,22.45,0.22,9.13);
      box(0.35,2.0,2.6,M(0x8a6748),26.9,1.0,10.7);                     // bookshelf, right wall
      [0.6,1.15,1.7].forEach(sy=>{ for(let b=0;b<5;b++){ box(0.24,0.34,0.3,M([0xb3543f,0x3f6fb3,0x4f9b5e,0xc7a23a,0x7a5fb0][b]),26.85,sy+0.17,9.75+b*0.5); } });
      box(2.8,1.9,0.32,M(0x8a6748),18.3,0.95,4.32);                    // low shelf, back wall
      [17.3,18.0,18.7,19.3].forEach((bx,b)=>{ box(0.3,0.4,0.24,M([0x3f6fb3,0xb3543f,0xc7a23a,0x4f9b5e][b]),bx,1.15,4.32); });
      const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.24,0.4,10),M(0xa8542c)); pot.position.set(25.9,0.2,4.5); scene.add(pot);
      const pl=new THREE.Mesh(new THREE.SphereGeometry(0.5,10,8),M(0x3e8e4f)); pl.position.set(25.9,0.95,4.5); scene.add(pl);
      const pl2=new THREE.Mesh(new THREE.SphereGeometry(0.34,10,8),M(0x55a867)); pl2.position.set(25.7,1.25,4.65); scene.add(pl2);
      return;
    }
    /* L-shaped table: main top + return toward the chair side. f = facing (1 normal, -1 turned around); s = return side (flipped by the turn) */
    const f=(p.face||p.turn)?-1:1, s=(p.side||-1)*(p.turn?-1:1);
    box(2.2,0.09,1.05,matDeskTop,p.x,0.74,p.z);                       // main top
    box(0.6,0.09,1.35,matDeskTop,p.x+0.8*s,0.74,p.z+1.15*f);          // return top (the L)
    box(0.09,0.72,0.09,matDesk,p.x-1,0.37,p.z-0.42); box(0.09,0.72,0.09,matDesk,p.x+1,0.37,p.z-0.42);
    box(0.09,0.72,0.09,matDesk,p.x+1,0.37,p.z+0.42);
    box(0.09,0.72,0.09,matDesk,p.x+1.05*s,0.37,p.z+1.75*f);           // return far leg
    if(a.id!=="supervisor"){ // guarantee: nothing intersects the Supervisor's room
      const dx0=p.x-1.1, dx1=p.x+1.1, dz0=Math.min(p.z-0.525,p.z+1.825*f), dz1=Math.max(p.z-0.525,p.z+1.825*f); // main + return footprint
      if(dx1>SUP_ROOM.x0 && dx0<SUP_ROOM.x1 && dz1>SUP_ROOM.z0 && dz0<SUP_ROOM.z1) OFFICE.supRoomClear=false;
      if(dx1>GUEST_ROOM.x0 && dx0<GUEST_ROOM.x1 && dz1>GUEST_ROOM.z0 && dz0<GUEST_ROOM.z1) OFFICE.guestRoomClear=false;
      if(f!==-1) OFFICE.facingAway=false; // normal desks must face away from the whiteboard
      if(p.z+1.825*f < -16.15) OFFICE.wallsClear=false;   // return must not reach the back wall
      if(p.x-1.1 < -23.15 || p.x+1.1 > 27.05) OFFICE.wallsClear=false; // desk + return must not reach a side wall (office is wider on the left)
    }
    // monitor (screen faces the seated worker)
    box(0.86,0.54,0.05,matScreen,p.x,1.12,p.z+0.12*f);
    box(0.1,0.2,0.06,matScreen,p.x,0.85,p.z+0.12*f);
    const sc=new THREE.Mesh(new THREE.PlaneGeometry(0.78,0.46),new THREE.MeshBasicMaterial({map:screenTexture(a.emoji,a.color)}));
    sc.position.set(p.x,1.12,p.z+0.151*f); if(f<0)sc.rotation.y=Math.PI; scene.add(sc);
    // keyboard
    box(0.5,0.03,0.2,M(0x2a3547),p.x,0.8,p.z+0.42*f);
    // chair on the worker's side
    box(0.5,0.07,0.5,matChair,p.x,0.45,p.z+0.95*f);
    box(0.5,0.55,0.07,matChair,p.x,0.75,p.z+1.2*f);
    box(0.07,0.45,0.07,matChair,p.x,0.22,p.z+0.95*f);
  });
  /* meeting room: back at its original front-left place AND way bigger (Alfred 19 Nov 7:47pm): against the left wall, one long conference table, 18 stools = all 11 office agents + all 7 guest AIs at the same time */
  OFFICE.meetingBigger=true; OFFICE.meetSeats=SPOTS.meet.length;
  box(18,0.12,6.3,M(0xd8dee9),-8.7,0.78,7.4);                 // big conference table
  [-11.1,-7.35,-3.6].forEach(lx=>{ box(0.12,0.78,0.12,matChair,lx,0.39,5.6); box(0.12,0.78,0.12,matChair,lx,0.39,8.5); });
  SPOTS.meet.forEach(s=>{ box(0.45,0.06,0.45,matChair,s.x,0.42,s.z); });   // 20 stools around the table
  box(11.1,2.3,0.08,matGlass,-17.8,1.15,1.55);                  // glass back, left of the door
  box(17.05,2.3,0.08,matGlass,-2.525,1.15,1.55);              // glass back, right of the door (door gap x -12.25..-11.05)
  box(0.08,2.3,6.05,matGlass,6,1.15,4.5875);                    // glass side, back piece
  box(0.08,2.3,5.525,matGlass,6,1.15,11.5875);                   // glass side, front piece (door gap z 7.6..8.8)
  const meetCv=document.createElement("canvas"); meetCv.width=300; meetCv.height=44;
  const mg=meetCv.getContext("2d"); mg.fillStyle="#3b6fe0"; mg.fillRect(0,0,300,44);
  mg.fillStyle="#fff"; mg.font="bold 22px sans-serif"; mg.textAlign="center"; mg.textBaseline="middle";
  mg.fillText("MEETING ROOM",150,23);
  const meetSign=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(meetCv)}));meetSign.scale.set(1.6,.34,1);
  meetSign.position.set(6.35,2.65,8.2); OFFICE.meetingAgainstWall=true; OFFICE.meetSignOutside=true; scene.add(meetSign); // OUTSIDE the room: on the far (outer) side of the back glass above the door, readable from the main view (Alfred 8:06pm)
  /* whiteboard on back wall */
  const wbCv=document.createElement("canvas"); wbCv.width=200; wbCv.height=110;
  const wg=wbCv.getContext("2d"); wg.fillStyle="#f7fafd"; wg.fillRect(0,0,200,110);
  wg.strokeStyle="#3b6fe0"; wg.lineWidth=3; wg.beginPath(); wg.moveTo(15,85); wg.lineTo(60,55); wg.lineTo(100,70); wg.lineTo(150,30); wg.stroke();
  wg.fillStyle="#e0a23b"; wg.font="bold 16px sans-serif"; wg.fillText("plan!",130,95);
  wg.fillStyle="#22a06b"; wg.fillRect(15,15,50,8); wg.fillStyle="#c0567d"; wg.fillRect(15,30,34,8);
  const wb=new THREE.Mesh(new THREE.PlaneGeometry(3,1.65),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(wbCv)}));
  wb.position.set(0,1.7,-16.23); scene.add(wb);
  box(3.1,1.75,0.05,M(0x8a94a8),0,1.7,-16.27);
  /* wall clock */
  const ck=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.06,24),M(0xffffff));
  ck.rotation.x=Math.PI/2; ck.position.set(6.5,2.3,-16.25); scene.add(ck);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.045,8,24),M(0x1d2733)); rim.position.set(6.5,2.3,-16.24); scene.add(rim);
  const h1=box(0.05,0.26,0.02,M(0x1d2733),6.5,2.36,-16.19); h1.rotation.z=0.6;
  const h2=box(0.04,0.34,0.02,M(0x1d2733),6.55,2.3,-16.19); h2.rotation.z=-1.2;
  /* supervisor's private office: smaller now, snug in the front-right corner against two walls (Alfred 19 Nov 7:53pm): partition wall + back wall with a door gap behind his desk */
  OFFICE.supRoomMoved=true; OFFICE.supRoomCorner=true; OFFICE.supSmaller=true;
  function alignedRoom(r){ // 20 Nov 10:26am: rooms fill the RIGHT wall; door on the LEFT wall, facing the meeting room
    const mid=(r.x0+r.x1)/2, midz=(r.z0+r.z1)/2, back=r.z0-.075,front=r.z1+.075,left=r.x0-.075,right=r.x1+.075;
    box(r.x1-r.x0+.15,2.4,.15,matWall,mid,1.2,back);
    box(r.x1-r.x0+.15,2.4,.15,matWall,mid,1.2,front);
    box(.15,2.4,r.z1-r.z0+.3,matWall,right,1.2,midz);
    [-1,1].forEach(seg=>box(.15,2.4,4.2067,matWall,left,1.2,midz+seg*3.1133));
    box(r.x1-r.x0,.03,r.z1-r.z0,matRug2,mid,.025,midz);
  }
  alignedRoom(SUP_ROOM);
  const supCv=document.createElement("canvas"); supCv.width=220; supCv.height=44;
  const sg=supCv.getContext("2d"); sg.fillStyle="#33415c"; sg.fillRect(0,0,220,44);
  sg.fillStyle="#fff"; sg.font="bold 22px sans-serif"; sg.textAlign="center"; sg.textBaseline="middle";
  sg.fillText("SUPERVISOR",110,23);
  const supSign=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(supCv)}));supSign.scale.set(2.7,.54,1);
  supSign.position.set(15.3,2.7,9.13); scene.add(supSign); // OUTSIDE the room, above the door
  /* guest AI room: stacked on the RIGHT side above the Supervisor's room, sharing one wall (Alfred's sketch) - the office right wall is its right side, door on the shared left wall */
  OFFICE.guestRoom=true; OFFICE.guestAgainstWall=true; OFFICE.sketchLayout=true;
  OFFICE.sameSizeRooms=Math.abs((SUP_ROOM.x1-SUP_ROOM.x0)*(SUP_ROOM.z1-SUP_ROOM.z0)-(GUEST_ROOM.x1-GUEST_ROOM.x0)*(GUEST_ROOM.z1-GUEST_ROOM.z0))<0.001&&(SUP_ROOM.x1-SUP_ROOM.x0)>7.2; // Alfred 8:07pm: a bit bigger + exactly equal
  alignedRoom(GUEST_ROOM);
  const grmCv=document.createElement("canvas"); grmCv.width=260; grmCv.height=44;
  const gg2=grmCv.getContext("2d"); gg2.fillStyle="#5c6bc0"; gg2.fillRect(0,0,260,44);
  gg2.fillStyle="#fff"; gg2.font="bold 22px sans-serif"; gg2.textAlign="center"; gg2.textBaseline="middle";
  gg2.fillText("GUEST AIs",130,23);
  const grmSign=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(grmCv)}));grmSign.scale.set(2.7,.54,1);
  grmSign.position.set(15.3,2.7,-1.0); OFFICE.guestSignOutside=true; scene.add(grmSign); // OUTSIDE the room, above the door, facing the office
  /* one big ROUND table they all share (Alfred: "change back to circle table") + a laptop per seat */
  OFFICE.guestRoundTable=true;
  const GUEST_TABLE={x:20.6,z:-1.0,rx:3.2,rz:1.6};OFFICE.guestTableBig=true;OFFICE.guestRoomExpanded=true;OFFICE.guestPlaces=26;OFFICE.guestTableOval=true;
  const gt=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.09,32),matDeskTop); gt.scale.set(GUEST_TABLE.rx,1,GUEST_TABLE.rz); gt.position.set(GUEST_TABLE.x,0.74,GUEST_TABLE.z); scene.add(gt);
  [-1.7,0,1.7].forEach(lo=>{ const gtl=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.72,12),matDesk); gtl.position.set(GUEST_TABLE.x+lo,0.37,GUEST_TABLE.z); scene.add(gtl); });
  const GUEST_SEATS={};
  { const ang={"guest:chatgpt":36,"guest:gemini":87.4,"guest:duck":138.9,"guest:office":190.3,"guest:deepai":241.7,"guest:brave":293.1,"guest:perplexity":61.7,"guest:qwen":113.1,"guest:notebook":164.6,"guest:meta":216,"guest:instinct":344.6};
    GUEST_AIS.forEach(g=>{ const rad=ang[g.id]*Math.PI/180, sx=GUEST_TABLE.x+3.75*Math.cos(rad), sz=GUEST_TABLE.z+2.15*Math.sin(rad);
      GUEST_SEATS[g.id]={x:sx,z:sz,yaw:Math.atan2(GUEST_TABLE.x-sx,GUEST_TABLE.z-sz),la:rad}; }); }
  GUEST_AIS.forEach(g=>{
    const s=GUEST_SEATS[g.id];
    const stool=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.09,16),matChair); stool.position.set(s.x,0.45,s.z); scene.add(stool);
    const sleg=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.45,10),matChair); sleg.position.set(s.x,0.225,s.z); scene.add(sleg);
    const yawToSeat=Math.atan2(Math.cos(s.la),Math.sin(s.la));                 // +z rotated so the laptop faces its seat
    const lx=GUEST_TABLE.x+2.4*Math.cos(s.la), lz=GUEST_TABLE.z+1.2*Math.sin(s.la);
    box(0.44,0.03,0.3,M(0x2a3547),lx,0.8,lz,yawToSeat);
    const lp=new THREE.Mesh(new THREE.PlaneGeometry(0.4,0.24),new THREE.MeshBasicMaterial({map:screenTexture(g.emoji,g.color)}));
    lp.position.set(lx+0.05*Math.cos(s.la),0.97,lz+0.05*Math.sin(s.la));
    lp.rotation.y=yawToSeat; lp.rotateX(-0.25);
    scene.add(lp);
  });
  /* room for new guests around the long oval table (Alfred 20 Nov 2:19-2:20pm): spare stools, Perplexity corner kept clear */
  { const spareStool=(sx,sz)=>{ const st=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.09,16),matChair); st.position.set(sx,0.45,sz); scene.add(st);
      const sl=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.45,10),matChair); sl.position.set(sx,0.225,sz); scene.add(sl); };
    [267.4,25].forEach(deg=>{ const rad=deg*Math.PI/180; spareStool(GUEST_TABLE.x+3.75*Math.cos(rad),GUEST_TABLE.z+2.15*Math.sin(rad)); });
    for(let k=0;k<16;k++){ const deg=11.25+k*22.5, rad=deg*Math.PI/180;
      const sx=GUEST_TABLE.x+4.6*Math.cos(rad), sz=GUEST_TABLE.z+3.0*Math.sin(rad);
      if(Math.hypot(sx-25.4,sz+2.4)<1.5||Math.hypot(sx-25.4,sz+1.6)<1.5) continue;
      spareStool(sx,sz); } }
  OFFICE.pantryRemoved=true; // 20 Nov 10:08am: pantry removed at Alfred's request
  OFFICE.sofasRemoved=true; // 20 Nov 10:21am: sofas and the low table removed at Alfred's request
  /* plants - neatly spaced, no scatter (Alfred 7:58pm) */
  OFFICE.plantsNeat=true;
  [[-11.5,-15.8],[-3.8,-15.8],[4.0,-15.8],[8.5,1.8],[-22.8,10.4],[7.5,-15.7]].forEach(([px,pz])=>{
    const pot=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.24,0.4,10),matPot); pot.position.set(px,0.2,pz); scene.add(pot);
    const fol=new THREE.Mesh(new THREE.IcosahedronGeometry(0.5,0),matPlant); fol.position.set(px,0.85,pz); scene.add(fol);
  });
  /* ---- decor upgrade (Alfred's "better and nicer") ---- */
  OFFICE.decorUpgraded=true;
  /* windows on the left wall */
  [-8.2,8.5].forEach(wz=>{
    box(0.06,1.5,2.2,M(0xbfd9f2),-23.31,1.9,wz);
    box(0.1,0.08,2.42,M(0xffffff),-23.29,2.68,wz); box(0.1,0.08,2.42,M(0xffffff),-23.29,1.12,wz);
    box(0.1,1.6,0.08,M(0xffffff),-23.29,1.9,wz-1.15); box(0.1,1.6,0.08,M(0xffffff),-23.29,1.9,wz+1.15);
  });
  /* framed art on the back wall */
  function wallArt(x,y,w,h,c1,c2){
    const cv=document.createElement("canvas"); cv.width=64; cv.height=48;
    const g=cv.getContext("2d"); g.fillStyle=c1; g.fillRect(0,0,64,48);
    g.fillStyle=c2; g.beginPath(); g.arc(20,24,10,0,7); g.fill(); g.fillRect(36,14,20,20);
    const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(cv)}));
    m.position.set(x,y,-16.21); scene.add(m);
    box(w+0.14,h+0.14,0.04,M(0x5a4a3a),x,y,-16.24);
  }
  wallArt(-6.5,1.95,0.95,0.68,"#e8d8b0","#b0703a");
  wallArt(3.4,1.95,0.85,0.64,"#cfe3d8","#3b6fe0");
  /* tiny desk plants on a few desks (corner away from the chair and the return) */
  ["research","planner","video","review"].forEach(id=>{
    const i=AGENTS.findIndex(a=>a.id===id), p=DESK_POS[i];
    const f=(p.face||p.turn)?-1:1, s=(p.side||-1)*(p.turn?-1:1);
    const px=p.x-0.85*s, pz=p.z-0.32*f;
    const dpot=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.06,0.1,10),matPot); dpot.position.set(px,0.84,pz); scene.add(dpot);
    const dfol=new THREE.Mesh(new THREE.IcosahedronGeometry(0.11,0),matPlant); dfol.position.set(px,0.99,pz); scene.add(dfol);
  });
  /* ---- characters: shared geometry, per-agent materials ---- */
  const legGeo=new THREE.BoxGeometry(0.16,0.42,0.18); legGeo.translate(0,-0.21,0);
  const armGeo=new THREE.BoxGeometry(0.11,0.38,0.13); armGeo.translate(0,-0.19,0);
  const torsoGeo=new THREE.BoxGeometry(0.44,0.52,0.26);
  const headGeo=new THREE.BoxGeometry(0.36,0.34,0.32);
  const hairGeo=new THREE.BoxGeometry(0.38,0.12,0.34);
  const ringGeo=new THREE.RingGeometry(0.3,0.42,20); ringGeo.rotateX(-Math.PI/2);
  const shadowGeo=new THREE.CircleGeometry(0.34,16); shadowGeo.rotateX(-Math.PI/2);
  const matShadow=new THREE.MeshBasicMaterial({color:0x1d2733,transparent:true,opacity:0.18});
  const legMat=new THREE.MeshLambertMaterial({color:0x3a4356});
  function nameSprite(a){
    const cv=document.createElement("canvas"); cv.width=256; cv.height=64;
    const g=cv.getContext("2d");
    g.fillStyle="rgba(255,255,255,0.92)"; g.strokeStyle="rgba(30,45,70,0.25)";
    g.beginPath(); g.moveTo(4,2); g.lineTo(252,2); g.quadraticCurveTo(254,2,254,4);
    g.lineTo(254,60); g.quadraticCurveTo(254,62,252,62); g.lineTo(4,62);
    g.quadraticCurveTo(2,62,2,60); g.lineTo(2,4); g.quadraticCurveTo(2,2,4,2);
    g.fill(); g.stroke();
    g.fillStyle=a.color; g.beginPath(); g.arc(24,32,12,0,7); g.fill();
    g.fillStyle="#1d2733"; g.font="bold 24px sans-serif"; g.textAlign="left"; g.textBaseline="middle";
    g.fillText(a.emoji+" "+a.name,44,33);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true}));
    sp.scale.set(1.9,0.475,1); return sp;
  }
  function makeChar(a,i){
    const g=new THREE.Group();
    const shirt=new THREE.MeshLambertMaterial({color:new THREE.Color(a.color)});
    const skin=new THREE.MeshLambertMaterial({color:new THREE.Color(a.skin)});
    const body=new THREE.Group();
    const torso=new THREE.Mesh(torsoGeo,shirt); torso.position.y=0.68; body.add(torso);
    const head=new THREE.Mesh(headGeo,skin); head.position.y=1.13; body.add(head);
    const hair=new THREE.Mesh(hairGeo,shirt); hair.position.y=1.34; body.add(hair);
    const legL=new THREE.Mesh(legGeo,legMat); legL.position.set(-0.12,0.42,0); body.add(legL);
    const legR=new THREE.Mesh(legGeo,legMat); legR.position.set(0.12,0.42,0); body.add(legR);
    const armL=new THREE.Mesh(armGeo,shirt); armL.position.set(-0.29,0.9,0); body.add(armL);
    const armR=new THREE.Mesh(armGeo,shirt); armR.position.set(0.29,0.9,0); body.add(armR);
    g.add(body);
    const ring=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color:0x9aa5b3})); ring.position.y=0.03; g.add(ring);
    const sh=new THREE.Mesh(shadowGeo,matShadow); sh.position.y=0.015; g.add(sh);
    const label=nameSprite(a); label.position.y=1.78; g.add(label);
    const p=DESK_POS[i], f=(p.face||p.turn)?-1:1;
    if(p.rot){ g.position.set(p.x+0.95,0,p.z); g.rotation.y=-Math.PI/2; } // supervisor: seated facing his door
    else { g.position.set(p.x,0,p.z+0.95*f); g.rotation.y=f===1?Math.PI:0; } // seated facing desk
    g.traverse(o=>{o.userData.agentId=a.id});
    scene.add(g);
    OFFICE.chars[a.id]={group:g,body,legL,legR,armL,armR,ring,label,phase:Math.random()*6};
    OFFICE.movers[a.id]={path:[],mode:"sit",seatY:0,idleT:3+Math.random()*10,meetUntil:0,sitYaw:p.rot?-Math.PI/2:(f===1?Math.PI:0)};
  }
  AGENTS.forEach(makeChar);
  function guestNameSprite(g){
    const cv=document.createElement("canvas"); cv.width=320; cv.height=64;
    const c2=cv.getContext("2d");
    c2.fillStyle="rgba(255,255,255,0.92)"; c2.strokeStyle="rgba(30,45,70,0.25)";
    c2.beginPath(); c2.moveTo(4,2); c2.lineTo(316,2); c2.quadraticCurveTo(318,2,318,4);
    c2.lineTo(318,60); c2.quadraticCurveTo(318,62,316,62); c2.lineTo(4,62);
    c2.quadraticCurveTo(2,62,2,60); c2.lineTo(2,4); c2.quadraticCurveTo(2,2,4,2);
    c2.fill(); c2.stroke();
    c2.fillStyle=g.color; c2.beginPath(); c2.arc(22,32,12,0,7); c2.fill();
    c2.fillStyle="#1d2733"; c2.font="bold 22px sans-serif"; c2.textAlign="left"; c2.textBaseline="middle";
    c2.fillText(g.emoji+" "+g.name,40,22);
    c2.fillStyle="#5a6a86"; c2.font="16px sans-serif";
    c2.fillText(g.seat+(g.id==="guest:office"?" · in-page AI":" · outside AI, status not live"),40,46);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true}));
    sp.scale.set(2.3,0.46,1); return sp;
  }
  function makeGuest(g){
    const grp=new THREE.Group();
    const shirt=new THREE.MeshLambertMaterial({color:new THREE.Color(g.color)});
    const skin=new THREE.MeshLambertMaterial({color:new THREE.Color(g.skin)});
    const body=new THREE.Group();
    const torso=new THREE.Mesh(torsoGeo,shirt); torso.position.y=0.68; body.add(torso);
    const head=new THREE.Mesh(headGeo,skin); head.position.y=1.13; body.add(head);
    const hair=new THREE.Mesh(hairGeo,shirt); hair.position.y=1.34; body.add(hair);
    const legL=new THREE.Mesh(legGeo,legMat); legL.position.set(-0.12,0.42,0); body.add(legL);
    const legR=new THREE.Mesh(legGeo,legMat); legR.position.set(0.12,0.42,0); body.add(legR);
    const armL=new THREE.Mesh(armGeo,shirt); armL.position.set(-0.29,0.9,0); body.add(armL);
    const armR=new THREE.Mesh(armGeo,shirt); armR.position.set(0.29,0.9,0); body.add(armR);
    grp.add(body);
    const ring=new THREE.Mesh(ringGeo,new THREE.MeshBasicMaterial({color:0x9aa5b3})); ring.position.y=0.03; grp.add(ring); // idle grey: statuses are not live
    const sh=new THREE.Mesh(shadowGeo,matShadow); sh.position.y=0.015; grp.add(sh);
    const label=guestNameSprite(g); label.position.y=1.78; grp.add(label);
    const s=GUEST_SEATS[g.id];
    grp.position.set(s.x,0,s.z); grp.rotation.y=s.yaw;
    grp.traverse(o=>{o.userData.agentId=g.id});
    scene.add(grp);
    OFFICE.chars[g.id]={group:grp,body,legL,legR,armL,armR,ring,label,phase:Math.random()*6,sitYaw:s.yaw,ti:Math.random()*6};
  }
  function discussNameSprite(g,line){
    const cv=document.createElement("canvas"); cv.width=560; cv.height=64;
    const c2=cv.getContext("2d");
    c2.fillStyle="rgba(255,255,255,0.94)"; c2.strokeStyle="rgba(30,45,70,0.25)";
    c2.beginPath(); c2.moveTo(4,2); c2.lineTo(556,2); c2.quadraticCurveTo(558,2,558,4);
    c2.lineTo(558,60); c2.quadraticCurveTo(558,62,556,62); c2.lineTo(4,62);
    c2.quadraticCurveTo(2,62,2,60); c2.lineTo(2,4); c2.quadraticCurveTo(2,2,4,2);
    c2.fill(); c2.stroke();
    c2.fillStyle=g.color; c2.beginPath(); c2.arc(22,32,12,0,7); c2.fill();
    c2.fillStyle="#1d2733"; c2.font="bold 22px sans-serif"; c2.textAlign="left"; c2.textBaseline="middle";
    c2.fillText(g.emoji+" "+g.name,40,22);
    c2.fillStyle="#166b45"; c2.font="16px sans-serif";
    c2.fillText(line,40,46);
    const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(cv),transparent:true}));
    sp.scale.set(3.2,0.37,1); return sp;
  }
  GUEST_AIS.forEach(makeGuest);
  const STATUS_COLORS={working:0x22a06b,thinking:0xe0a23b,idle:0x9aa5b3,done:0x3b6fe0};
  OFFICE.setStatus=function(id,status){
    const c=OFFICE.chars[id]; if(!c)return;
    c.ring.material.color.setHex(STATUS_COLORS[status]||0x9aa5b3);
    const m=OFFICE.movers[id]; m.decide=0; // re-plan on next frame
  };
  /* ---- movement: waypoint paths via the central aisle ---- */
  function pathTo(from,to){
    const pts=[];
    if(Math.abs(from.z-to.z)<0.3 && Math.abs(from.x-to.x)<0.3){pts.push({x:to.x,z:to.z});return pts}
    pts.push({x:from.x,z:AISLE_Z});
    pts.push({x:to.x,z:AISLE_Z});
    pts.push({x:to.x,z:to.z});
    return pts.filter((p,i)=>i===0||Math.hypot(p.x-pts[i-1].x,p.z-pts[i-1].z)>0.05);
  }
  const SUP_SEAT={x:DESK_POS[8].x+0.95,z:DESK_POS[8].z}; // chair on the east side - he faces the room door (Alfred 8:10pm)
  const GUEST_SPOT={x:16.0,z:-1.0}; OFFICE.guestWalk=true; // 20 Nov ~2:24pm Alfred: agents may also walk into the guest AI room to talk or hold small meetings there
  const SUP_ROUTE={doorOut:{x:8.5,z:8.2},doorIn:{x:9.5,z:8.2},corrIn:{x:9.5,z:9.75},corrSeat:{x:13.95,z:9.75}};
  const isSupSeat=(x,z)=>Math.abs(x-SUP_SEAT.x)<0.05&&Math.abs(z-SUP_SEAT.z)<0.05;
  function groupSeat(id){ // a group seat, reached down the group's corridor (kept clear: L returns face outward)
    const i=AGENTS.findIndex(a=>a.id===id), p=DESK_POS[i];
    if(!p||p.corr===undefined) return null;
    const f=(p.face||p.turn)?-1:1;
    return {x:p.x,z:p.z+0.95*f,corr:p.corr};
  }
  OFFICE.walkTo=function(id,tx,tz,then){
    const g=OFFICE.chars[id].group, m=OFFICE.movers[id];
    const from={x:g.position.x,z:g.position.z};
    const gs=groupSeat(id);
    const inMeet=(x,z)=>z>1.6&&x>-23&&x<6; // inside the meeting room
    const meetTail=inMeet(tx,tz)?[{x:-11.65,z:AISLE_Z},{x:-11.65,z:2.75},{x:tx,z:2.75},{x:tx,z:tz}]:[{x:tx,z:AISLE_Z},{x:tx,z:tz}];
    if(id==="supervisor"&&isSupSeat(tx,tz)){ // to the chair: in the door, around the desk's left side
      m.path=[{x:from.x,z:AISLE_Z},{x:14.7,z:AISLE_Z},{x:14.7,z:9.13},{x:16.3,z:9.13},{x:16.3,z:6.63},{x:23.4,z:6.63},{x:23.4,z:9.13},SUP_SEAT];
    } else if(id==="supervisor"&&isSupSeat(from.x,from.z)){ // leaving the chair: same route backwards
      m.path=[{x:23.4,z:9.13},{x:23.4,z:6.63},{x:16.3,z:6.63},{x:16.3,z:9.13},{x:14.7,z:9.13},{x:14.7,z:AISLE_Z},...meetTail];
    } else if(gs&&Math.abs(tx-gs.x)<0.05&&Math.abs(tz-gs.z)<0.05){ // to a group seat: down the corridor, then across to the chair
      m.path=[{x:from.x,z:AISLE_Z},{x:gs.corr,z:AISLE_Z},{x:gs.corr,z:gs.z},{x:gs.x,z:gs.z}];
    } else if(gs&&Math.abs(from.x-gs.x)<0.05&&Math.abs(from.z-gs.z)<0.05){ // leaving a group seat: same route backwards
      m.path=[{x:gs.corr,z:gs.z},{x:gs.corr,z:AISLE_Z},...meetTail];
    } else if(Math.hypot(from.x-GUEST_SPOT.x,from.z-GUEST_SPOT.z)<0.8){ // leaving the guest room: out the door, back to the aisle
      if(gs&&Math.abs(tx-gs.x)<0.05&&Math.abs(tz-gs.z)<0.05){ m.path=[{x:14.5,z:-1.0},{x:14.5,z:AISLE_Z},{x:gs.corr,z:AISLE_Z},{x:gs.corr,z:gs.z},{x:gs.x,z:gs.z}]; }
      else { m.path=[{x:14.5,z:-1.0},{x:14.5,z:AISLE_Z},...meetTail]; }
    } else if(Math.abs(tx-GUEST_SPOT.x)<0.6&&Math.abs(tz-GUEST_SPOT.z)<0.6){ // into the guest room: aisle, down to the door, in
      m.path=[{x:from.x,z:AISLE_Z},{x:14.5,z:AISLE_Z},{x:14.5,z:-1.0},{x:tx,z:tz}];
    } else if(inMeet(from.x,from.z)){ // leaving the meeting room: out the back-glass door, around the table if seated behind it
      const behind=from.z>4.0&&from.x>-17.7&&from.x<0.3;
      if(inMeet(tx,tz)){ m.path=behind?[{x:from.x,z:13.3},{x:-18.6,z:13.3},{x:-18.6,z:2.75},{x:tx,z:2.75},{x:tx,z:tz}]:[{x:from.x,z:2.75},{x:tx,z:2.75},{x:tx,z:tz}]; }
      else { m.path=behind?[{x:from.x,z:13.3},{x:-18.6,z:13.3},{x:-18.6,z:2.75},{x:-11.65,z:2.75},{x:-11.65,z:AISLE_Z},{x:tx,z:AISLE_Z},{x:tx,z:tz}]:[{x:from.x,z:2.75},{x:-11.65,z:2.75},{x:-11.65,z:AISLE_Z},{x:tx,z:AISLE_Z},{x:tx,z:tz}]; }
    } else if(inMeet(tx,tz)){ // into the meeting room through the back-glass door, around the table for the far rows
      const far=tz>4.0&&tx>-17.7&&tx<0.3;
      m.path=far?[{x:from.x,z:AISLE_Z},{x:-11.65,z:AISLE_Z},{x:-11.65,z:2.75},{x:-18.6,z:2.75},{x:-18.6,z:13.3},{x:tx,z:13.3},{x:tx,z:tz}]:[{x:from.x,z:AISLE_Z},{x:-11.65,z:AISLE_Z},{x:-11.65,z:2.75},{x:tx,z:2.75},{x:tx,z:tz}];
    } else {
      m.path=pathTo(from,{x:tx,z:tz});
    }
    m.arrive=then||null; m.mode="walk";
  };
  function nearestSpot(id){ // where this agent's chair is
    const i=AGENTS.findIndex(a=>a.id===id), p=DESK_POS[i];
    if(p.rot) return {x:p.x+0.95,z:p.z,yaw:-Math.PI/2};
    return {x:p.x,z:p.z+0.95*((p.face||p.turn)?-1:1)};
  }
  /* Decoration only: movement is drawn from the REAL static status.
     working = at the desk typing (occasional short stroll), idle = wandering. */
  function decide(id,now){
    if(OFFICE.gatherUntil&&now<OFFICE.gatherUntil) return; // gathered in the meeting room (decoration)
    const m=OFFICE.movers[id], s=sim[id]?sim[id].status:"idle";
    if(now<m.meetUntil){ // in a meeting: stay around the table
      m.mode="stand"; return;
    }
    if(s==="working"){
      const sp=nearestSpot(id);
      if(Math.random()<0.18){ // short decoration stroll, then back to work
        OFFICE.walkTo(id,SPOTS.coffee.x+(Math.random()-0.5)*0.6,SPOTS.coffee.z+(Math.random()-0.5)*0.8,()=>{m.mode="stand";m.until=now+2+Math.random()*3;});
      } else {
        OFFICE.walkTo(id,sp.x,sp.z,()=>{m.mode="sit"; if(sp.yaw!==undefined)m.sitYaw=sp.yaw;});
      }
      return;
    }
    // idle: wander between zones
    const r=Math.random();
    if(r<0.24){ OFFICE.walkTo(id,SPOTS.coffee.x+(Math.random()-0.5)*0.6,SPOTS.coffee.z+(Math.random()-0.5)*0.8,()=>{m.mode="stand";m.until=now+4+Math.random()*5;}); }
    else if(r<0.42){ const sp=SPOTS.meet[Math.floor(Math.random()*SPOTS.meet.length)]; OFFICE.walkTo(id,sp.x,sp.z,()=>{m.mode="stand";m.until=now+4+Math.random()*6;}); }
    else if(r<0.54){ OFFICE.walkTo(id,SPOTS.board.x+(Math.random()-0.5)*1.4,SPOTS.board.z,()=>{m.mode="stand";m.until=now+3+Math.random()*4;}); }
    else if(r<0.64){ OFFICE.walkTo(id,GUEST_SPOT.x+(Math.random()-0.5)*0.5,GUEST_SPOT.z+(Math.random()-0.5)*0.5,()=>{m.mode="stand";m.until=now+5+Math.random()*4;}); } // chat with the guest AIs
    else if(r<0.68){ OFFICE.walkTo(id,GUEST_SPOT.x+(Math.random()-0.5)*0.5,GUEST_SPOT.z+(Math.random()-0.5)*0.5,()=>{m.mode="stand";m.until=now+10+Math.random()*4;}); } // small meeting in the guest room
    else if(r<0.80){ const sp=nearestSpot(id); OFFICE.walkTo(id,sp.x,sp.z,()=>{m.mode="sit"; if(sp.yaw!==undefined)m.sitYaw=sp.yaw;}); }
    else { OFFICE.walkTo(id,(Math.random()-0.5)*16,AISLE_Z+(Math.random()-0.5)*0.7,()=>{m.mode="stand";m.until=now+2+Math.random()*3;}); }
  }
  /* occasional group meeting (decoration, idle workers only) */
  let nextMeet=25+Math.random()*20;
  /* office cat */
  const cat=new THREE.Group();
  const catMat=new THREE.MeshLambertMaterial({color:0x2c3242});
  const cb=new THREE.Mesh(new THREE.BoxGeometry(0.42,0.2,0.2),catMat); cb.position.y=0.22; cat.add(cb);
  const ch=new THREE.Mesh(new THREE.BoxGeometry(0.18,0.16,0.16),catMat); ch.position.set(0.26,0.32,0); cat.add(ch);
  const ct=new THREE.Mesh(new THREE.BoxGeometry(0.2,0.06,0.06),catMat); ct.position.set(-0.28,0.3,0); cat.add(ct);
  cat.position.set(11,0,6.0); scene.add(cat);
  let catDir=1;
  /* ---- animation loop ---- */
  const clockT=new THREE.Clock();
  let T=0;
  function lerpYaw(cur,target,dt){
    let d=target-cur;
    while(d>Math.PI)d-=2*Math.PI; while(d<-Math.PI)d+=2*Math.PI;
    return cur+d*Math.min(1,dt*8);
  }
  function animate(){
    requestAnimationFrame(animate);
    const dt=Math.min(clockT.getDelta(),0.1); T+=dt; OFFICE.nowT=T;
    // meetings: gather a few idle agents around the table now and then
    nextMeet-=dt;
    if(nextMeet<=0){
      nextMeet=45+Math.random()*35;
      const free=(OFFICE.gatherUntil&&T<OFFICE.gatherUntil)?[]:AGENTS.filter(a=>sim[a.id].status==="idle"&&OFFICE.movers[a.id].meetUntil<T);
      free.slice(0,3).forEach((a,i)=>{
        const sp=SPOTS.meet[i%SPOTS.meet.length], m=OFFICE.movers[a.id];
        m.meetUntil=T+9+Math.random()*5;
        OFFICE.walkTo(a.id,sp.x,sp.z,()=>{m.mode="stand";});
      });
    }
    AGENTS.forEach(a=>{
      const c=OFFICE.chars[a.id], m=OFFICE.movers[a.id], g=c.group;
      if(m.mode==="walk"){
        const tgt=m.path[0];
        if(!tgt){ if(m.arrive){const f=m.arrive;m.arrive=null;f();} return; }
        const dx=tgt.x-g.position.x, dz=tgt.z-g.position.z, dist=Math.hypot(dx,dz);
        const speed=1.5;
        if(dist<0.08){ m.path.shift(); if(!m.path.length&&m.arrive){const f=m.arrive;m.arrive=null;f();} }
        else{
          g.position.x+=dx/dist*speed*dt; g.position.z+=dz/dist*speed*dt;
          g.rotation.y=lerpYaw(g.rotation.y,Math.atan2(dx,dz),dt);
        }
        c.phase+=dt*7;
        c.legL.rotation.x=Math.sin(c.phase)*0.55;
        c.legR.rotation.x=Math.sin(c.phase+Math.PI)*0.55;
        c.armL.rotation.x=Math.sin(c.phase+Math.PI)*0.4;
        c.armR.rotation.x=Math.sin(c.phase)*0.4;
        c.body.position.y=Math.abs(Math.sin(c.phase))*0.05;
        c.body.rotation.x=0;
      } else if(m.mode==="sit"){
        g.rotation.y=lerpYaw(g.rotation.y,m.sitYaw===undefined?Math.PI:m.sitYaw,dt);
        c.body.position.y=-0.22;
        c.legL.rotation.x=-1.35; c.legR.rotation.x=-1.35;
        const typing=(sim[a.id]&&sim[a.id].status==="working");
        if(typing){
          c.armL.rotation.x=-0.9+Math.sin(T*11+a.ti)*0.18;
          c.armR.rotation.x=-0.9+Math.sin(T*11+a.ti+Math.PI)*0.18;
        } else { c.armL.rotation.x=-0.5; c.armR.rotation.x=-0.5; }
      } else if(m.mode==="celebrate"){
        c.body.position.y=Math.abs(Math.sin(T*6))*0.12;
        c.armL.rotation.x=2.6; c.armR.rotation.x=2.6;
        c.legL.rotation.x=0; c.legR.rotation.x=0;
        if(T>(m.until||0)) m.mode="stand";
      } else { // stand
        c.body.position.y=0;
        c.legL.rotation.x=0; c.legR.rotation.x=0;
        c.armL.rotation.x=Math.sin(T*1.4+a.ti)*0.08;
        c.armR.rotation.x=Math.sin(T*1.4+a.ti+1)*0.08;
        if(m.until&&T>m.until){m.until=0;m.idleT=0;}
      }
      if(m.mode!=="walk"){
        if(!(OFFICE.gatherUntil&&T<OFFICE.gatherUntil)){ m.idleT-=dt; if(m.idleT<=0){ m.idleT=6+Math.random()*14; decide(a.id,T); } } // stay seated while the labelled discussion gathering runs
      }
    });
    if(OFFICE.gatherUntil&&T>=OFFICE.gatherUntil){ // 10 minutes are up: everyone goes back to work (Alfred 8:07pm)
      OFFICE.gatherUntil=0; OFFICE.gatherSeats=null;
      AGENTS.forEach(a=>{ const mm=OFFICE.movers[a.id]; if(mm) mm.idleT=Math.min(mm.idleT||0,0.4+Math.random()*0.8); });
      if(OFFICE.gatherNote){ OFFICE.gatherNote.remove(); OFFICE.gatherNote=null; }
      const pillEnd=document.getElementById("endedLabel"); if(pillEnd) pillEnd.textContent="Back at their own desks, working · walking is decoration, statuses are real";
      const pcB=OFFICE.chars["guest:perplexity"]; if(pcB&&OFFICE.perplexHome){ pcB.group.position.set(OFFICE.perplexHome.x,0,OFFICE.perplexHome.z); pcB.group.rotation.y=0; OFFICE.perplexHome=null; }
      if(OFFICE.discussTimer){ clearInterval(OFFICE.discussTimer); OFFICE.discussTimer=null; }
      if(OFFICE.discussBubble){ OFFICE.discussBubble.remove(); OFFICE.discussBubble=null; }
      if(OFFICE.discussLive){ OFFICE.discussParticipants.forEach(id=>{ const g=GUEST_AIS.find(x=>x.id===id), ch=OFFICE.chars[id]; if(g&&ch){ const nl=guestNameSprite(g); ch.group.remove(ch.label); nl.position.y=1.78; ch.group.add(nl); ch.label=nl; } }); OFFICE.discussLive=null; }
    }
    (OFFICE.toolBoards||[]).forEach(b=>{
      const tgt=(OFFICE.gatherUntil&&T<OFFICE.gatherUntil)?b.seat:b.home;
      const bdx=tgt.x-b.mesh.position.x, bdz=tgt.z-b.mesh.position.z, bd=Math.hypot(bdx,bdz);
      if(bd>0.06){ b.mesh.position.x+=bdx/bd*1.5*dt; b.mesh.position.z+=bdz/bd*1.5*dt; }
      if(b.sp) b.sp.position.set(b.mesh.position.x,1.65,b.mesh.position.z);
    });
    GUEST_AIS.forEach(g=>{ // guests stay seated; honest statuses: outside three always idle, Office AI types only while really generating
      const c=OFFICE.chars[g.id]; if(!c)return;
      const gt=OFFICE.gatherSeats&&OFFICE.gatherSeats[g.id];
      if(gt){
        const gdx=gt.x-c.group.position.x, gdz=gt.z-c.group.position.z, gdist=Math.hypot(gdx,gdz);
        if(gdist>0.06){ c.group.position.x+=gdx/gdist*1.5*dt; c.group.position.z+=gdz/gdist*1.5*dt; }
        c.group.rotation.y=lerpYaw(c.group.rotation.y,Math.atan2(-8.7-gt.x,7.4-gt.z),dt);
      } else { // back to their own seats once the gathering ends
        const hs=GUEST_SEATS[g.id], hx=hs.x-c.group.position.x, hz=hs.z-c.group.position.z, hd=Math.hypot(hx,hz);
        if(hd>0.06){ c.group.position.x+=hx/hd*1.5*dt; c.group.position.z+=hz/hd*1.5*dt; }
        c.group.rotation.y=lerpYaw(c.group.rotation.y,c.sitYaw,dt);
      }
      c.body.position.y=-0.22;
      c.legL.rotation.x=-1.35; c.legR.rotation.x=-1.35;
      const typing=(g.id==="guest:office"&&OFFICE.officeAiBusy===true);
      const discussing=!!(OFFICE.discussLive&&OFFICE.discussLive[g.id]);
      if(typing||discussing){
        c.armL.rotation.x=-0.9+Math.sin(T*11+c.ti)*0.18;
        c.armR.rotation.x=-0.9+Math.sin(T*11+c.ti+Math.PI)*0.18;
      } else { c.armL.rotation.x=-0.5; c.armR.rotation.x=-0.5; }
      c.ring.material.color.setHex(typing?0x22a06b:(discussing?0xe0a23b:0x9aa5b3)); // amber: shown discussing a real past discussion (labelled, timed) - not a live status
    });
    // cat pacing the front walkway
    cat.position.x+=catDir*dt*0.8;
    if(cat.position.x>14.5){catDir=-1;cat.rotation.y=Math.PI;}
    if(cat.position.x<7.5){catDir=1;cat.rotation.y=0;}
    cat.position.y=Math.abs(Math.sin(T*6))*0.03;
    ct.rotation.z=Math.sin(T*5)*0.3;
    renderer.render(scene,cam);
  }
  animate();
  OFFICE.ready=true;
  /* Alfred 19 Nov 7:58pm: after this republish everyone walks to the meeting room and sits at the big table - decoration only, honestly labelled */
  OFFICE.gatherPlanned=false; OFFICE.allHands=false; /* Alfred 20 Nov 4:14pm: "everyone can go back to work ya" - the all-hands is over; no gather starts on load, everyone is at their own place working */
  /* ---- camera controls: drag rotate, pinch zoom, wheel zoom ---- */
  const el=renderer.domElement;
  const ptrs=new Map(); let pinchD=0;
  function down(e){ el.setPointerCapture(e.pointerId); ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY}); if(ptrs.size===2){const p=[...ptrs.values()];pinchD=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);} }
  function move(e){
    if(!ptrs.has(e.pointerId))return;
    const prev=ptrs.get(e.pointerId); ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});
    if(ptrs.size===1){
      orbit.theta-=(e.clientX-prev.x)*0.005;
      orbit.phi=Math.min(1.25,Math.max(0.35,orbit.phi-(e.clientY-prev.y)*0.005));
      applyCam();
    } else if(ptrs.size===2){
      const p=[...ptrs.values()]; const d=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y);
      orbit.r=Math.min(34,Math.max(8,orbit.r*(pinchD/d))); pinchD=d; applyCam();
    }
  }
  function up(e){ ptrs.delete(e.pointerId); }
  el.addEventListener("pointerdown",down);
  el.addEventListener("pointermove",move);
  el.addEventListener("pointerup",up); el.addEventListener("pointercancel",up);
  el.addEventListener("wheel",e=>{e.preventDefault();orbit.r=Math.min(34,Math.max(8,orbit.r+e.deltaY*0.02));applyCam();},{passive:false});
  /* ---- tap a worker: raycast + bubble ---- */
  const ray=new THREE.Raycaster(); const bubble=document.getElementById("bubble3d");
  let tapStart=null, bubbleTimer=null;
  el.addEventListener("pointerdown",e=>{tapStart={x:e.clientX,y:e.clientY}});
  el.addEventListener("pointerup",e=>{
    if(!tapStart)return;
    const moved=Math.hypot(e.clientX-tapStart.x,e.clientY-tapStart.y); tapStart=null;
    if(moved>8)return; // it was a drag
    const r=el.getBoundingClientRect();
    const nx=((e.clientX-r.left)/r.width)*2-1, ny=-((e.clientY-r.top)/r.height)*2+1;
    ray.setFromCamera({x:nx,y:ny},cam);
    const hits=ray.intersectObjects(scene.children,true);
    for(const h of hits){
      const id=h.object.userData.agentId;
      if(id&&OFFICE.chars[id]){
        const ga=GUEST_AIS.find(x=>x.id===id);
        if(ga){
          bubble.innerHTML='<b>'+ga.emoji+' '+ga.name+'</b> · '+esc(ga.seat)+' <span class="statusdot idle"></span><br>'+esc(ga.note);
          const bx2=Math.min(Math.max(e.clientX-r.left-85,4),r.width-176);
          const by2=Math.max(e.clientY-r.top-10,4);
          bubble.style.left=bx2+"px"; bubble.style.top=by2+"px"; bubble.style.display="block";
          clearTimeout(bubbleTimer); bubbleTimer=setTimeout(()=>bubble.style.display="none",4200);
          break;
        }
        const a=AGENTS.find(x=>x.id===id), s=agentState(id);
        bubble.innerHTML='<b>'+a.emoji+' '+a.name+'</b> <span class="statusdot '+s.status+'"></span><br>'+esc(a.role)+
          '<br><span class="cur">'+(s.task?("Real job now: "+esc(s.task)):"No live task running right now")+
          '<br>Standing job: '+esc(a.job)+'<br>Last job: '+esc(a.last)+' ('+esc(a.lastTime)+')</span>';
        const bx=Math.min(Math.max(e.clientX-r.left-85,4),r.width-176);
        const by=Math.max(e.clientY-r.top-10,4);
        bubble.style.left=bx+"px"; bubble.style.top=by+"px"; bubble.style.display="block";
        clearTimeout(bubbleTimer); bubbleTimer=setTimeout(()=>bubble.style.display="none",4200);
        break;
      }
    }
  });
  /* ---- day/night for the 3D scene ---- */
  OFFICE.applyNight=function(n){
    OFFICE.night=n;
    scene.background.setHex(n?0x10151f:0xdfe6f2);
    hemi.intensity=n?0.3:0.78; dir.intensity=n?0.18:0.5; dir2.intensity=n?0.07:0.25;
    matFloor.color.setHex(n?0x1c2536:0xcfd8e8);
    matWall.color.setHex(n?0x161d2b:0xe6ebf5);
    matRug.color.setHex(n?0x232f47:0xbcc8de);
    matRug2.color.setHex(n?0x2a2540:0xc9b8de);
  };
  /* ---- resize ---- */
  window.addEventListener("resize",()=>{
    const w=stage.clientWidth,h=stage.clientHeight;
    renderer.setSize(w,h); cam.aspect=w/h; fitView();
  });
}
try{ initOffice(); AGENTS.forEach(a=>{ if(window.OFFICE&&OFFICE.setStatus) OFFICE.setStatus(a.id, sim[a.id].status); }); }catch(e){ const st=document.getElementById("stage3d"); const msg=document.createElement("div"); msg.className="small"; msg.style.padding="12px"; msg.textContent="3D failed to start on this device ("+e.message+"). The board, chat and Activity Status below still work."; st.appendChild(msg); }

/* "Send Instinct a real task" section removed at Alfred's request (19 Nov, ~7:30pm) */

/* ---------------- Office group chat ---------------- */
const chatlog=document.getElementById("chatlog");
const GUEST={chatgpt:{name:"ChatGPT",url:"https://chatgpt.com/",btn:"chatOpenChatgpt"},gemini:{name:"Gemini",url:"https://gemini.google.com/app",btn:"chatOpenGemini"},duck:{name:"Duck.ai",url:"https://duck.ai/",btn:"chatOpenDuck"},deepai:{name:"DeepAI",url:"https://deepai.org/chat",btn:"chatOpenDeepai"},brave:{name:"Ask Brave",url:"https://search.brave.com/ask",btn:"chatOpenBrave"},perplexity:{name:"Perplexity",url:"https://www.perplexity.ai/",btn:"chatOpenPerplexity"},qwen:{name:"Qwen",url:"https://chat.qwen.ai/",btn:"chatOpenQwen"},notebook:{name:"NotebookLM",url:"https://notebooklm.google.com/",btn:"chatOpenNotebook"},meta:{name:"Meta AI",url:"https://www.meta.ai/",btn:"chatOpenMeta"}};
function chatBubble(text,me,who){
  const li=document.createElement("li"); li.className=me?"me":"bot";
  if(who)who=who.replace(/ · (real|failed).*$/i,'').replace(/ · (opening position|the critic|fights back|the judge)$/,'');li.innerHTML=(who?'<span class="who">'+esc(who)+'</span>':'')+esc(text);
  chatlog.appendChild(li); chatlog.scrollTop=chatlog.scrollHeight; return li;
}
function sysNote(text){
  const li=document.createElement("li"); li.className="sys"; return li;
}
async function copyText(t){
  try{await navigator.clipboard.writeText(t);return true}
  catch(e){const ta=document.createElement("textarea");ta.value=t;document.body.appendChild(ta);ta.select();let ok=false;try{ok=document.execCommand("copy")}catch(_){}ta.remove();return ok}
}
function buildWaGroup(text){ return "https://wa.me/16508702892?text="+encodeURIComponent("[AI Office group] "+text); }
function takeMessage(){
  const inp=document.getElementById("chatText"); const text=inp.value.trim();
  if(!text){toast("Type a message first.");return null}
  inp.value=""; chatBubble(text,true,"You"); return text;
}
/* Yesterday's chat card, copied from the old page: one dropdown (office agents first, then the four AI
   choices), one input, Send, one bubble. Office AI answers through the real Worker and the bubble names the
   model that really answered; the guest choices copy the message and open the real site. */
const BOX_SEAT="meta";
const seatHist={};
function seatTurns(g){ if(!seatHist[g])seatHist[g]=[]; return seatHist[g]; }
function pushTurn(g,role,text){ const a=seatTurns(g); a.push({role:role,text:String(text).slice(0,600)}); while(a.length>6)a.shift(); }
function buildChatTo(){
  const sel=document.getElementById("chatWho");
  if(!sel||sel.getAttribute("data-built"))return;
  const first=sel.options[0]||null;
  AGENTS.forEach(function(a){
    const o=document.createElement("option");
    o.value="agent:"+a.id; o.textContent=a.emoji+" "+a.name;
    sel.insertBefore(o, first);
  });
  sel.value="office";
  sel.setAttribute("data-built","1");
}
async function sendToBox(){
  const sel=document.getElementById("chatWho");
  const who=(sel&&sel.value)||"office";
  const text=takeMessage(); if(!text)return;
  if(who.indexOf("agent:")===0){
    const a=AGENTS.filter(function(x){return x.id===who.slice(6)})[0];
    if(!a)return;
    chatBubble('Got it! I noted "'+text+'" for '+a.name+' in the activity list. This is a demo auto-reply, not an AI answer - the real work is whatever the board shows.',false,a.name+" \u00b7 demo auto-reply, not an AI answer");
    addUserEntry("You told "+a.name+' in chat: "'+text+'" (demo auto-reply, not an AI answer)');
    return;
  }
  if(who!=="office"){
    const g=GUEST[who];
    if(!g){chatBubble("That guest has no page to open.",false,"");return}
    const copied=await copyText(text);
    try{window.open(g.url,"_blank","noopener")}catch(e){}
    chatBubble("Opened "+g.name+"'s real free guest chat in a new tab. "+(copied?"Your message is copied, paste it there.":"Copy your message from above and paste it there."),false,g.name+" \u00b7 link-out: the real "+g.name+" answers on its own site, not here");
    return;
  }
  const thinking=chatBubble("thinking...",false,"Office AI");
  thinking.classList.add("thinking");
  pushTurn(BOX_SEAT,"user",text);
  try{
    const ans=await askWorker(BOX_SEAT,text,null,seatTurns(BOX_SEAT).slice(0,-1));
    if(ans.guest&&ans.guest!==BOX_SEAT) throw new Error("a different model answered, so it was dropped");
    thinking.remove();
    pushTurn(BOX_SEAT,"assistant",ans.text);
    chatBubble(ans.text,false,"Office AI \u00b7 answered by "+ans.name);
    addUserEntry("Office AI really answered one of your chat messages");
  }catch(e){
    thinking.remove();
    const why=(e&&e.name==="AbortError")?"took too long and was stopped":((e&&e.message)||"did not answer");
    chatBubble("Office AI did not answer this time ("+why+"). No fake reply from me. Try the ChatGPT / Gemini / Duck.ai options, they open the real thing.",false,"Office AI");
  }
}
document.getElementById("chatDebateQuick").addEventListener("click",sendToBox);
document.getElementById("chatText").addEventListener("keydown",function(e){ if(e.key==="Enter") sendToBox(); });
buildChatTo();
/* ---- Debate: Instinct hosts, real replies only ---- */
/* One free Cloudflare Worker holds the Workers AI binding; the page never sees a key.
   Every reply is labelled with the model that actually produced it and how long it took. */
let lastAiCall=0;
const chatHistory=[];
function rememberTurn(role,content){
  chatHistory.push({role:role,text:String(content).slice(0,600)});
  while(chatHistory.length>6) chatHistory.shift();
}
const AI_WORKER="https://office-ai.aialfredass.workers.dev/chat";
async function askWorker(guest,message,onWait,hist){
  const t0=Date.now();
  const history=Array.isArray(hist)?hist:chatHistory.slice();
  const ctrl=new AbortController(); const kill=setTimeout(()=>ctrl.abort(),60000);
  try{
    const r=await fetch(AI_WORKER,{method:"POST",headers:{"Content-Type":"application/json"},
      body:JSON.stringify({guest:guest||"chatgpt",message:String(message).slice(0,900),history:history}),signal:ctrl.signal});
    clearTimeout(kill);
    const j=await r.json().catch(()=>null);
    if(!r.ok||!j||j.error) throw new Error((j&&j.error)||("http "+r.status));
    if(!j.text||j.text==="(no reply)") throw new Error("no reply");
    lastAiCall=Date.now();
    return {text:String(j.text).slice(0,900), model:j.model||guest, name:j.name||j.model||guest, ms:(typeof j.ms==="number"?j.ms:Date.now()-t0), guest:j.guest||guest};
  }catch(e){ clearTimeout(kill); throw e; }
}
async function askFreeAi(prompt,onWait,guest){
  if(window.OFFICE)OFFICE.officeAiBusy=true;
  try{ return await askWorker(guest||"chatgpt",prompt,onWait); }
  finally{ if(window.OFFICE)OFFICE.officeAiBusy=false; }
}
function aiLabel(r){ return "answered by "+r.model+" \u00b7 "+(r.ms/1000).toFixed(1)+"s"; }
/* Workers really consult Office AI (Alfred 7:42pm): only real, live replies; honest 45s pacing; no fake activity */
let consulting=false;
async function consultOfficeAi(id){
  if(consulting){toast("One real consultation at a time - wait for the current reply.");return}
  const a=AGENTS.find(x=>x.id===id); if(!a)return;
  consulting=true;
  if(window.OFFICE&&OFFICE.setStatus)OFFICE.setStatus(id,"thinking"); // really waiting on a live reply now
  const thinking=chatBubble("...",false,"🤝 "+a.name+" · really asking Office AI (live, free service)");
  thinking.classList.add("thinking");
  try{
    const ans=await askFreeAi("You are advising the "+a.name+" in a student's AI office. Their role: "+a.role+" Their last real job: "+a.last+". Give ONE concrete suggestion to do their next job better, in 1-2 short sentences, simple English.",
      ms=>{});
    thinking.remove();
    chatBubble(ans,false,"🤝 Office AI · real live advice for "+a.name+" · "+aiLabel(ans));
    addUserEntry("You had the "+a.name+" really consult Office AI - its live reply is in the debate hall");
  }catch(e){
    thinking.remove();
    chatBubble("no reply this time - the free service didn't answer (rate limit or no internet). No fake advice from me.",false,"🤝 Office AI · failed honestly");
  }
  if(window.OFFICE&&OFFICE.setStatus)OFFICE.setStatus(id,sim[id].status); // back to its real status
  consulting=false;
}
boardEl.addEventListener("click",e=>{
  const btn=e.target.closest("[data-consult]"); if(!btn)return;
  consultOfficeAi(btn.getAttribute("data-consult"));
});
function hostNote(text){
  const li=document.createElement("li"); li.className="host";
  return li;
}
/* Quick debate: each voice is a REAL reply from a different real model behind the Worker - honestly labelled. */
document.getElementById("chatSendAi").addEventListener("click",async()=>{
  const text=takeMessage(); if(!text)return;
  hostNote("quick debate on your topic. Each voice below is a real reply from a different real model behind the office Worker (Qwen, Meta Llama, Mistral), playing one seat - they really argue, and every bubble names the model that answered. For a debate run by Instinct against the outside AIs, use 🎤 Real debate.");
  const seats=[
    {who:"🔎 Researcher", tag:"opening position", prompt:"You are the Researcher in a friendly debate in a student's AI office. Give your opening position on the topic in 1-2 short sentences, simple English, take a clear side. Topic: "+text},
    {who:"✅ Reviewer", tag:"the critic", prompt:null},
    {who:"🔎 Researcher", tag:"fights back", prompt:null},
    {who:"🕵️ Supervisor", tag:"the judge", prompt:null}
  ];
  let open="", crit="";
  for(let i=0;i<seats.length;i++){
    const s=seats[i];
    let prompt=s.prompt;
    if(i===1)prompt="You are the Reviewer, the critic in a friendly debate. The Researcher argued: \""+open+"\". Attack the weakest point of that argument in 1-2 short sentences, simple English, be sharp. Topic: "+text;
    if(i===2)prompt="You are the Researcher in a friendly debate. You argued: \""+open+"\". The critic said: \""+crit+"\". Defend your position or concede the point in 1-2 short sentences, simple English. Topic: "+text;
    if(i===3)prompt="You are the Supervisor judging a friendly debate. Topic: "+text+". Opening: \""+open+"\". Critic: \""+crit+"\". In 2 short sentences, simple English, say who argued better and what the sensible answer is.";
    const thinking=chatBubble("...",false,s.who+" · "+s.tag);
    thinking.classList.add("thinking");
    try{
      const ans=await askFreeAi(prompt,ms=>{},["qwen","meta","qwen","mistral"][i]);
      thinking.remove();
      chatBubble(ans,false,s.who+" · "+s.tag+" · "+aiLabel(ans));
      if(i===0)open=ans.text; if(i===1)crit=ans.text;
    }catch(e){
      thinking.remove();
      chatBubble("no reply this time - the free service didn't answer (rate limit or no internet). No fake reply from me.",false,s.who+" · failed honestly");
      if(i===0)open="(no reply)"; if(i===1)crit="(no reply)";
    }
  }
  hostNote("debate over. The verdict above is the Supervisor's real reply, not written by me.");
  addUserEntry("The office held a real quick debate on your topic (4 in-page voices via the free AI service)");
});
/* Real debate: Instinct really asks the outside AIs and republishes with their real answers */
document.getElementById("chatDebateReal").addEventListener("click",()=>{
  const text=takeMessage(); if(!text)return;
  addUserEntry('You asked Instinct to host a real debate on: "'+text+'"');
  sysNote("Opening WhatsApp - this really asks Instinct (the host) to put your topic to the real Duck.ai, ChatGPT and Gemini, feed their answers to each other so they genuinely argue, and paste the real replies here at the next page update, each labelled with who said it, where and when. Slower, but those are the real separate AIs.");
  window.open("https://wa.me/16508702892?text="+encodeURIComponent("[AI Office debate] Host a real debate on this topic: "+text+" — ask Duck.ai, ChatGPT, Gemini, DeepAI and Ask Brave for real, feed their answers to each other, and republish the page with the real transcript."),"_blank","noopener");
});
/* Free AI group section: open buttons */
document.querySelectorAll(".aiopen").forEach(b=>{
  b.addEventListener("click",()=>{ window.open(b.getAttribute("data-url"),"_blank","noopener"); });
});
/* First real debate, hosted by Instinct - real replies copied from the real guest chats, labelled */
const DEBATE_LOG=[
 {"host": "real debate for Alfred's next video: why a key opens a lock only when it is the right key. This is a short summary written by me (Instinct, the host) from the video maker's report, not word for word."},
 {"who": "✦ ChatGPT · topic pick", "text": "Took the key and lock."},
 {"who": "✧ Gemini · the critic", "text": "Took the bicycle freewheel click, then conceded the overlap with the bicycle and toothed-cutaway videos. The host picked: why does a key open a lock only when it is the right key? (pin-tumbler locks). Sources: HowStuffWorks and Britannica Kids."},
 {"host": "real debate for Alfred's next video: why a bicycle stays upright when you are moving. This is a short summary written by me (Instinct, the host) from the video maker's report, not word for word."},
 {"who": "✦ ChatGPT · topic pick", "text": "Took the toilet flush swirl."},
 {"who": "✧ Gemini · the critic", "text": "Took bicycle balance. After the cross-critique the vote split, and the host broke the tie for: why does a bicycle stay upright when you are moving? Sources: MIT School of Engineering and Cambridge (Hugh Hunt)."}
];
/* the latest debate rounds ship as static HTML in the chat log */
/* All role agents at once: really reaches Instinct on WhatsApp */
document.getElementById("chatSendWa").addEventListener("click",()=>{
  const text=takeMessage(); if(!text)return;
  addUserEntry('You sent the group a message toward Instinct via WhatsApp: "'+text+'"');
  sysNote("Opening WhatsApp — this really sends your message to Instinct (tagged for the whole office). The role agents' answers come back on WhatsApp or in the next page update, not in this thread.");
  window.open(buildWaGroup(text),"_blank","noopener");
});
/* Outside AIs: open their real guest chats; replies stay on their own sites */
Object.values(GUEST).forEach(g=>{
  document.getElementById(g.btn).addEventListener("click",async()=>{
    const text=takeMessage(); if(!text)return;
    const copied=await copyText(text);
    window.open(g.url,"_blank","noopener");
    sysNote("Opened "+g.name+"'s real free guest chat in a new tab. "+(copied?"Your message is copied — paste it there. ":"Copy your message from above and paste it there. ")+g.name+" is not connected to this page, so its reply stays on its own site and can't appear here.");
  });
});
document.getElementById("chatText").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("chatDebateQuick").click()});
// removed at Alfred's request 8:42pm - the chips above carry the honest labels

/* ---------------- Activity Status (real only) ---------------- */
const diaryEl=document.getElementById("diary");
function renderDiary(){
  diaryEl.innerHTML="";
  userEntries.forEach(e=>{
    const li=document.createElement("li");
    li.innerHTML='<time>'+esc(e.time)+'</time><span class="tag you">you</span><span>'+esc(e.text)+'</span>';
    diaryEl.appendChild(li);
  });
  REAL_ENTRIES.forEach(([time,text])=>{
    const li=document.createElement("li");
    li.innerHTML='<time>'+esc(time)+'</time><span class="tag real">real</span><span>'+esc(text)+'</span>';
    diaryEl.appendChild(li);
  });
}
/* renderDiary() not called: the activity list ships as static HTML on the page */

/* Screenshot section removed at Alfred's request (19 Nov ~7:30pm) - request button, embedded shot and log are gone. */

/* ---------------- Clock, day/night, toast ---------------- */
function tick(){document.getElementById("clock").textContent=nowTime()}
tick(); setInterval(tick,20000);
const dn=document.getElementById("daynight");
function applyNight(n){document.body.classList.toggle("night",n); if(dn)dn.textContent=n?"☀️ Day":"🌙 Night"; if(window.OFFICE&&OFFICE.applyNight)OFFICE.applyNight(n);}
applyNight(false); // day on every load; night no longer sticks
if(dn)dn.addEventListener("click",()=>{const n=!document.body.classList.contains("night");applyNight(n)});
let toastT=null;
function toast(msg){const t=document.getElementById("toast");t.textContent=msg;t.classList.add("on");clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove("on"),3800)}



