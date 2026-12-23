import * as THREE from 'three';
// A fictional visual scene only; the pulse object is a decorative abstract fantasy prop.
export function makeWorld(root){
 const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.setSize(innerWidth,innerHeight);root.append(renderer.domElement);document.body.classList.add('has-webgl');
 renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.5;
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x10272e);scene.fog=new THREE.FogExp2(0x10272e,.035);
 const camera=new THREE.PerspectiveCamera(70,innerWidth/innerHeight,.035,100);camera.position.set(0,1.8,7);camera.lookAt(0,1.7,-18);scene.add(camera);
 scene.add(new THREE.HemisphereLight(0xbdedff,0x34424b,1.3));
 const sun=new THREE.DirectionalLight(0x9edbed,2.15);sun.position.set(-7,11,12);scene.add(sun);
 const steel=new THREE.MeshStandardMaterial({color:0x25353b,roughness:.85,metalness:.3}),rib=new THREE.MeshStandardMaterial({color:0x485b64,roughness:.65,metalness:.4}),floor=new THREE.MeshStandardMaterial({color:0x263840,roughness:.57,metalness:.55}),dark=new THREE.MeshStandardMaterial({color:0x12191c,roughness:.8});
 const teal=new THREE.MeshBasicMaterial({color:0x6ee4e8}),amber=new THREE.MeshBasicMaterial({color:0xffa350}),shell=new THREE.MeshStandardMaterial({color:0x323f46,metalness:.55,roughness:.35});
 function box(w,h,d,x,y,z,m,p=scene){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);p.add(o);return o}
 box(13,.24,67,0,-.12,-22,floor);box(13,.25,67,0,5.2,-22,dark);box(.4,5.2,67,-6.5,2.6,-22,steel);box(.4,5.2,67,6.5,2.6,-22,steel);
 for(let j=0;j<11;j++){const z=6-5*j;for(const side of [-1,1]){box(.60,5.05,.70,side*5.9,2.52,z,rib);box(.25,3.6,.15,side*5.57,2.8,z,teal);box(.65,.24,.60,side*5.7,.35,z+1.2,amber);box(.08,.10,4.2,side*4.1,.015,z,floor);for(let k=0;k<3;k++){box(.16,.05,1.05,side*(1.25+k*.35),.02,z-1.8,dark)}}box(12,.5,.62,0,4.95,z,rib);box(2.4,.08,.18,0,4.66,z-.3,teal);box(2.3,.024,.10,0,.02,z,dark);if(j%2===0){let l=new THREE.PointLight(j%4===0?0x65d9ed:0xffa14a,20,9,1.5);l.position.set(0,4.45,z);scene.add(l)}}
 for(let j=0;j<9;j++){let z=1-j*5.3,side=j%2===0?-1:1;box(1.3,1.15,1.2,side*4.60,.57,z,shell);box(.04,.54,1.22,side*4.05,.60,z,rib);box(1.32,.12,.04,side*4.6,.75,z+.61,amber)}
 const door=new THREE.Group();door.position.set(0,0,-22);scene.add(door);box(8,4.2,.32,0,2.1,0,steel,door);box(3.8,3.5,.22,0,1.75,.22,dark,door);box(.09,3.65,.12,-1.98,1.8,.38,teal,door);box(.09,3.65,.12,1.98,1.8,.38,teal,door);box(4,.10,.12,0,3.62,.38,teal,door);box(.04,3.5,.30,0,1.76,.40,rib,door);
 const terminal=new THREE.Group();terminal.position.set(0,1.35,-20.8);scene.add(terminal);const core=new THREE.Mesh(new THREE.OctahedronGeometry(.24),teal);terminal.add(core);box(.75,.70,.26,0,-.55,0,steel,terminal);box(.56,.14,.10,0,-.35,.18,amber,terminal);
 const prop=new THREE.Group();camera.add(prop);prop.position.set(.54,-.37,-.8);prop.rotation.set(.09,-.22,.10);
 const propColor=new THREE.MeshBasicMaterial({color:0xffa350});
 const body=new THREE.Mesh(new THREE.CapsuleGeometry(.13,.35,6,10),shell);body.rotation.x=Math.PI/2;prop.add(body);box(.28,.16,.42,.04,.0,0,steel,prop);let glow=new THREE.Mesh(new THREE.TorusGeometry(.115,.024,8,12),propColor);glow.position.set(0,0,-.24);prop.add(glow);const crystal=new THREE.Mesh(new THREE.IcosahedronGeometry(.09,0),propColor);crystal.position.set(0,.06,-.1);prop.add(crystal);
 let mode='title',motion=true,quality='high',flash=0,raf,coreStart=-22;
 function configure(s){mode=s.screen;motion=s.motion; if(quality!==s.quality){quality=s.quality;renderer.setPixelRatio(quality==='high'?Math.min(devicePixelRatio,1.75):1)}
 const c={pulse:0xffa350,arc:0x67e7e8,nova:0xffce65}[s.tool]||0x67e7e8;propColor.color.setHex(c); // visual palette
 }
 function pulse(){flash=performance.now();}
 function resize(){renderer.setSize(innerWidth,innerHeight);camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix()} addEventListener('resize',resize);
 function animate(t){raf=requestAnimationFrame(animate);if(!['match','pause','map'].includes(mode))return;
 core.rotation.y=t*.001;const f=flash?Math.max(0,1-(performance.now()-flash)/140):0;
 prop.position.z=-.8+f*.045;prop.position.y=-.37+(motion?Math.sin(t*.0015)*.008:0);
 camera.position.y=1.8+(motion?Math.sin(t*.001)*.007:0);renderer.render(scene,camera)}
 requestAnimationFrame(animate);
 return {configure,pulse,dispose(){cancelAnimationFrame(raf);removeEventListener('resize',resize);renderer.dispose();renderer.domElement.remove()}}
}
