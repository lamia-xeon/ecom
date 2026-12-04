"use client";
import { Canvas, useFrame, useThree, type ThreeElements } from "@react-three/fiber";
import { ContactShadows, Environment, Float, Lightformer } from "@react-three/drei";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

/** Lathe profile for a shouldered serum bottle (x = radius, y = height). */
function bottleProfile() {
  const pts: [number, number][] = [
    [0, 0], [0.62, 0], [0.7, 0.06], [0.72, 0.2], [0.72, 1.55], [0.68, 1.7], [0.5, 1.84], [0.3, 1.9], [0.27, 2.0], [0, 2.0],
  ];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

function jarProfile() {
  const pts: [number, number][] = [[0, 0], [0.88, 0], [0.96, 0.08], [0.98, 0.25], [0.98, 0.72], [0.9, 0.78], [0, 0.78]];
  return pts.map(([x, y]) => new THREE.Vector2(x, y));
}

function useLabelTexture(lines: { brand: string; name: string; size: string }, bg: string, ink: string) {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = 1024;
    c.height = 512;
    const g = c.getContext("2d")!;
    g.fillStyle = bg;
    g.fillRect(0, 0, c.width, c.height);
    g.fillStyle = ink;
    g.textAlign = "center";
    // Only the front third of the cylinder is visible; centre the label on u = 0.25.
    const cx = c.width * 0.25;
    g.font = "500 30px ui-monospace, monospace";
    g.globalAlpha = 0.8;
    g.fillText(lines.brand.split("").join(" "), cx, 150);
    g.globalAlpha = 0.4;
    g.fillRect(cx - 60, 180, 120, 2);
    g.globalAlpha = 1;
    g.font = "italic 400 74px Georgia, serif";
    g.fillText(lines.name, cx, 280);
    g.font = "400 26px ui-monospace, monospace";
    g.globalAlpha = 0.6;
    g.fillText(lines.size, cx, 360);
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }, [lines.brand, lines.name, lines.size, bg, ink]);
}

function SerumBottle(props: ThreeElements["group"]) {
  const lathe = useMemo(() => new THREE.LatheGeometry(bottleProfile(), 96), []);
  const label = useLabelTexture({ brand: "ATELIER SÈVE", name: "Sap Renewal", size: "SERUM · 30 ML" }, "#efeadf", "#2f3b2a");
  return (
    <group {...props}>
      <mesh geometry={lathe} castShadow>
        <meshPhysicalMaterial color="#b9c7a8" roughness={0.08} transmission={0.92} thickness={0.9} ior={1.45} clearcoat={1} attenuationColor="#6f8a5a" attenuationDistance={1.6} />
      </mesh>
      {/* serum inside */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 1.05, 64]} />
        <meshPhysicalMaterial color="#d7b56d" roughness={0.2} transmission={0.6} thickness={1} />
      </mesh>
      {/* wrap label */}
      <mesh position={[0, 0.88, 0]} rotation={[0, -Math.PI * 0.5, 0]}>
        <cylinderGeometry args={[0.735, 0.735, 0.95, 96, 1, true, 0, Math.PI]} />
        <meshStandardMaterial map={label} roughness={0.75} side={THREE.DoubleSide} />
      </mesh>
      {/* collar + bulb */}
      <mesh position={[0, 2.18, 0]} castShadow>
        <cylinderGeometry args={[0.34, 0.34, 0.42, 48]} />
        <meshStandardMaterial color="#1d2b23" roughness={0.35} metalness={0.4} />
      </mesh>
      <mesh position={[0, 2.62, 0]} castShadow>
        <capsuleGeometry args={[0.22, 0.42, 12, 32]} />
        <meshStandardMaterial color="#24231f" roughness={0.7} />
      </mesh>
    </group>
  );
}

function CreamJar(props: ThreeElements["group"]) {
  const lathe = useMemo(() => new THREE.LatheGeometry(jarProfile(), 96), []);
  return (
    <group {...props}>
      <mesh geometry={lathe} castShadow>
        <meshPhysicalMaterial color="#ece4d6" roughness={0.25} clearcoat={0.8} sheen={0.4} />
      </mesh>
      <mesh position={[0, 0.98, 0]} castShadow>
        <cylinderGeometry args={[1.0, 1.0, 0.42, 96]} />
        <meshStandardMaterial color="#2f4a3a" roughness={0.3} metalness={0.25} />
      </mesh>
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.92, 1.0, 0.02, 96]} />
        <meshStandardMaterial color="#c9b48a" roughness={0.25} metalness={0.9} />
      </mesh>
    </group>
  );
}

function Droplet({ position, scale = 0.2 }: { position: [number, number, number]; scale?: number }) {
  return (
    <Float speed={2} floatIntensity={1.4} rotationIntensity={0}>
      <mesh position={position} scale={scale}>
        <sphereGeometry args={[1, 48, 48]} />
        <meshPhysicalMaterial color="#f3ead6" roughness={0} transmission={1} thickness={1.2} ior={1.33} />
      </mesh>
    </Float>
  );
}

function Rig({ reduced, children }: { reduced: boolean; children: React.ReactNode }) {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, dt) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    const targetY = (reduced ? 0 : state.pointer.x * 0.35) + (reduced ? 0 : Math.sin(t * 0.25) * 0.12);
    const targetX = reduced ? 0 : -state.pointer.y * 0.12;
    ref.current.rotation.y = THREE.MathUtils.damp(ref.current.rotation.y, targetY, 3, dt);
    ref.current.rotation.x = THREE.MathUtils.damp(ref.current.rotation.x, targetX, 3, dt);
  });
  return <group ref={ref}>{children}</group>;
}

/** Pulls the camera back on tall/narrow canvases so the composition never crops. */
function ResponsiveCamera() {
  const { camera, size } = useThree();
  useEffect(() => {
    const aspect = size.width / size.height;
    // Fit both the composition height (~4.4 units) and width (~4.6 units).
    const z = Math.max(7.6, 7.4 / Math.max(aspect, 0.45));
    camera.position.set(0, 1.4, z);
    camera.lookAt(0, 0.15, 0);
    camera.updateProjectionMatrix();
  }, [camera, size.width, size.height]);
  return null;
}

export default function HeroScene({ reduced = false }: { reduced?: boolean }) {
  return (
    <Canvas
      shadows
      dpr={[1, 1.6]}
      camera={{ position: [0, 1.6, 7.4], fov: 32 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      frameloop={reduced ? "demand" : "always"}
      aria-hidden
    >
      <ResponsiveCamera />
      <ambientLight intensity={0.35} />
      <directionalLight position={[3, 6, 4]} intensity={2.2} castShadow shadow-mapSize={[1024, 1024]} />
      <Environment resolution={256}>
        <Lightformer form="rect" intensity={3} position={[0, 4, -6]} scale={[10, 4, 1]} color="#fff7ea" />
        <Lightformer form="rect" intensity={2} position={[-5, 1, 2]} rotation-y={Math.PI / 2} scale={[6, 2, 1]} color="#e7efe1" />
        <Lightformer form="ring" intensity={2.5} position={[4, 2, 3]} scale={2} color="#ffffff" />
      </Environment>

      <Rig reduced={reduced}>
        <Float speed={reduced ? 0 : 1.2} rotationIntensity={reduced ? 0 : 0.15} floatIntensity={reduced ? 0 : 0.5}>
          <SerumBottle position={[0.35, -1.25, 0]} />
        </Float>
        <Float speed={reduced ? 0 : 1} rotationIntensity={0} floatIntensity={reduced ? 0 : 0.25}>
          <CreamJar position={[-1.3, -1.25, 0.9]} scale={0.72} />
        </Float>
        {!reduced && (
          <>
            <Droplet position={[1.8, 1.2, 0.4]} scale={0.18} />
            <Droplet position={[-1.3, 1.5, -0.6]} scale={0.12} />
            <Droplet position={[1.4, -0.2, 1.2]} scale={0.09} />
          </>
        )}
      </Rig>
      <ContactShadows position={[0, -1.26, 0]} opacity={0.45} scale={9} blur={2.6} far={3} color="#2a2a22" />
    </Canvas>
  );
}
