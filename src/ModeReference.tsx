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
const slides=[
 {name:'Orientation',text:'Inspect the body axes and the reference direction.',vector:[0,1,0]},
 {name:'Weight',text:'Gravity is represented by a downward arrow in world coordinates.',vector:[0,-1,0]},
 {name:'Reference',text:'The vertical reference is distinct from the orientation of an object.',vector:[0,1,0]}
];
export default function ModeReference({mode,theme}){
 const host=useRef(null),api=useRef(null),[status,S]=useState('Loading model…'),[axes,A]=useState(true),[playing,P]=useState(false),[step,T]=useState(0),[loop,L]=useState(false),[speed,V]=useState(1),[vectors,B]=useState(true);const playback=useRef({playing:false,step:0,loop:false,speed:1,vectors:true});useEffect(()=>{playback.current={playing,step,loop,speed,vectors};api.current?.show(step,vectors)},[playing,step,loop,speed,vectors]);useEffect(()=>{P(false);T(0)},[mode]);useEffect(()=>{if(!playing)return;const id=setInterval(()=>{T(n=>{if(n<slides.length-1)return n+1;if(loop)return 0;return n})},2400/speed);return()=>clearInterval(id)},[playing,loop,speed]);useEffect(()=>{if(step===slides.length-1&&!loop&&playing){const id=setTimeout(()=>P(false),2400/speed);return()=>clearTimeout(id)}},[step,loop,playing,speed]);
 useEffect(()=>{const el=host.current;if(!el)return;let renderer;try{renderer=new THREE.WebGLRenderer({antialias:true})}catch{S('WebGL unavailable');return}
 let alive=true,frame=0;const scene=new THREE.Scene();scene.background=new THREE.Color(theme==='light'?0xe7eaed:0x20262e);renderer.setPixelRatio(Math.min(devicePixelRatio,2));el.appendChild(renderer.domElement);
 const camera=new THREE.PerspectiveCamera(40,1,.01,100);camera.position.set(3,2,3);const controls=new OrbitControls(camera,renderer.domElement);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=1.5;controls.maxDistance=8;
 scene.add(new THREE.HemisphereLight(0xffffff,0x777777,2));const light=new THREE.DirectionalLight(0xffffff,2);light.position.set(3,5,4);scene.add(light);
 const helper=new THREE.AxesHelper(1.3);scene.add(helper);helper.visible=axes;const arrow=new THREE.ArrowHelper(new THREE.Vector3(0,1,0),new THREE.Vector3(0,0,0),1.3,0xffc800,.22,.14);scene.add(arrow);const show=(i,v)=>{arrow.visible=v;arrow.setDirection(new THREE.Vector3(...slides[i].vector));arrow.setColor(slides[i].name==='Weight'?0xe45d55:0xffa000)};show(playback.current.step,playback.current.vectors);
 const grid=new THREE.GridHelper(4,8,0x888888,0x666666);grid.position.y=-.6;scene.add(grid);
 function dispose(o){o.traverse(n=>{n.geometry?.dispose();for(const m of [].concat(n.material||[])){for(const v of Object.values(m))if(v?.isTexture)v.dispose();m.dispose()}})}
 S('Loading model…');new GLTFLoader().loadAsync(import.meta.env.BASE_URL+'models/drone-fpv-lp-v2.glb').then(a=>{if(!alive){dispose(a.scene);return}const b=new THREE.Box3().setFromObject(a.scene),size=b.getSize(new THREE.Vector3()),center=b.getCenter(new THREE.Vector3());const root=new THREE.Group();root.add(a.scene);a.scene.position.sub(center);root.scale.setScalar(2/Math.max(size.x,size.y,size.z,.001));scene.add(root);S('Real Environment model · loaded')}).catch(()=>{if(alive)S('Model unavailable')});
 const ro=new ResizeObserver(()=>{const w=Math.max(1,el.clientWidth),h=Math.max(1,el.clientHeight);renderer.setSize(w,h);camera.aspect=w/h;camera.updateProjectionMatrix()});ro.observe(el);
 api.current={show,axes:v=>helper.visible=v,reset:()=>{camera.position.set(3,2,3);controls.target.set(0,0,0);controls.update()}};
 function tick(){if(!alive)return;controls.update();renderer.render(scene,camera);frame=requestAnimationFrame(tick)}tick();
 return()=>{alive=false;cancelAnimationFrame(frame);ro.disconnect();controls.dispose();dispose(scene);renderer.dispose();renderer.domElement.remove();api.current=null}
 },[theme]);
 const d=descriptions[mode]||['Mode reference','No description available.'];
 return <section className="panel"><h2>Mode reference · 3D</h2><div className="mode-reference"><div><div className="model-canvas fixed-aspect" style={{aspectRatio:'16 / 9'}} ref={host} aria-label="Orbitable model and conceptual reference arrows"/><div className="tools"><button onClick={()=>api.current?.reset()}>Reset view</button><button aria-pressed={axes} className={axes?'active':''} onClick={()=>{A(!axes);api.current?.axes(!axes)}}>Axes</button></div><small role="status">{status}</small><div className="tools"><button onClick={()=>{if(!playing&&step===slides.length-1)T(0);P(!playing)}}>{playing?'Pause':'Play'}</button><button onClick={()=>{P(false);T(0)}}>Reset</button><button onClick={()=>{P(false);T(n=>Math.min(slides.length-1,n+1))}} disabled={step===slides.length-1}>Next</button><button aria-pressed={loop} className={loop?'active':''} onClick={()=>L(!loop)}>Loop</button><select aria-label="Playback speed" value={speed} onChange={e=>V(+e.target.value)}>{[.5,1,2].map(n=><option key={n} value={n}>{n}x</option>)}</select><button aria-pressed={vectors} className={vectors?'active':''} onClick={()=>B(!vectors)}>Vectors</button></div></div><div><h3>{mode}</h3><b>{d[0]}</b><p>{d[1]}</p><div className="choice">{slides.map((s,i)=><button key={s.name} className={step===i?'active':''} onClick={()=>{P(false);T(i)}}>{i+1} · {s.name}</button>)}</div><h3>{slides[step].name}</h3><p>{slides[step].text}</p><svg viewBox="0 0 320 110" role="img" aria-label="Conceptual vector components, not telemetry"><path d="M40 55H310" stroke="var(--edge)"/>{slides[step].vector.map((v,i)=><g key={i}><text x={70+i*100} y="103" textAnchor="middle" fill="var(--muted)" fontSize="12">{['X','Y','Z'][i]}</text><rect x={55+i*100} y={v>0?15:55} width="30" height={Math.abs(v)*40} fill={v<0?'#e45d55':'var(--accent)'}/></g>)}</svg><small>Unit direction components · illustrative, no measured force or flight telemetry.</small><p>Playback steps illustrate general reference vectors; the model stays stationary. No mode-specific dynamics or parameter coupling.</p></div></div></section>
}
