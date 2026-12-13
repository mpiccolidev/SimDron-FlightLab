import React,{useEffect,useRef,useState} from 'react';
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
export default function ParallaxPreview(){
 const host=useRef(null),api=useRef(null),[status,S]=useState('Loading Parallax…'),[ratio,R]=useState('16:9');
 useEffect(()=>{const el=host.current;if(!el)return;let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true})}catch{S('WebGL unavailable');return}renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.outputColorSpace=THREE.SRGBColorSpace;el.appendChild(renderer.domElement);
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x607483);scene.add(new THREE.AmbientLight(0xffffff,2));const camera=new THREE.PerspectiveCamera(48,1,.01,100);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;
 function reset(){camera.position.set(0,.28,2.35);controls.target.set(0,.18,0);controls.update()}reset();api.current={reset};let alive=true,id=0;
 function dispose(o){o.traverse(n=>{n.geometry?.dispose();for(const m of [].concat(n.material||[])){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}})}
 new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'models/parallax.glb').then(g=>{if(!alive){dispose(g.scene);return}scene.add(g.scene);S('Original Parallax GLB loaded · 5 layers')}).catch(()=>{if(alive)S('Parallax GLB could not be loaded')});
 const ro=new ResizeObserver(()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()});ro.observe(el);
 function tick(){controls.update();renderer.render(scene,camera);id=requestAnimationFrame(tick)}tick();return()=>{alive=false;cancelAnimationFrame(id);ro.disconnect();controls.dispose();dispose(scene);renderer.dispose();renderer.domElement.remove();api.current=null}},[]);
 return <section className="panel"><h2>Parallax · 3D asset preview</h2><div className="viewer-layout"><aside className="viewer-rail"><button onClick={()=>api.current?.reset()}>Reset</button></aside><div className="viewer-center"><div ref={host} className="model-canvas fixed-aspect" style={{aspectRatio:ratio==='16:9'?'16 / 9':'4 / 3'}}/></div><aside className="viewer-rail">{['16:9','4:3'].map(v=><button key={v} className={v===ratio?'active':''} onClick={()=>R(v)}>{v}</button>)}</aside></div><p>{status}</p><p>Orbit and zoom to inspect the artwork. This viewer has no calibrated drone optics or connection to a gimbal.</p></section>
}