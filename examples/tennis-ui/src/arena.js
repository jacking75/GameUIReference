import * as THREE from 'three';
import {COURTS,PLAYERS} from './match.js';

function gridTexture(text,fg='#e5eef3',bg='#162e45'){
 const c=document.createElement('canvas');c.width=1024;c.height=128;const x=c.getContext('2d');
 x.fillStyle=bg;x.fillRect(0,0,c.width,c.height);x.fillStyle=fg;x.font='bold 64px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(text,512,64);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t;
}
export function createArena(root){
 const gl=new THREE.WebGLRenderer({antialias:true,alpha:false,powerPreference:'high-performance'});
 gl.setPixelRatio(Math.min(devicePixelRatio,1.8)); gl.setSize(innerWidth,innerHeight);
 gl.shadowMap.enabled=true;gl.shadowMap.type=THREE.PCFSoftShadowMap;
 gl.toneMapping=THREE.ACESFilmicToneMapping;gl.toneMappingExposure=1.38;
 root.append(gl.domElement);document.body.classList.add('has-webgl');
 const scene=new THREE.Scene();scene.background=new THREE.Color('#101e31');scene.fog=new THREE.Fog('#101e31',70,145);
 const camera=new THREE.PerspectiveCamera(39,innerWidth/innerHeight,.1,180);
 camera.position.set(18,9,24);camera.lookAt(0,0,0);
 scene.add(new THREE.HemisphereLight(0xd6e8ff,0x475445,2.1));
 const key=new THREE.DirectionalLight(0xf6f8ff,3.1);key.position.set(-18,28,14);scene.add(key);key.castShadow=true;
 Object.assign(key.shadow.camera,{left:-30,right:30,top:30,bottom:-30,near:1,far:85});key.shadow.mapSize.set(2048,2048);key.shadow.bias=-.0004;
 const rim=new THREE.DirectionalLight(0x8dbaff,1.5);rim.position.set(15,12,-24);scene.add(rim);
 const std=(c)=>new THREE.MeshStandardMaterial({color:c,roughness:.9});
 const dark=std(0x142a3b), steel=std(0x32475a), white=std(0xe1eefa), black=std(0x263445);
 function box(w,h,d,x,y,z,m,parent=scene,shadow=false){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=shadow;o.receiveShadow=true;parent.add(o);return o}
 function capsule(radius,len,m,parent,x,y,z,rx=0){const o=new THREE.Mesh(new THREE.CapsuleGeometry(radius,len,4,10),m);o.position.set(x,y,z);o.rotation.x=rx;o.castShadow=true;parent.add(o);return o}
 box(90,.6,85,0,-.45,0,dark);
 const outerMat=std(COURTS[0].outer),courtMat=std(COURTS[0].color);
 box(19,.08,37,0,-.035,0,outerMat);box(10.97,.035,23.77,0,.025,0,courtMat);
 const markY=.054;
 const line=(x,z,w,d)=>box(w,.012,d,x,markY,z,white);
 line(0,-11.885,11,.075);line(0,11.885,11,.075);line(-5.485,0,.075,23.77);line(5.485,0,.075,23.77);
 line(-4.115,0,.065,23.77);line(4.115,0,.065,23.77);line(0,-6.4,8.23,.06);line(0,6.4,8.23,.06);line(0,0,.065,12.8);line(0,-11.57,.055,.65);line(0,11.57,.055,.65);
 // Net with a white band and visible mesh, not an invisible placeholder.
 const net=new THREE.Group();scene.add(net);const netM=new THREE.LineBasicMaterial({color:0x667584,transparent:true,opacity:.9});
 let coords=[];for(let x=-5.75;x<=5.75;x+=.19) coords.push(x,.045,0,x,.94+Math.abs(x)*.025,0);
 for(let y=.10;y<=.96;y+=.1) coords.push(-5.75,y,0,5.75,y,0);
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(coords,3));net.add(new THREE.LineSegments(g,netM));
 box(11.5,.065,.05,0,1.01,0,white,net);for(const x of [-5.8,5.8])box(.13,1.22,.13,x,.62,0,white,net,true);
 // stadium bowl: stepped stands, alternating seat blocks, spectator silhouettes.
 const seatColors=[0x1d3a52,0x274b66,0x2b5068,0x34495d,0x163247];const seats=seatColors.map(std);
 const crowdGeometry=new THREE.BoxGeometry(.34,.50,.30), crowd=new THREE.InstancedMesh(crowdGeometry,new THREE.MeshStandardMaterial({roughness:1}),1600);
 let n=0;const dummy=new THREE.Object3D();const col=new THREE.Color();
 function spectator(x,y,z,seed){if(n>=1600)return;dummy.position.set(x,y,z);dummy.scale.set(.65+((seed*17)%8)*.06, .78+((seed*23)%7)*.08,1);dummy.rotation.y=seed%7*.13;dummy.updateMatrix();crowd.setMatrixAt(n,dummy.matrix);const shades=[0x9eb5bb,0x566b79,0xc0cbce,0x3c7785,0xd2a379,0x3e4c68,0x406854];col.setHex(shades[(seed*13)%shades.length]);crowd.setColorAt(n++,col)}
 for(let i=0;i<7;i++){
   const x=11+i*1.15,y=.45+i*.63;
   for(const side of [-1,1]){box(1.12,.62,36,side*x,y,0,seats[i%5]);for(let j=0;j<44;j++)if(j%12!==0)spectator(side*x,y+.55,-17+j*.79,i*43+j+side*13+100);}
   const z=19+i*1.08;for(const side of [-1,1]){box(29,.62,1.05,0,y,side*z,seats[(i+1)%5]);for(let j=0;j<34;j++)if(j%10!==0)spectator(-13.8+j*.84,y+.55,side*z,i*71+j+side*15+100);}
 }
 crowd.count=n;crowd.instanceMatrix.needsUpdate=true;scene.add(crowd);
 const banner=gridTexture('B A S E L I N E   /   O P E N','#d2ff44','#143849');
 const bannerM=new THREE.MeshBasicMaterial({map:banner});const textPlane=new THREE.Mesh(new THREE.PlaneGeometry(14,1.75),bannerM);textPlane.position.set(0,1.4,-17.65);scene.add(textPlane);
 const banner2=gridTexture('CENTRAL ARENA   •   NIGHT SESSION','#c9e4f7','#172b40');
 for(const side of [-1,1]){const p=new THREE.Mesh(new THREE.PlaneGeometry(16,.85),new THREE.MeshBasicMaterial({map:banner2,side:THREE.DoubleSide}));p.position.set(side*9.85,.63,0);p.rotation.y=side*Math.PI/2;scene.add(p)}
 // arena equipment and lights
 for(const x of [-19,19])for(const z of [-13,13]){
   box(.36,11,.36,x,5.5,z,steel);box(3.6,.3,.7,x,11,z,steel);
   for(let i=0;i<6;i++){box(.47,.24,.56,x-1.35+i*.54,10.81,z,new THREE.MeshBasicMaterial({color:0xd7ebff}));}
 }
 for(const x of [-8.8,8.8]){box(.6,.25,1.9,x,.14,5,dark);box(.7,.52,.52,x,.3,-6,steel)}
 function player(idx){
   const obj=new THREE.Group();scene.add(obj);
   const kit=std(PLAYERS[idx].kit),skin=std(PLAYERS[idx].skin),shorts=std(0x263347),shoe=std(0xdceaf3);
   capsule(.25,.47,kit,obj,0,1.30,0);
   capsule(.20,.20,shorts,obj,0,.89,0);
   const head=new THREE.Mesh(new THREE.SphereGeometry(.18,16,12),skin);head.position.y=1.9;head.castShadow=true;obj.add(head);
   box(.34,.10,.33,0,2.02,0,shorts,obj,true);
   const hips=[-.18,.18];hips.forEach((x,i)=>{capsule(.102,.4,skin,obj,x,.54,i===0?.04:-.02,.11*(i===0?1:-1));box(.26,.13,.43,x,.13,.14,shoe,obj,true)});
   const arm=capsule(.085,.47,skin,obj,.30,1.36,.08,-.8);arm.rotation.z=.20;
   const fore=capsule(.083,.42,skin,obj,-.30,1.38,.14,-.88);fore.rotation.z=-.32;
   const racket=new THREE.Group();racket.position.set(.46,1.1,.36);racket.rotation.set(-.35,0,.38);obj.add(racket);
   box(.048,.30,.048,0,.03,0,shorts,racket);
   const hoop=new THREE.Mesh(new THREE.TorusGeometry(.18,.025,8,24),white);hoop.scale.y=1.32;hoop.position.y=.31;racket.add(hoop);
   for(let i=-2;i<=2;i++)box(.008,.32,.008,i*.055,.31,0,white,racket);
   return {obj,kit,skin,arm,racket};
 }
 const a=player(0),b=player(1);a.obj.position.set(-1.15,.04,9.5);a.obj.rotation.y=Math.PI;b.obj.position.set(1.05,.04,-9.5);
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.09,12,10),new THREE.MeshStandardMaterial({color:0xdbff50,emissive:0x93b512,emissiveIntensity:.35}));ball.castShadow=true;scene.add(ball);ball.position.set(-1.1,1.1,9.2);
 let mode='menu',court='hard',quality='high',motion=true,startTime=0,shotSide=0,raf=0;
 const target=new THREE.Vector3(),look=new THREE.Vector3(),clock=new THREE.Clock();
 function configure(config){mode=config.screen;motion=config.motion!==false;const c=COURTS.find(x=>x.id===config.court)||COURTS[0];if(c.id!==court){court=c.id;courtMat.color.set(c.color);outerMat.color.set(c.outer)}
 const p=PLAYERS.find(x=>x.id===config.player)||PLAYERS[0],o=PLAYERS.find(x=>x.id===config.opponent)||PLAYERS[1];a.kit.color.set(p.kit);a.skin.color.set(p.skin);b.kit.color.set(o.kit);b.skin.color.set(o.skin);
 if(config.quality!==quality){quality=config.quality;gl.shadowMap.enabled=quality==='high';gl.setPixelRatio(quality==='high'?Math.min(devicePixelRatio,1.8):1);}
 }
 function shot(side){startTime=performance.now();shotSide=side}
 function resize(){gl.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()}
 addEventListener('resize',resize);
 function animate(){raf=requestAnimationFrame(animate);const t=clock.getElapsedTime();
   const match=mode==='match'||mode==='pause'||mode==='results';
   const portrait=innerWidth<innerHeight;
   if(match){target.set(0,portrait?19:15,portrait?32:26.4);look.set(0,0,-1.2);}
   else {target.set(16.4+(motion?Math.sin(t*.12)*.65:0),10.9,25.5);look.set(-2,0,-2.7)}
   camera.position.lerp(target,.035);camera.lookAt(look);
   const k=(performance.now()-startTime)/1150;
   if(startTime&&k<1&&motion&&mode==='match'){
      const v=shotSide===0?1:-1;ball.position.set(Math.sin(k*Math.PI*2)*1.7,.40+Math.sin(k*Math.PI)*3.8,v*(9-k*18));a.racket.rotation.z=.38+Math.sin(k*Math.PI*2)*1.2;b.racket.rotation.z=.38+Math.sin(k*Math.PI*2+1.2);
   }else{ball.position.set(-1.1,1.04,9.2);a.racket.rotation.z=.38;b.racket.rotation.z=.38}
   if(!match&&motion){a.obj.rotation.y=Math.PI+.06*Math.sin(t);b.obj.rotation.y=.06*Math.sin(t*1.5)}
   if(!['title','menu','showcase'].includes(mode))gl.render(scene,camera);
 }
 animate();
 return {configure,shot,dispose(){cancelAnimationFrame(raf);removeEventListener('resize',resize);gl.dispose();gl.domElement.remove()}};
}

// Visual fallback for browser/remote GPU contexts without WebGL.
// Uses the same Three.js camera projection, but paints an original simplified stadium in Canvas 2D.
export function createFallbackArena(root){
 const canvas=document.createElement('canvas');canvas.setAttribute('aria-hidden','true');root.append(canvas);const ctx=canvas.getContext('2d');
 if(!ctx)return null;
 document.body.classList.add('has-canvas-fallback');
 const camera=new THREE.PerspectiveCamera(39,1,.1,160),v=new THREE.Vector3(),aim=new THREE.Vector3();
 let config={screen:'menu',player:'kai',opponent:'leo',court:'hard',motion:true},shotAt=0,shotSide=0,frame=0,w=0,h=0,last=0;
 function resize(){w=innerWidth;h=innerHeight;const dpr=config.quality==='low'?1:Math.min(devicePixelRatio,1.5);canvas.width=w*dpr;canvas.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);camera.aspect=w/h;camera.updateProjectionMatrix()}
 function project(x,y,z){v.set(x,y,z).project(camera);return [(v.x+1)*w/2,(1-v.y)*h/2]}
 function shape(points,color,stroke=false,thick=1){const p=points.map(q=>project(...q));ctx.beginPath();p.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));if(!stroke)ctx.closePath();ctx[stroke?'strokeStyle':'fillStyle']=color;ctx.lineWidth=thick;stroke?ctx.stroke():ctx.fill()}
 function ground(x,z,ww,dd,y,color){shape([[x-ww/2,y,z-dd/2],[x+ww/2,y,z-dd/2],[x+ww/2,y,z+dd/2],[x-ww/2,y,z+dd/2]],color)}
 function line(a,b,c='#e6f2f4',t=2){shape([a,b],c,true,t)}
 function podium(x,z,y,c){const [sx,sy]=project(x,y,z),[ex,ey]=project(x,y+.46,z);const sz=Math.max(1,Math.abs(sy-ey));ctx.fillStyle=c;ctx.fillRect(sx-sz*.4,sy-sz*.78,sz*.8,sz*.78);ctx.fillStyle='#acc1ca';ctx.beginPath();ctx.arc(sx,sy-sz*.86,sz*.22,0,Math.PI*2);ctx.fill()}
 const shades=['#698ca5','#2b5165','#4c7484','#b2c2bd','#c7a58e','#9caab7','#467284','#48617b'];
 function stands(){let faces=[];for(let i=0;i<7;i++){const x=11+i*1.12,y=.4+i*.65,z=19+i*1.1;
 for(const side of [-1,1]){
 const sx=side*x,zz=side*z;
 faces.push({cx:sx,cz:0,draw(){ground(sx,0,1.1,36,y,i%2?'#39546a':'#263e55');shape([[sx-.55,y,18],[sx+.55,y,18],[sx+.55,y-.65,18],[sx-.55,y-.65,18]],'#20364c');for(let j=0;j<44;j++)if(j%12!==0)podium(sx,-17+j*.79,y,shades[(i*7+j*13)%shades.length])}});
 faces.push({cx:0,cz:zz,draw(){ground(0,zz,29,1.04,y,i%2?'#38546c':'#29506a');for(let j=0;j<34;j++)if(j%10!==0)podium(-13.8+j*.84,zz,y,shades[(i*5+j*19)%shades.length])}});
 }}
 faces.sort((a,b)=>camera.position.distanceToSquared(new THREE.Vector3(b.cx,0,b.cz))-camera.position.distanceToSquared(new THREE.Vector3(a.cx,0,a.cz)));
 // Keep near stands out of view as a cinematic cutaway, so no foreground occlusion.
 for(const f of faces)if(f.cz<16&&f.cx<15)f.draw();
 }
 function drawPlayer(x,z,p,far){let [px,py]=project(x,.04,z),[hx,hy]=project(x,2.10,z);let scale=Math.max(9,py-hy),sw=scale*.23;
 ctx.fillStyle='#0006';ctx.beginPath();ctx.ellipse(px,py+2,scale*.32,scale*.09,0,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle='#d4b091';ctx.lineWidth=scale*.095;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(px-sw*.48,py-scale*.42);ctx.lineTo(px-sw*.85,py-scale*.10);ctx.moveTo(px+sw*.48,py-scale*.42);ctx.lineTo(px+sw*.77,py-scale*.10);ctx.stroke();
 ctx.strokeStyle='#e6eff4';ctx.lineWidth=scale*.095;ctx.beginPath();ctx.moveTo(px-sw*.83,py-scale*.07);ctx.lineTo(px-sw*1.14,py-scale*.04);ctx.moveTo(px+sw*.74,py-scale*.07);ctx.lineTo(px+sw*1.08,py-scale*.04);ctx.stroke();
 ctx.fillStyle='#23364b';ctx.fillRect(px-sw,py-scale*.53,sw*2,scale*.15);
 ctx.fillStyle=p.color;ctx.beginPath();ctx.moveTo(px-sw*1.2,py-scale*.79);ctx.lineTo(px+sw*1.2,py-scale*.79);ctx.lineTo(px+sw*.8,py-scale*.54);ctx.lineTo(px-sw*.8,py-scale*.54);ctx.closePath();ctx.fill();
 ctx.strokeStyle='#c99572';ctx.lineWidth=scale*.07;ctx.beginPath();ctx.moveTo(px+sw,py-scale*.76);ctx.lineTo(px+sw*1.45,py-scale*.61);ctx.lineTo(px+sw*1.8,py-scale*.64);ctx.stroke();
 ctx.fillStyle='#e0b091';ctx.beginPath();ctx.arc(px,py-scale*.91,scale*.096,0,Math.PI*2);ctx.fill();
 ctx.fillStyle='#223042';ctx.fillRect(px-scale*.10,py-scale*1.005,scale*.20,scale*.06);ctx.strokeStyle='#e6f3f4';ctx.lineWidth=Math.max(1,scale*.025);ctx.beginPath();ctx.ellipse(px+sw*2.05,py-scale*.70,scale*.075,scale*.13,.45,0,Math.PI*2);ctx.stroke();
 ctx.lineWidth=Math.max(1,scale*.012);ctx.beginPath();ctx.moveTo(px+sw*1.9,py-scale*.79);ctx.lineTo(px+sw*2.2,py-scale*.62);ctx.stroke();ctx.lineCap='butt'}
 function paint(t){frame=requestAnimationFrame(paint);if(t-last<38)return;last=t;const mode=config.screen;if(['title','menu','showcase'].includes(mode))return;const match=['match','pause','results'].includes(mode),portrait=w<h;
 if(match){camera.position.set(0,portrait?20:15,portrait?32:26.4);aim.set(0,0,-1.2)}else{camera.position.set(16.4,10.9,25.5);aim.set(-5,0,-2.1)}
 camera.lookAt(aim);camera.updateMatrixWorld();const c=COURTS.find(x=>x.id===config.court)||COURTS[0];
 const grad=ctx.createLinearGradient(0,0,0,h);grad.addColorStop(0,'#0d1b31');grad.addColorStop(.45,'#233e59');grad.addColorStop(1,'#132b3f');ctx.fillStyle=grad;ctx.fillRect(0,0,w,h);
 const spot=ctx.createRadialGradient(w*.62,h*.27,0,w*.62,h*.27,w*.62);spot.addColorStop(0,'#517b9a66');spot.addColorStop(1,'#0c192300');ctx.fillStyle=spot;ctx.fillRect(0,0,w,h);
 // Outer stadium apron and stands.
 ground(0,0,47,64,-.33,'#203a4d');stands();
 ground(0,0,19,37,0,c.outer);ground(0,0,10.97,23.77,.03,c.color);
 // subtle color strips; exact court lines
 for(let i=0;i<12;i++){const z=-11.4+i*1.9;ground(0,z,10.91,.85,.033,'#ffffff06')}
 const y=.06,white='#e9f4f5';
 for(const x of [-5.485,-4.115,4.115,5.485])line([x,y,-11.885],[x,y,11.885],white,2.2);
 for(const z of [-11.885,11.885])line([-5.485,y,z],[5.485,y,z],white,2.5);
 for(const z of [-6.4,6.4])line([-4.115,y,z],[4.115,y,z],white,2);
 line([0,y,-6.4],[0,y,6.4],white,2);
 // Brand and courtside back wall.
 shape([[-8.7,.02,-17.8],[8.7,.02,-17.8],[8.7,1.8,-17.8],[-8.7,1.8,-17.8]],'#163345');
 let [lx,ly]=project(0,1.03,-17.7);ctx.font='900 '+Math.max(12,w*.017)+'px sans-serif';ctx.textAlign='center';ctx.fillStyle='#c9ff46';ctx.fillText('BASELINE  /  OPEN',lx,ly);
 // Net and band
 const p2=getPlayerSafe(config.opponent),p1=getPlayerSafe(config.player);drawPlayer(1.05,-9.5,p2,true);
 shape([[-5.8,.04,0],[5.8,.04,0],[5.8,1.03,0],[-5.8,1.03,0]],'#152f3cb0');
 for(let x=-5.7;x<=5.71;x+=.22)line([x,.04,0],[x,.96,0],'#b1c6d25c',.75);
 for(let v=.12;v<.95;v+=.12)line([-5.8,v,0],[5.8,v,0],'#b1c6d25c',.7);
 line([-5.8,1.03,0],[5.8,1.03,0],'#f1f8f9',3);for(const x of [-5.8,5.8])line([x,0,0],[x,1.25,0],'#ebf6fd',3);
 drawPlayer(-1.15,9.5,p1,false);
 let k=(performance.now()-shotAt)/1150,bx=-1.1,by=1.04,bz=9.2;
 if(shotAt&&k<1&&config.motion&&mode==='match'){const sign=shotSide===0?1:-1;bx=Math.sin(k*Math.PI*2)*1.7;by=.4+Math.sin(k*Math.PI)*3.8;bz=sign*(9-k*18)}
 let [qx,qy]=project(bx,by,bz);ctx.fillStyle='#deff65';ctx.beginPath();ctx.arc(qx,qy,Math.max(2,w*.0028),0,Math.PI*2);ctx.fill();
 // Four luminous floodlight heads in the distant tier.
 for(const x of [-18,18]){let [sx,sy]=project(x,11,-13),[ex,ey]=project(x,0,-13);ctx.strokeStyle='#4e667f';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(sx,sy);ctx.lineTo(ex,ey);ctx.stroke();const glow=ctx.createRadialGradient(sx,sy,1,sx,sy,120);glow.addColorStop(0,'#e0f9ff60');glow.addColorStop(1,'#d6f1ff00');ctx.fillStyle=glow;ctx.fillRect(sx-120,sy-120,240,240);ctx.fillStyle='#e6f6ff';for(let i=0;i<5;i++)ctx.fillRect(sx-18+i*8,sy-4,6,4)}
 }
 function getPlayerSafe(id){return PLAYERS.find(x=>x.id===id)||PLAYERS[0]}
 resize();addEventListener('resize',resize);frame=requestAnimationFrame(paint);
 return {configure(next){const old=config.quality;config={...next};if(old!==config.quality)resize()},shot(side){shotSide=side;shotAt=performance.now()},dispose(){cancelAnimationFrame(frame);removeEventListener('resize',resize);canvas.remove()}};
}
