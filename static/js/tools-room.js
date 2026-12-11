/* AI tools room in the 3D office: walls, rug, sign and 16 tool desks.
   The DOM half of the original script is the /tools/ page now. */
{
const scene=OFFICE.scene,wall=OFFICE.mats.matWall;
function block(w,h,d,x,y,z,mat=wall){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),mat);m.position.set(x,y,z);scene.add(m);return m}
const room={x0:15.5,x1:27.2,z0:-16.2,z1:-6.0666667};OFFICE.toolsRoom=room;
block(11.85,2.4,.15,21.35,1.2,-16.275);block(11.85,2.4,.15,21.35,1.2,-5.9917);block(.15,2.4,10.4333,27.275,1.2,-11.1333);[-1,1].forEach(seg=>block(.15,2.4,4.2067,15.425,1.2,-11.1333+seg*3.1133));
block(11.1,.03,9.53,21.35,.02,-11.12,OFFICE.mats.matRug2);
function sign(text,x,y,z,w=2.4){const c=document.createElement('canvas');c.width=512;c.height=80;const k=c.getContext('2d');k.fillStyle='#347b77';k.fillRect(0,0,512,80);k.fillStyle='white';k.font='bold 34px sans-serif';k.textAlign='center';k.fillText(text,256,53);const m=new THREE.Mesh(new THREE.PlaneGeometry(w,.38),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),side:THREE.DoubleSide}));m.position.set(x,y,z);scene.add(m);return m}
OFFICE.toolsSignFront=true;const toolsCv=document.createElement("canvas");toolsCv.width=220;toolsCv.height=44;const tsg=toolsCv.getContext("2d");tsg.fillStyle="#347b77";tsg.fillRect(0,0,220,44);tsg.fillStyle="#fff";tsg.font="bold 22px sans-serif";tsg.textAlign="center";tsg.textBaseline="middle";tsg.fillText("AI TOOLS",110,23);const toolsSign=new THREE.Sprite(new THREE.SpriteMaterial({map:new THREE.CanvasTexture(toolsCv)}));toolsSign.scale.set(2.7,.54,1);toolsSign.position.set(15.3,2.7,-11.13);scene.add(toolsSign); // OUTSIDE the room, above the door, facing the office - like the other two room signs
[['Desmos',16.9,-15.5],['Scratch',19.1,-15.5],['Photopea',21.3,-15.5],['LanguageTool',23.5,-15.5],['GitHub',25.7,-15.5],['ChartCraft',26.3,-8.6],['MakeCode',26.3,-10.4],['Blockly',26.3,-12.2],['Diagrams',26.3,-14.0],['Kleki',16.9,-6.95],['SPM Chat',19.1,-6.95],['Cromagnon',21.3,-6.95],['Colab',23.5,-6.95],['Data Studio',25.7,-6.95],['OpenCode',16.4,-13.6],['Replica',16.4,-8.6]].forEach(([n,x,z])=>{block(1.45,.1,.85,x,.77,z,new THREE.MeshLambertMaterial({color:0xf4dfb0}));block(.65,.45,.08,x,1.05,z-.15,new THREE.MeshLambertMaterial({color:0x347b77}));sign(n+' · free tool',x,1.85,z-0.45,1.8)});
}
