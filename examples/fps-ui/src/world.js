import * as THREE from 'three';
// Use the same original arena art on a Three.js plane so the UI composition
// is identical when WebGL is present or the CSS fallback is used.
export function makeWorld(root,url){
 const renderer=new THREE.WebGLRenderer({antialias:false,alpha:false,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-1,1,1,-1,0,10);camera.position.z=2;
 const mat=new THREE.MeshBasicMaterial({color:0xffffff}),plane=new THREE.Mesh(new THREE.PlaneGeometry(2,2),mat);scene.add(plane);
 root.append(renderer.domElement);
 let current='lobby',ready=false,ratio=16/9,motion=true;
 function resize(){renderer.setSize(innerWidth,innerHeight);const aspect=innerWidth/innerHeight;plane.scale.set(Math.max(1,ratio/aspect),Math.max(1,aspect/ratio),1);if(ready)renderer.render(scene,camera)}
 const loader=new THREE.TextureLoader();
 loader.load(url,t=>{t.colorSpace=THREE.SRGBColorSpace;mat.map=t;mat.needsUpdate=true;ratio=t.image.width/t.image.height;ready=true;resize();setScreen(current)});
 function setScreen(screen){current=screen;root.classList.toggle('visible',ready&&['match','scoreboard','pause'].includes(screen));if(ready)renderer.render(scene,camera)}
 addEventListener('resize',resize);resize();
 return {setScreen,dispose(){removeEventListener('resize',resize);renderer.dispose();renderer.domElement.remove();mat.map?.dispose();mat.dispose();plane.geometry.dispose()}}
}
