import React,{useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const descriptions={
 Angle:['Self-leveling attitude mode','Attitude reference and self-leveling. Altitude regulation is a separate feature.'],
 Horizon:['Hybrid self-leveling mode','Combines self-leveling with manual rotational freedom. Exact behavior depends on implementation.'],
 Acro:['Manual rotational control mode','No automatic return to level.'],
 'Altitude Hold':['Altitude regulation mode','Maintaining altitude is distinct from attitude stabilization.'],
 Sport:['Performance mode','Meaning varies by manufacturer; no universal definition.']
};
export default function ModeReference({mode,theme}){
 const host=useRef(null),api=useRef(null),[status,S]=useState('Loading model…'),[axes,A]=useState(true);
 useEffect(()=>{const el=host.current;if(!el)return;let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true})}catch{S('WebGL unavailable');return}
 let alive=true,frame=0;const scene=new THREE.Scene();scene.background=new THREE.Color(theme==='light'?0xe7eaed:0x20262e);renderer.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(renderer.domElement);
 const camera=new THREE.PerspectiveCamera(40,1,.01,100);camera.position.set(3,2,3);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=1.5;controls.maxDistance=8;
 scene.add(new THREE.HemisphereLight(0xffffff,0x777777,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(3,5,4);scene.add(light);
 const helper=new THREE.AxesHelper(1.3);scene.add(helper);helper.visible=axes;
 const grid=new THREE.GridHelper(4,8,0x888888,0x666666);grid.position.y=-.6;scene.add(grid);
 function dispose(o){o.traverse(n=>{n.geometry?.dispose();for(const m of [].concat(n.material||[])){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}})}
 S('Loading model…');new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'models/drone-fpv-lp-v2.glb').then(a=>{if(!alive){dispose(a.scene);return}const b=new THREE.Box3().setFromObject(a.scene),size=b.getSize(new THREE.Vector3()),center=b.getCenter(new THREE.Vector3());const root=new THREE.Group();root.add(a.scene);a.scene.position.sub(center);root.scale.setScalar(2/Math.max(size.x,size.y,size.z,.001));scene.add(root);S('Real Environment model · loaded')}).catch(()=>{if(alive)S('Model unavailable')});
 const ro=new ResizeObserver(()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()});ro.observe(el);
 api.current={axes:v=>helper.visible=v,reset:()=>{camera.position.set(3,2,3);controls.target.set(0,0,0);controls.update()}};
 function tick(){if(!alive)return;controls.update();renderer.render(scene,camera);frame=requestAnimationFrame(tick)}tick();
 return()=>{alive=false;cancelAnimationFrame(frame);ro.disconnect();controls.dispose();dispose(scene);renderer.dispose();renderer.domElement.remove();api.current=null}
 },[theme]);
 const d=descriptions[mode]||['Mode reference','No description available.'];
 return <section className="panel"><h2>Mode reference · 3D</h2><div className="mode-reference"><div><div className="model-canvas fixed-aspect" style={{aspectRatio:'16 / 9'}} ref={host} aria-label="Orbitable static model from Real Environment"/><div className="tools"><button onClick={()=>api.current?.reset()}>Reset view</button><button aria-pressed={axes} className={axes?'active':''} onClick={()=>{A(!axes);api.current?.axes(!axes)}}>Axes</button></div><small role="status">{status}</small></div><div><h3>{mode}</h3><b>{d[0]}</b><p>{d[1]}</p><p>Rotate the view to inspect the model. X, Y and Z indicate scene axes. This is a static educational reference, not a flight simulation.</p></div></div></section>
}
