
(function(){
var P={sunrise:{t:'#4d5aa6',m:'#f19a9c',b:'#ffd79a',bld:'#4a4670',lit:.12,star:0,hemi:[0xffd9c0,0x6a5a7a,.8],bg:0x8a7aa8},
day:{t:'#3f9be6',m:'#86cbf3',b:'#d6efff',bld:'#6d7f9c',lit:.04,star:0,hemi:[0xffffff,0x8a9aa8,.8],bg:0x86c4ee},
afternoon:{t:'#4f95d2',m:'#a2c8e6',b:'#f6dfb0',bld:'#5d6c88',lit:.08,star:0,hemi:[0xfff0d0,0x7a8090,.8],bg:0x9cc2e0},
sunset:{t:'#3b2f6b',m:'#d9708f',b:'#f4b27a',bld:'#2a2347',lit:.4,star:0,hemi:[0xffe6c4,0x5a4a6a,.85],bg:0x2c2a4d},
night:{t:'#070b26',m:'#141a48',b:'#2a2a5e',bld:'#14122e',lit:.55,star:1,hemi:[0x8aa0e0,0x1a1830,.5],bg:0x0a0d28}};
function hex(c){return[parseInt(c.substr(1,2),16),parseInt(c.substr(3,2),16),parseInt(c.substr(5,2),16)]}
function gray(c,k){var h=hex(c),g=(h[0]+h[1]+h[2])/3*0.85;return 'rgb('+Math.round(h[0]*(1-k)+g*k)+','+Math.round(h[1]*(1-k)+g*k)+','+Math.round(h[2]*(1-k)+g*k)+')'}
function paint(g,w,h,p,rain){var k=rain?0.55:0,gd=g.createLinearGradient(0,0,0,h);gd.addColorStop(0,gray(p.t,k));gd.addColorStop(.6,gray(p.m,k));gd.addColorStop(1,gray(p.b,k));g.fillStyle=gd;g.fillRect(0,0,w,h);
 var seed=11;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
 if(p.star)for(var i=0;i<90;i++){g.fillStyle='rgba(255,255,255,'+(.4+rnd()*.5)+')';g.fillRect(rnd()*w,rnd()*h*.55,1.6,1.6)}
 for(var x=0;x<w;x+=30){var bh=30+rnd()*85,bw=22+rnd()*34;g.fillStyle=gray(p.bld,k*.5);g.fillRect(x,h-bh,bw,bh);for(var yy=h-bh+6;yy<h-6;yy+=10)for(var xx=x+4;xx<x+bw-6;xx+=9){if(rnd()<p.lit){g.fillStyle='#ffd98a';g.fillRect(xx,yy,4,5)}}}}
var cur={phase:'sunset',rain:false,src:'clock'},lights=null,rainPts=null;
function apply(){var O=window.OFFICE;if(!O||!O.scene||!O.__skyT||!window.THREE)return false;var T=THREE,sc=O.scene,p=P[cur.phase];
 var s=O.__skyT;
 var c1=s.sky.image;paint(c1.getContext('2d'),c1.width,c1.height,p,cur.rain);s.sky.needsUpdate=true;
 var c2=s.sky2.image;c2.getContext('2d').drawImage(c1,0,0,c2.width,c2.height);s.sky2.needsUpdate=true;
 var wc=s.wtex.image.getContext('2d');var sd=5;function r2(){sd=(sd*9301+49297)%233280;return sd/233280}
 wc.fillStyle='#4a4768';wc.fillRect(0,0,256,128);for(var y=8;y<128;y+=22)for(var x=8;x<256;x+=26){wc.fillStyle=r2()<Math.max(p.lit,.1)*1.1?'#ffd98a':'#7a77a0';wc.fillRect(x,y,14,12)}s.wtex.needsUpdate=true;
 sc.background=new T.Color(cur.rain?0x6a7080:p.bg);
 if(!lights){lights=[];sc.traverse(function(o){if(o.isHemisphereLight||o.isDirectionalLight)lights.push(o)})}
 lights.forEach(function(o){if(o.isHemisphereLight){o.color.setHex(p.hemi[0]);o.groundColor.setHex(p.hemi[1]);o.intensity=p.hemi[2]*(cur.rain?.85:1)}else{o.intensity=Math.max(.25,p.hemi[2]*.6)}});
 if(cur.rain&&!rainPts){var n=500,pos=new Float32Array(n*3);for(var i=0;i<n;i++){pos[i*3]=-32+Math.random()*64;pos[i*3+1]=Math.random()*16;pos[i*3+2]=-22+Math.random()*44}
  var g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));rainPts=new T.Points(g,new T.PointsMaterial({color:0xbfd8ff,size:.14,transparent:true,opacity:.7}));rainPts.frustumCulled=false;sc.add(rainPts)}
 if(rainPts)rainPts.visible=!!cur.rain;
 bg();O.skyNow=cur.phase+(cur.rain?'+rain':'')+' ('+cur.src+')';return true}
var gnd=null;function bg(){var O=window.OFFICE;if(!O||!O.scene||!window.THREE)return;var p=P[cur.phase],sc=O.scene;sc.background=new THREE.Color(cur.rain?0x6a7080:p.bg);if(!gnd){sc.traverse(function(o){if(o.isMesh&&o.geometry&&o.geometry.parameters&&o.geometry.parameters.width===220)gnd=o})}if(gnd&&gnd.material&&gnd.material.color){var d={sunrise:0x5a5878,day:0x7d8499,afternoon:0x78809a,sunset:0x1d1b33,night:0x0d0c1f}[cur.phase];gnd.material.color.setHex(d)}}
setInterval(bg,1500);
function mins(s){var m=/T(\d\d):(\d\d)/.exec(s);return m?(+m[1])*60+(+m[2]):null}
function phaseOf(now,sr,ss){if(now>=sr-40&&now<sr+50)return'sunrise';if(now>=sr+50&&now<900)return'day';if(now>=900&&now<ss-50)return'afternoon';if(now>=ss-50&&now<ss+35)return'sunset';return'night'}
function clockNow(){var f=new Intl.DateTimeFormat('en-GB',{timeZone:'Asia/Kuala_Lumpur',hour:'2-digit',minute:'2-digit',hour12:false}).format(new Date()).split(':');return(+f[0])*60+(+f[1])}
function fromClock(){cur={phase:phaseOf(clockNow(),430,1165),rain:false,src:'KL clock'};apply()}
function live(){fetch('https://api.open-meteo.com/v1/forecast?latitude=3.139&longitude=101.687&current=weather_code,precipitation,is_day&daily=sunrise,sunset&forecast_days=1&timezone=Asia%2FKuala_Lumpur').then(function(r){if(!r.ok)throw 0;return r.json()}).then(function(j){var now=mins(j.current.time),sr=mins(j.daily.sunrise[0]),ss=mins(j.daily.sunset[0]);if(now==null||sr==null||ss==null)throw 0;var wc=j.current.weather_code,rain=(wc>=51&&wc<=67)||(wc>=80&&wc<=99)||j.current.precipitation>0.1;cur={phase:phaseOf(now,sr,ss),rain:rain,src:'Open-Meteo, Kuala Lumpur'};cur.wc=wc;apply()}).catch(fromClock)}
var tries=0,iv=setInterval(function(){if(window.OFFICE&&OFFICE.__skyT){clearInterval(iv);fromClock();live();setInterval(live,600000)}else if(++tries>80)clearInterval(iv)},700);
setInterval(function(){if(rainPts&&rainPts.visible){var a=rainPts.geometry.attributes.position.array;for(var i=1;i<a.length;i+=3){a[i]-=.5;if(a[i]<0)a[i]=16}rainPts.geometry.attributes.position.needsUpdate=true}},70);
})();
