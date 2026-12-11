/* office scenery: ground, neighbour buildings, facade, window wall with skyline, coffee bar, sofa lounge.
   Also builds the sky textures sky.js applies. */

(function(){
function mk(w,h,fn){var c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);var t=new THREE.CanvasTexture(c);return t}
function build(){
 if(!window.OFFICE||!OFFICE.scene||!window.THREE||typeof AGENTS==='undefined'||typeof DESK_POS==='undefined'||OFFICE.__scenery)return;
 OFFICE.__scenery=true; var T=THREE, sc=OFFICE.scene;
 var L=function(c){return new T.MeshLambertMaterial({color:c})}, B=function(c){return new T.MeshBasicMaterial({color:c})};
 function box(w,h,d,m,x,y,z,ry){var o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;sc.add(o);return o}
 /* ground + neighbour buildings */
 var gr=new T.Mesh(new T.PlaneGeometry(220,160),L(0x1d1b33));gr.rotation.x=-Math.PI/2;gr.position.set(2,-3.3,-1);sc.add(gr);
 var seed=7;function rnd(){seed=(seed*9301+49297)%233280;return seed/233280}
 var wtex=mk(256,128,function(g,w,h){g.fillStyle='#4a4768';g.fillRect(0,0,w,h);for(var y=8;y<h;y+=22)for(var x=8;x<w;x+=26){g.fillStyle=rnd()<0.45?'#ffd98a':'#7a77a0';g.fillRect(x,y,14,12)}});
 for(var i=0;i<26;i++){var a=i/26*Math.PI*2, r=44+rnd()*18, h=6+rnd()*14, w=6+rnd()*6;
  var px=2+Math.cos(a)*r*1.25, pz=-1+Math.sin(a)*r*0.9; if(Math.abs(px-2)<32&&Math.abs(pz+1)<22)continue;
  var mm=new T.MeshLambertMaterial({map:wtex,color:0xaaa6c8});box(w,h,w,mm,px,h/2-3.3,pz);}
 /* facade ring under the office floor */
 var ftex=mk(512,96,function(g,w,h){g.fillStyle='#8f8aa8';g.fillRect(0,0,w,h);for(var x=14;x<w;x+=44){g.fillStyle=rnd()<0.6?'#ffe2a0':'#6c6890';g.fillRect(x,22,26,44)}});
 ftex.wrapS=T.RepeatWrapping;
 var fm=new T.MeshLambertMaterial({map:ftex});
 box(52.2,3.1,0.5,fm,2,-1.75,14.9); box(52.2,3.1,0.5,fm,2,-1.75,-16.9);
 box(0.5,3.1,32,fm,-23.9,-1.75,-1); box(0.5,3.1,32,fm,27.9,-1.75,-1);
 box(53,0.35,0.9,L(0x3a3758),2,-0.1,15.0); box(0.9,0.35,32.4,L(0x3a3758),-24,-0.1,-1); box(0.9,0.35,32.4,L(0x3a3758),28,-0.1,-1);
 var sg=mk(512,64,function(g,w,h){g.fillStyle='#262443';g.fillRect(0,0,w,h);g.fillStyle='#ffe9b0';g.font='bold 34px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText("ALFRED'S AI OFFICE",w/2,h/2)});
 var sp=new T.Mesh(new T.PlaneGeometry(16,2),new T.MeshBasicMaterial({map:sg}));sp.position.set(2,-1.6,15.2);sc.add(sp);
 /* window wall (back + left) with dusk skyline */
 var sky=mk(2048,160,function(g,w,h){var gd=g.createLinearGradient(0,0,0,h);gd.addColorStop(0,'#3b2f6b');gd.addColorStop(0.6,'#d9708f');gd.addColorStop(1,'#f4b27a');g.fillStyle=gd;g.fillRect(0,0,w,h);
  for(var x=0;x<w;x+=30){var bh=30+rnd()*85,bw=22+rnd()*34;g.fillStyle='#2a2347';g.fillRect(x,h-bh,bw,bh);for(var yy=h-bh+6;yy<h-6;yy+=10)for(var xx=x+4;xx<x+bw-6;xx+=9){if(rnd()<0.4){g.fillStyle='#ffd98a';g.fillRect(xx,yy,4,5)}}}});
 var wp=new T.Mesh(new T.PlaneGeometry(50.4,2.7),new T.MeshBasicMaterial({map:sky}));wp.position.set(2,1.75,-16.3);sc.add(wp);
 var sky2=mk(1024,160,function(g,w,h){g.drawImage(sky.image,0,0,w,h)});OFFICE.__skyT={sky:sky,sky2:sky2,wtex:wtex};
 var wp2=new T.Mesh(new T.PlaneGeometry(30,2.7),new T.MeshBasicMaterial({map:sky2}));wp2.rotation.y=Math.PI/2;wp2.position.set(-23.3,1.75,-1);sc.add(wp2);
 for(var m=-22;m<=26;m+=6){box(0.12,2.9,0.12,B(0x15131f),m,1.75,-16.2)}
 for(var m2=-14;m2<=12;m2+=6.5){box(0.12,2.9,0.12,B(0x15131f),-23.2,1.75,m2)}
 /* coffee bar against the back wall */
 box(5.6,1.05,1.3,L(0xe8e2d6),11.6,0.52,-15.4); box(5.8,0.12,1.5,L(0x8a5a3a),11.6,1.1,-15.4);
 box(5.6,0.6,0.25,L(0x6b4a34),11.6,2.1,-16.2); box(5.2,0.08,0.4,L(0x8a5a3a),11.6,1.9,-16.0); box(0.8,0.5,0.5,L(0x222222),9.8,1.4,-15.5);
 for(var s=0;s<4;s++){var st=new T.Mesh(new T.CylinderGeometry(0.28,0.28,0.1,12),L(0xe58a3a));st.position.set(9.9+s*1.4,0.62,-13.9);sc.add(st);var lg=new T.Mesh(new T.CylinderGeometry(0.05,0.05,0.6,6),L(0x333333));lg.position.set(9.9+s*1.4,0.3,-13.9);sc.add(lg)}
 var ct=mk(256,64,function(g,w,h){g.fillStyle='#262443';g.fillRect(0,0,w,h);g.fillStyle='#ffe9b0';g.font='bold 30px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('COFFEE',w/2,h/2)});
 var cp=new T.Mesh(new T.PlaneGeometry(2.6,0.65),new T.MeshBasicMaterial({map:ct}));cp.position.set(11.6,2.5,-16.0);sc.add(cp);
 /* sofa lounge */
 var rg=new T.Mesh(new T.CylinderGeometry(3.1,3.1,0.03,28),L(0x4e8f8a));rg.position.set(11.4,0.03,10.2);sc.add(rg);
 var sof=L(0xf2eee6);
 box(5,0.6,1.4,sof,11.4,0.35,12.7); box(5,0.8,0.35,sof,11.4,0.9,13.4); box(0.4,0.9,1.8,sof,8.8,0.5,12.5); box(0.4,0.9,1.8,sof,14,0.5,12.5);
 box(1.4,0.6,3,sof,8.7,0.35,10.3); box(0.35,0.8,3,sof,8.2,0.9,10.3);
 box(1.9,0.3,1.1,L(0xc99a62),11.4,0.2,10.6);
 [[0xe58a3a,12.6,12.3],[0x6ff2c8,10.2,12.3]].forEach(function(p){box(0.7,0.5,0.25,L(p[0]),p[1],0.9,12.9)});
 var ps=new T.Mesh(new T.SphereGeometry(0.7,10,8),L(0x3f8f5a));ps.position.set(14.6,1.4,9.2);sc.add(ps);var pp=new T.Mesh(new T.CylinderGeometry(0.4,0.3,0.7,10),L(0xb07050));pp.position.set(14.6,0.35,9.2);sc.add(pp);
 /* zone name labels */
 
}
var n=0,iv=setInterval(function(){build();if(OFFICE&&OFFICE.__scenery||++n>60)clearInterval(iv)},700);
})();
