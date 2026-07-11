import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { Bloom, EffectComposer, Vignette } from '@react-three/postprocessing';
import { useRef } from 'react';
import * as THREE from 'three';
import type { ChartNote } from './types';

const LANE_X=[-4.5,-1.5,1.5,4.5];
const COLORS=['#14d9ff','#14d9ff','#ffad21','#ff3f9d'];
const TRAVEL_TIME=3.2;
const TRAVEL_DISTANCE=18.6;
const NOTE_SPEED=TRAVEL_DISTANCE/TRAVEL_TIME;
const JUDGE_Z=-1.4;
const EMPTY_HOLDS=new Set<number>();
function MovingNote({note,time,active}:{note:ChartNote;time:number;active:boolean}) {
  const group=useRef<THREE.Group>(null); const delta=note.time-time;
  const p=1-delta/TRAVEL_TIME; const z=-20+p*TRAVEL_DISTANCE;
  const exitTime=(note.type==='hold'?(note.duration??0):0)+1.05;
  const visible=delta<TRAVEL_TIME+.2 && delta>-exitTime;
  useFrame(()=>{if(group.current){group.current.position.z=z;group.current.visible=visible;}});
  const length=note.type==='hold'?Math.max(.7,(note.duration??1)*NOTE_SPEED):.42;
  const consumed=note.type==='hold'&&active?Math.min(length,Math.max(0,(time-note.time)*NOTE_SPEED)):0;
  const remaining=Math.max(0,length-consumed);
  return <group ref={group} position={[LANE_X[note.lane],.18,z]}>
    {note.type==='hold'?<>{remaining>.01?<mesh position={[0,.02,-consumed-remaining/2]}><boxGeometry args={[2.25,.07,remaining]}/><meshStandardMaterial color={COLORS[note.lane]} emissive={COLORS[note.lane]} emissiveIntensity={1.35} transparent opacity={.62}/></mesh>:null}{consumed>.01?<mesh position={[0,.018,-consumed/2]}><boxGeometry args={[2.25,.065,consumed]}/><meshStandardMaterial color="#26313b" emissive={COLORS[note.lane]} emissiveIntensity={.22} transparent opacity={.72}/></mesh>:null}<mesh position={[0,.01,-length/2]}><boxGeometry args={[2.55,.025,length+.2]}/><meshBasicMaterial color={COLORS[note.lane]} transparent opacity={.1} blending={THREE.AdditiveBlending} depthWrite={false}/></mesh></>:null}
    <mesh position={[0,-.02,0]}><boxGeometry args={[2.65,.03,.82]}/><meshBasicMaterial color={COLORS[note.lane]} transparent opacity={.2} blending={THREE.AdditiveBlending} depthWrite={false}/></mesh>
    <RoundedBox args={[2.35,.24,.62]} radius={.14} smoothness={4}><meshStandardMaterial color={active?'#d5e2e8':COLORS[note.lane]} emissive={COLORS[note.lane]} emissiveIntensity={active?1.5:1.8} metalness={.28} roughness={.22}/></RoundedBox>
  </group>;
}
function Highway({notes,time,pressed,activeHolds}:{notes:ChartNote[];time:number;pressed:Set<number>;activeHolds:Set<number>}) {
 return <>
  <ambientLight intensity={.65}/><directionalLight position={[0,5,2]} intensity={2}/>
  <group rotation={[-.06,0,0]}>
   <mesh position={[0,-.05,-9]}><boxGeometry args={[12.8,.12,30]}/><meshStandardMaterial color="#07111d" metalness={.42} roughness={.58} transparent opacity={.38} depthWrite={false}/></mesh>
   {[-6,-3,0,3,6].map(x=><group key={x}><mesh position={[x,.03,-9]}><boxGeometry args={[.045,.025,30]}/><meshBasicMaterial color="#7d91aa" transparent opacity={.72}/></mesh><mesh position={[x,.025,-9]}><boxGeometry args={[.16,.015,30]}/><meshBasicMaterial color="#32dfff" transparent opacity={.16} blending={THREE.AdditiveBlending} depthWrite={false}/></mesh></group>)}
   {LANE_X.map((x,i)=><mesh key={x} position={[x,.04,-.7]}><boxGeometry args={[2.86,.04,1.3]}/><meshBasicMaterial color={COLORS[i]} transparent opacity={pressed.has(i)?.62:.13} blending={THREE.AdditiveBlending}/></mesh>)}
   <mesh position={[0,.11,JUDGE_Z]}><boxGeometry args={[13.2,.055,.08]}/><meshBasicMaterial color="#effcff"/></mesh>
   <mesh position={[0,.09,JUDGE_Z]}><boxGeometry args={[13.8,.025,.28]}/><meshBasicMaterial color="#5ce9ff" transparent opacity={.2} blending={THREE.AdditiveBlending} depthWrite={false}/></mesh>
   {notes.map((n,i)=><MovingNote key={i} note={n} time={time} active={activeHolds.has(i)||(n.type==='hold'&&pressed.has(n.lane)&&time>=n.time&&time<=n.time+(n.duration??0))}/>)}
  </group>
 </>;
}
export default function GameScene({activeHolds=EMPTY_HOLDS,...props}:{notes:ChartNote[];time:number;pressed:Set<number>;activeHolds?:Set<number>}) { return <Canvas camera={{position:[0,5.2,7.2],fov:48}} onCreated={({camera})=>camera.lookAt(0,0,-7)} dpr={[1,1.5]} gl={{antialias:true,alpha:true}}><Highway {...props} activeHolds={activeHolds}/><EffectComposer multisampling={0}><Bloom intensity={.72} luminanceThreshold={.62} luminanceSmoothing={.25} mipmapBlur/><Vignette eskil={false} offset={.18} darkness={.62}/></EffectComposer></Canvas>; }
