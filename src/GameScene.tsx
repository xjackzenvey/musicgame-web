import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import { useRef } from 'react';
import * as THREE from 'three';
import type { ChartNote } from './types';

const LANE_X=[-2.25,-.75,.75,2.25];
const COLORS=['#14d9ff','#14d9ff','#ffad21','#ff3f9d'];
function MovingNote({note,time}:{note:ChartNote;time:number}) {
  const group=useRef<THREE.Group>(null); const travel=3.2; const delta=note.time-time;
  const p=1-delta/travel; const z=-20+p*17.6; const visible=delta< travel+.2 && delta>-.22;
  useFrame(()=>{if(group.current){group.current.position.z=z;group.current.visible=visible;}});
  const length=note.type==='hold'?Math.max(.7,(note.duration??1)*2.8):.42;
  return <group ref={group} position={[LANE_X[note.lane],.18,z]}>
    {note.type==='hold'?<mesh position={[0,.02,-length/2]}><boxGeometry args={[1.18,.07,length]}/><meshStandardMaterial color={COLORS[note.lane]} emissive={COLORS[note.lane]} emissiveIntensity={1.8} transparent opacity={.62}/></mesh>:null}
    <RoundedBox args={[1.2,.22,.54]} radius={.12} smoothness={4}><meshStandardMaterial color={COLORS[note.lane]} emissive={COLORS[note.lane]} emissiveIntensity={2.4} metalness={.35} roughness={.25}/></RoundedBox>
  </group>;
}
function Highway({notes,time,pressed}:{notes:ChartNote[];time:number;pressed:Set<number>}) {
 return <>
  <ambientLight intensity={.65}/><directionalLight position={[0,5,2]} intensity={2}/>
  <group rotation={[-.06,0,0]}>
   <mesh position={[0,-.05,-9]}><boxGeometry args={[6.4,.12,30]}/><meshStandardMaterial color="#070d16" metalness={.55} roughness={.62}/></mesh>
   {[-3,-1.5,0,1.5,3].map(x=><mesh key={x} position={[x,.03,-9]}><boxGeometry args={[.035,.025,30]}/><meshBasicMaterial color="#63758f" transparent opacity={.65}/></mesh>)}
   {LANE_X.map((x,i)=><mesh key={x} position={[x,.04,-.7]}><boxGeometry args={[1.42,.04,1.3]}/><meshBasicMaterial color={COLORS[i]} transparent opacity={pressed.has(i)?.55:.12}/></mesh>)}
   <mesh position={[0,.11,-1.4]}><boxGeometry args={[6.7,.055,.065]}/><meshBasicMaterial color="#e7f7ff"/></mesh>
   {notes.map((n,i)=><MovingNote key={i} note={n} time={time}/>)}
  </group>
 </>;
}
export default function GameScene(props:{notes:ChartNote[];time:number;pressed:Set<number>}) { return <Canvas camera={{position:[0,5.2,7.2],fov:48}} onCreated={({camera})=>camera.lookAt(0,0,-7)} dpr={[1,1.5]} gl={{antialias:true,alpha:true}}><Highway {...props}/></Canvas>; }
