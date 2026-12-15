"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, ContactShadows } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/* ---------- palette & constants ---------- */
const WALL = "#bdb9b6";
const WALL_DARK = "#8f8a88";
const GOLD = "#d9a441";
const DARK = "#2b2b2e";
const GLASS = "#ffd99a";
const GREEN = "#3f7d3a";
const FLOOR_H = 1;

const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const easeOutBack = (t: number) => {
  const c1 = 1.4;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

/* ---------- animation wrapper: drops a piece in after `delay` seconds ---------- */
type StartRef = React.MutableRefObject<number>;

function Piece({
  delay,
  from = 7,
  grow = false,
  start,
  children,
}: {
  delay: number;
  from?: number;
  grow?: boolean;
  start: StartRef;
  children: React.ReactNode;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame(() => {
    const g = ref.current;
    if (!g) return;
    const elapsed = (performance.now() - start.current) / 1000 - delay;
    const t = THREE.MathUtils.clamp(elapsed / 1.1, 0, 1);
    g.visible = t > 0;
    if (grow) {
      const s = Math.max(0.001, easeOutBack(t));
      g.scale.setScalar(s);
    } else {
      const e = easeOutCubic(t);
      g.position.y = (1 - e) * from;
      g.scale.setScalar(0.9 + 0.1 * e);
    }
  });
  return <group ref={ref}>{children}</group>;
}

/* ---------- small building parts ---------- */
function Box({
  pos,
  size,
  color,
  emissive,
  rough = 0.85,
}: {
  pos: [number, number, number];
  size: [number, number, number];
  color: string;
  emissive?: string;
  rough?: number;
}) {
  return (
    <mesh position={pos} castShadow receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial
        color={color}
        roughness={rough}
        emissive={emissive ?? "#000000"}
        emissiveIntensity={emissive ? 0.9 : 0}
      />
    </mesh>
  );
}

function Balcony({ z, x }: { z: number; x: number }) {
  const W = 1.15, H = 0.86, T = 0.12, D = 0.42;
  return (
    <group position={[x, FLOOR_H / 2, z]}>
      <Box pos={[0, H / 2 - T / 2, D / 2]} size={[W, T, D]} color={GOLD} />
      <Box pos={[0, -H / 2 + T / 2, D / 2]} size={[W, T, D]} color={GOLD} />
      <Box pos={[-W / 2 + T / 2, 0, D / 2]} size={[T, H, D]} color={GOLD} />
      <Box pos={[W / 2 - T / 2, 0, D / 2]} size={[T, H, D]} color={GOLD} />
      <Box pos={[0, 0, 0.03]} size={[W - 2 * T, H - 2 * T, 0.05]} color={DARK} />
      <Box pos={[0, 0.04, 0.07]} size={[W - 0.42, H - 0.38, 0.02]} color={GLASS} emissive={GLASS} />
      <Box pos={[0, -H / 2 + T + 0.12, D - 0.06]} size={[W - 2 * T, 0.22, 0.02]} color={DARK} />
    </group>
  );
}

function Floor({ w, d, flip }: { w: number; d: number; flip: boolean }) {
  const sign = flip ? -1 : 1;
  const zFront = d / 2;
  return (
    <>
      {/* main wall volume */}
      <Box pos={[0, FLOOR_H / 2, 0]} size={[w, FLOOR_H * 0.96, d]} color={WALL} />
      {/* slab line */}
      <Box pos={[0, 0.02, 0]} size={[w + 0.06, 0.05, d + 0.06]} color={WALL_DARK} />
      {/* gold balcony frame */}
      <Balcony x={sign * (w / 4)} z={zFront} />
      {/* plain windows on the other half */}
      <Box
        pos={[-sign * (w / 4), FLOOR_H / 2 + 0.05, zFront + 0.015]}
        size={[0.55, 0.5, 0.04]}
        color={GLASS}
        emissive={GLASS}
      />
      {/* side windows */}
      <Box pos={[w / 2 + 0.015, FLOOR_H / 2 + 0.05, 0]} size={[0.04, 0.5, 0.5]} color={GLASS} emissive={GLASS} />
    </>
  );
}

function RoofGreen({ w, d, y }: { w: number; d: number; y: number }) {
  const spots = useMemo(
    () =>
      Array.from({ length: 5 }, (_, i) => ({
        x: (Math.sin(i * 12.9898) * 0.5) * (w - 0.6),
        z: (Math.cos(i * 78.233) * 0.5) * (d - 0.6),
        r: 0.28 + ((i * 37) % 10) / 40,
      })),
    [w, d]
  );
  return (
    <group position={[0, y, 0]}>
      {spots.map((s, i) => (
        <mesh key={i} position={[s.x, s.r, s.z]} castShadow>
          <icosahedronGeometry args={[s.r, 1]} />
          <meshStandardMaterial color={GREEN} roughness={1} flatShading />
        </mesh>
      ))}
    </group>
  );
}

function Block({
  x,
  z = 0,
  w,
  d,
  floors,
  delay,
  start,
  flip = false,
}: {
  x: number;
  z?: number;
  w: number;
  d: number;
  floors: number;
  delay: number;
  start: StartRef;
  flip?: boolean;
}) {
  return (
    <group position={[x, 0, z]}>
      {Array.from({ length: floors }, (_, i) => (
        <group key={i} position={[0, i * FLOOR_H, 0]}>
          <Piece delay={delay + i * 0.35} start={start}>
            <Floor w={w} d={d} flip={flip ? i % 2 === 0 : i % 2 === 1} />
          </Piece>
        </group>
      ))}
      <group position={[0, floors * FLOOR_H, 0]}>
        <Piece delay={delay + floors * 0.35 + 0.2} grow start={start}>
          <RoofGreen w={w} d={d} y={0} />
        </Piece>
      </group>
    </group>
  );
}

/* tall golden fin tower between blocks */
function Fins({ x, start, delay }: { x: number; start: StartRef; delay: number }) {
  return (
    <group position={[x, 0, 0]}>
      {Array.from({ length: 6 }, (_, i) => (
        <group key={i} position={[0, i * FLOOR_H, 0]}>
          <Piece delay={delay + i * 0.3} start={start}>
            {[-0.45, -0.15, 0.15, 0.45].map((fx) => (
              <Box key={fx} pos={[fx, FLOOR_H / 2, 1.0]} size={[0.07, FLOOR_H * 0.96, 0.35]} color={GOLD} />
            ))}
            <Box pos={[0, FLOOR_H / 2, 0]} size={[1.2, FLOOR_H * 0.96, 2]} color={WALL_DARK} />
          </Piece>
        </group>
      ))}
    </group>
  );
}

function Ground({ start }: { start: StartRef }) {
  return (
    <Piece delay={0} from={0} start={start}>
      <mesh rotation-x={-Math.PI / 2} position={[1, -0.01, 1]} receiveShadow>
        <planeGeometry args={[40, 30]} />
        <meshStandardMaterial color="#2c4a2a" roughness={1} />
      </mesh>
      {/* paved driveway */}
      <mesh rotation-x={-Math.PI / 2} position={[1, 0.005, 4.6]} receiveShadow>
        <planeGeometry args={[18, 2]} />
        <meshStandardMaterial color="#8d8b88" roughness={0.9} />
      </mesh>
      {/* hedge */}
      <Box pos={[1, 0.2, 3.2]} size={[14, 0.4, 0.5]} color="#2f6a2f" rough={1} />
    </Piece>
  );
}

function Trees() {
  const trees: [number, number, number][] = [
    [-6.5, 0, 2.5],
    [-7.5, 0, -1],
    [8.5, 0, 2],
    [9.5, 0, -2],
    [-4.5, 0, 4],
    [6.5, 0, 4.2],
  ];
  return (
    <>
      {trees.map(([x, , z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0, 0.7, 0]} castShadow>
            <cylinderGeometry args={[0.08, 0.12, 1.4, 6]} />
            <meshStandardMaterial color="#5b3a22" />
          </mesh>
          <mesh position={[0, 1.9, 0]} castShadow>
            <icosahedronGeometry args={[0.9 + (i % 3) * 0.15, 1]} />
            <meshStandardMaterial color={i % 2 ? "#4c8a3f" : "#3b7a3a"} flatShading roughness={1} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Scene({ start }: { start: StartRef }) {
  return (
    <>
      <hemisphereLight args={["#ffe2b0", "#2c4a2a", 0.7]} />
      <directionalLight
        position={[10, 8, 6]}
        intensity={2.2}
        color="#ffd29a"
        castShadow
        shadow-mapSize={[2048, 2048]}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={15}
        shadow-camera-bottom={-15}
      />
      <group position={[-1, 0, 0]}>
        <Ground start={start} />
        <Block x={-2.2} w={3} d={2.2} floors={5} delay={0.5} start={start} />
        <Block x={1.3} w={2.7} d={2.2} floors={5} delay={1.4} start={start} flip />
        <Fins x={3.9} start={start} delay={2.2} />
        <Block x={5.6} w={2.4} d={2} floors={4} delay={2.8} start={start} />
        <Trees />
      </group>
      <ContactShadows position={[0, 0, 0]} opacity={0.35} scale={30} blur={2.5} far={6} />
      <OrbitControls
        target={[1.5, 2.4, 0]}
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.6}
        minPolarAngle={Math.PI / 3.2}
        maxPolarAngle={Math.PI / 2.1}
        minAzimuthAngle={-Math.PI / 3}
        maxAzimuthAngle={Math.PI / 3}
      />
    </>
  );
}

/* autoRotate in OrbitControls ping-pongs only when angles are limited;
   it reverses at the azimuth limits, giving a gentle sweep. */

export default function BuildingScene({ runKey }: { runKey: number }) {
  const start = useRef<number>(0);

  useEffect(() => {
    start.current = performance.now();
  }, [runKey]);

  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ position: [10, 5.5, 11], fov: 32 }}
      gl={{ alpha: true, antialias: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.setClearColor(0x000000, 0);
      }}
    >
      <Scene start={start} />
    </Canvas>
  );
}
