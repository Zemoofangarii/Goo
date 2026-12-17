"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";

/** Seeded RNG so server/client and re-renders agree. */
function rng(seed: number) {
  return () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
}

function makeWindowTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 128;
  const g = c.getContext("2d")!;
  g.fillStyle = "#000";
  g.fillRect(0, 0, 64, 128);
  const r = rng(7);
  for (let y = 4; y < 128; y += 8) {
    for (let x = 4; x < 64; x += 8) {
      if (r() > 0.45) {
        g.fillStyle = r() > 0.85 ? "#ffffff" : "#ffd58a";
        g.fillRect(x, y, 4, 4);
      }
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.colorSpace = THREE.SRGBColorSpace;
  t.magFilter = THREE.NearestFilter;
  return t;
}

type TowerData = { x: number; z: number; w: number; d: number; h: number };

function City({ dark }: { dark: boolean }) {
  const group = useRef<THREE.Group>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const light = useRef<THREE.PointLight>(null);
  const { size } = useThree();

  useEffect(() => {
    const move = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);

  const towers = useMemo<TowerData[]>(() => {
    const r = rng(42);
    const list: TowerData[] = [];
    for (let gx = -5; gx <= 5; gx++) {
      for (let gz = -5; gz <= 5; gz++) {
        if (r() < 0.38) continue;
        const dist = Math.hypot(gx, gz);
        const h = 0.8 + r() * 3.2 + Math.max(0, 3.5 - dist) * 0.9;
        list.push({
          x: gx * 1.5 + (r() - 0.5) * 0.4,
          z: gz * 1.5 + (r() - 0.5) * 0.4,
          w: 0.7 + r() * 0.4,
          d: 0.7 + r() * 0.4,
          h,
        });
      }
    }
    return list;
  }, []);

  const tex = useMemo(() => makeWindowTexture(), []);
  const materials = useMemo(
    () =>
      towers.map((t) => {
        const m = tex.clone();
        m.repeat.set(Math.max(1, Math.round(t.w * 1.4)), Math.max(1, Math.round(t.h * 1.6)));
        m.needsUpdate = true;
        return m;
      }),
    [towers, tex],
  );

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    g.rotation.y += dt * 0.06;
    const tx = pointer.current.y * 0.12;
    const tz = pointer.current.x * 0.12;
    g.rotation.x += (tx - g.rotation.x) * 0.04;
    g.rotation.z += (-tz - g.rotation.z) * 0.04;
    if (light.current) {
      const t = state.clock.elapsedTime * 0.5;
      light.current.position.set(Math.cos(t) * 6, 5, Math.sin(t) * 6);
    }
  });

  const wide = size.width > 900;
  const towerColor = dark ? "#1b1814" : "#cfc4b1";

  return (
    <>
      <pointLight ref={light} intensity={dark ? 90 : 60} color="#ffcf80" distance={22} />
      <group ref={group} position={[wide ? 4.2 : 0, -1.4, 0]} scale={wide ? 0.95 : 0.7}>
        {towers.map((t, i) => (
          <mesh key={i} position={[t.x, t.h / 2, t.z]}>
            <boxGeometry args={[t.w, t.h, t.d]} />
            <meshStandardMaterial
              color={towerColor}
              roughness={0.55}
              metalness={0.35}
              emissive="#ffb347"
              emissiveMap={materials[i]}
              emissiveIntensity={dark ? 1.6 : 0.5}
            />
          </mesh>
        ))}
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]}>
          <circleGeometry args={[11, 64]} />
          <meshStandardMaterial color={dark ? "#100e0c" : "#e6dccb"} roughness={0.9} />
        </mesh>
        <gridHelper args={[22, 44, dark ? "#3a3126" : "#c8b99f", dark ? "#241f19" : "#d9ccb5"]} position={[0, 0.001, 0]} />
      </group>
    </>
  );
}

function Dust({ dark }: { dark: boolean }) {
  const ref = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const r = rng(99);
    const a = new Float32Array(240 * 3);
    for (let i = 0; i < 240; i++) {
      a[i * 3] = (r() - 0.5) * 22;
      a[i * 3 + 1] = r() * 9;
      a[i * 3 + 2] = (r() - 0.5) * 22;
    }
    return a;
  }, []);
  useFrame((_, dt) => {
    if (ref.current) ref.current.rotation.y += dt * 0.02;
  });
  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color={dark ? "#f3d49a" : "#b5832e"} transparent opacity={0.7} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function Hero3D() {
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const fog = dark ? "#0b0a09" : "#f5f1ea";

  return (
    <Canvas
      camera={{ position: [0, 7, 18], fov: 38 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden
    >
      <fog attach="fog" args={[fog, 14, 34]} />
      <ambientLight intensity={dark ? 0.35 : 1.1} />
      <directionalLight position={[6, 9, 4]} intensity={dark ? 0.6 : 1.4} color={dark ? "#9fb4ff" : "#fff1d6"} />
      <City dark={dark} />
      <Dust dark={dark} />
    </Canvas>
  );
}
