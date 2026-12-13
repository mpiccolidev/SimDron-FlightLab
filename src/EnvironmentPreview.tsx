import React,{useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
const base=import.meta.env.BASE_URL+'models/';
export default function EnvironmentPreview(){
const host=useRef(null),api=useRef(null),[status,S]=useState('Loading official environment…'),[view,V]=useState('ISO'),[grid,G]=useState(true),[info,I]=useState('');
useEffect(()=>{const el=host.current;if(!el)return;let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true})}catch{S('WebGL unavailable');return}
renderer.setPixelRatio(Math.min(window.devicePixelRatio,2));el.appendChild(renderer.domElement);const scene=new THREE.Scene();scene.background=new THREE.Color(0x20262e);scene.add(new THREE.HemisphereLight(0xffffff,0x666666,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(15,25,10);scene.add(light);
const camera=new THREE.PerspectiveCamera(45,1,.1,250);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;const gridHelper=new THREE.GridHelper(50,50,0x999999,0x555555);gridHelper.position.y=.025;scene.add(gridHelper);let alive=true,frame=0;
function orient(v){const p={ISO:[65,55,65],TOP:[0,85,.01],FRONT:[0,18,80],SIDE:[80,18,0],REAR:[0,18,-80]}[v];camera.position.set(...p);controls.target.set(0,3,0);controls.update()}orient('ISO');api.current={orient,grid:v=>gridHelper.visible=v};
function dispose(o){o.traverse(n=>{n.geometry?.dispose();for(const m of [].concat(n.material||[])){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}})}
new GLTFLoader().loadAsync(base+'environment-v3.glb').then(a=>{if(!alive){dispose(a.scene);return}scene.add(a.scene);const b=new THREE.Box3().setFromObject(a.scene),s=b.getSize(new THREE.Vector3());S('Official environment loaded');I('Model bounds: '+[s.x,s.y,s.z].map(n=>n.toFixed(2)).join(' × ')+' m (X / Y / Z)')}).catch(()=>{if(alive)S('Environment could not be loaded')});
const ro=new ResizeObserver(()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()});ro.observe(el);function tick(){if(!alive)return;controls.update();renderer.render(scene,camera);frame=requestAnimationFrame(tick)}tick();
return()=>{alive=false;cancelAnimationFrame(frame);ro.disconnect();controls.dispose();dispose(scene);renderer.dispose();renderer.domElement.remove();api.current=null}},[]);
return <section className="panel"><h2>Real Environment</h2><div className="choice">{['ISO','TOP','FRONT','SIDE','REAR'].map(v=><button key={v} className={view===v?'active':''} onClick={()=>{V(v);api.current?.orient(v)}}>{v}</button>)}<button className={grid?'active':''} onClick={()=>{G(!grid);api.current?.grid(!grid)}}>Grid</button></div><div className="model-canvas" ref={host}/><p>{status} · {info}</p><p>Original metric scale · static environment inspection</p><a href={base+'references-v3.csv'} download>Download original reference CSV</a></section>
}