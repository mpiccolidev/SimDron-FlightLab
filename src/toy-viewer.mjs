// Decorative 3D viewer manipulation. No forces, flight equations, vehicle or hardware control.
export function createToyPose(){return {x:0,y:.35,z:0}}
const clamp=(v,min,max)=>Math.min(max,Math.max(min,v));
export function moveToyPose(p,input,delta){
 const t=Number.isFinite(delta)?clamp(delta,0,.05):0;
 const key=n=>Number.isFinite(n)?clamp(n,-1,1):0;
 return {x:clamp(p.x+key(input.x)*t*2,-25,25),y:clamp(p.y+key(input.y)*t*2,.35,15),z:clamp(p.z+key(input.z)*t*2,-25,25)};
}

// Axis signs based on the user's visual check of this specific asset.
export function visualKeys(held){
 return {x:Number(held.has('KeyA'))-Number(held.has('KeyD')),z:Number(held.has('KeyW'))-Number(held.has('KeyS')),y:Number(held.has('KeyE'))-Number(held.has('KeyQ'))};
}

// Manual mesh inspection only, not a flight attitude state.
export function inspectionRotation(degrees){const rad=v=>Number.isFinite(v)?clamp(v,-180,180)*Math.PI/180:0;return {x:rad(degrees?.x),y:rad(degrees?.y),z:rad(degrees?.z)}}

// Standard gamepad as a generic object-inspection input, not a flight-stick mapping.
export function visualGamepad(active){
 const axis=i=>{const v=active?.mapping==='standard'?active.axes?.[i]:0;return Number.isFinite(v)&&Math.abs(v)>=.15?clamp(v,-1,1):0};
 return {x:-axis(2),z:-axis(3),y:-axis(1)};
}

// Purely decorative mesh animation; does not change the object's scene coordinates.
export function visualDecoration(pose,input,seconds){
 const unit=v=>Number.isFinite(v)?clamp(v,-1,1):0;
 const t=Number.isFinite(seconds)?seconds:0;
 const airborne=pose.y>.35;
 const clearance=clamp((pose.y-.35)/.2,0,1);
 return {bob:airborne?.018*clearance*Math.sin(t*3):0,x:airborne?.12*unit(input.z):0,z:airborne?-.12*unit(input.x):0};
}

// Display-only interpolation, unrelated to input, aircraft state or physical parameters.
export function blendDecoration(current,target,delta){
 const t=Number.isFinite(delta)?clamp(delta,0,.1):0;
 const a=1-Math.exp(-12*t);
 return {bob:target.bob,x:current.x+(target.x-current.x)*a,z:current.z+(target.z-current.z)*a};
}

// Last displayed object coordinates, shared between inspection tabs in this browser session.
let lastVisualPose=createToyPose();
export function readVisualPose(){return {...lastVisualPose}}
export function saveVisualPose(pose){lastVisualPose={x:pose.x,y:pose.y,z:pose.z}}

// Independent display controls for the object inspector. No flight-control coupling.
export function inspectPad(active){
 const axis=i=>{const n=active?.mapping==='standard'?active.axes?.[i]:0;return Number.isFinite(n)?clamp(n,-1,1):0};
 const x=axis(0),y=axis(1);
 return {turn:Math.abs(x)>=.15?x:0,upperPercent:Math.round(100*Math.max(0,-y))};
}
let lastVisualRotation={x:0,y:0,z:0};
export function readVisualRotation(){return {...lastVisualRotation}}
export function saveVisualRotation(r){lastVisualRotation={x:r.x,y:r.y,z:r.z}}
