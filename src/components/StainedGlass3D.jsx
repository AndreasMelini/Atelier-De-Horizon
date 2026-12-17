import React, { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createCathedralGlassNormalMap() {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = 'rgb(128, 128, 255)';
  ctx.fillRect(0, 0, size, size);

  const img = ctx.getImageData(0, 0, size, size);
  const d = img.data;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;
      const nx =
        Math.sin(x * 0.11 + Math.cos(y * 0.08) * 1.5) * 16 +
        Math.sin((x + y) * 0.19) * 7;
      const ny =
        Math.cos(y * 0.1 + Math.sin(x * 0.07) * 1.5) * 16 +
        Math.cos((x - y) * 0.16) * 7;
      d[idx] = Math.max(0, Math.min(255, 128 + nx));
      d[idx + 1] = Math.max(0, Math.min(255, 128 + ny));
      d[idx + 2] = 248;
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

// Coffered 5x5 stained-glass skylight grid inspired by 1930s Dutch lanterns
const GRID_COLORS = [
  ['#1d4ed8', '#f59e0b', '#fef3c7', '#f59e0b', '#1d4ed8'],
  ['#f59e0b', '#b91c1c', '#fde68a', '#b91c1c', '#f59e0b'],
  ['#fef3c7', '#fde68a', '#fffbeb', '#fde68a', '#fef3c7'],
  ['#15803d', '#b91c1c', '#fde68a', '#b91c1c', '#15803d'],
  ['#1d4ed8', '#f59e0b', '#fef3c7', '#f59e0b', '#1d4ed8'],
];

const EMISSIVE_MAP = {
  '#1d4ed8': '#3b82f6',
  '#f59e0b': '#fbbf24',
  '#fef3c7': '#fde68a',
  '#b91c1c': '#ef4444',
  '#fde68a': '#fef08a',
  '#fffbeb': '#fef9c3',
  '#15803d': '#22c55e',
};

function SkylightMesh({ pointerNorm }) {
  const groupRef = useRef();
  const normalMap = useMemo(() => createCathedralGlassNormalMap(), []);

  const panes = useMemo(() => {
    const items = [];
    const cell = 0.62;
    const offset = (GRID_COLORS.length - 1) / 2;
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 5; c++) {
        const color = GRID_COLORS[r][c];
        const isCenter = r >= 1 && r <= 3 && c >= 1 && c <= 3;
        items.push({
          key: `${r}-${c}`,
          x: (c - offset) * cell,
          y: (offset - r) * cell,
          size: cell - 0.04,
          color,
          emissive: EMISSIVE_MAP[color],
          intensity: isCenter ? 0.85 : 0.48,
        });
      }
    }
    return items;
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();
    const targetRotY = -0.52 + pointerNorm.current.x * 0.1;
    const targetRotX = 0.46 - pointerNorm.current.y * 0.08;
    const floatY = Math.sin(t * 0.8) * 0.025;

    groupRef.current.rotation.y += (targetRotY - groupRef.current.rotation.y) * 0.055;
    groupRef.current.rotation.x += (targetRotX - groupRef.current.rotation.x) * 0.055;
    groupRef.current.position.y = 0.92 + floatY;
  });

  return (
    <group
      ref={groupRef}
      position={[1.95, 0.92, -0.3]}
      rotation={[0.46, -0.52, -0.22]}
      scale={1.12}
    >
      {/* Strong warm sunlight behind the skylight */}
      <pointLight position={[0, 0, -1.8]} intensity={22} distance={10} color="#fef08a" />
      <pointLight position={[-0.5, -0.5, 2.0]} intensity={3.5} distance={8} color="#f59e0b" />

      {/* Outer Recessed Architectural Timber/Bronze Cornice */}
      <mesh position={[0, 1.66, 0.06]}>
        <boxGeometry args={[3.44, 0.16, 0.28]} />
        <meshStandardMaterial color="#1f1914" metalness={0.55} roughness={0.45} />
      </mesh>
      <mesh position={[0, -1.66, 0.06]}>
        <boxGeometry args={[3.44, 0.16, 0.28]} />
        <meshStandardMaterial color="#1f1914" metalness={0.55} roughness={0.45} />
      </mesh>
      <mesh position={[-1.66, 0, 0.06]}>
        <boxGeometry args={[0.16, 3.44, 0.28]} />
        <meshStandardMaterial color="#1f1914" metalness={0.55} roughness={0.45} />
      </mesh>
      <mesh position={[1.66, 0, 0.06]}>
        <boxGeometry args={[0.16, 3.44, 0.28]} />
        <meshStandardMaterial color="#1f1914" metalness={0.55} roughness={0.45} />
      </mesh>

      {/* Inner Bronze Subframe around the 3x3 center */}
      <mesh position={[0, 0.93, 0.03]}>
        <boxGeometry args={[3.14, 0.07, 0.12]} />
        <meshStandardMaterial color="#2c241d" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0, -0.93, 0.03]}>
        <boxGeometry args={[3.14, 0.07, 0.12]} />
        <meshStandardMaterial color="#2c241d" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[-0.93, 0, 0.03]}>
        <boxGeometry args={[0.07, 3.14, 0.12]} />
        <meshStandardMaterial color="#2c241d" metalness={0.7} roughness={0.35} />
      </mesh>
      <mesh position={[0.93, 0, 0.03]}>
        <boxGeometry args={[0.07, 3.14, 0.12]} />
        <meshStandardMaterial color="#2c241d" metalness={0.7} roughness={0.35} />
      </mesh>

      {/* 25 Cathedral Glass Panes */}
      {panes.map((p) => (
        <mesh key={p.key} position={[p.x, p.y, 0]}>
          <boxGeometry args={[p.size, p.size, 0.025]} />
          <meshPhysicalMaterial
            color={p.color}
            emissive={p.emissive}
            emissiveIntensity={p.intensity}
            transmission={0.65}
            thickness={0.35}
            ior={1.52}
            roughness={0.18}
            metalness={0.04}
            clearcoat={1}
            clearcoatRoughness={0.12}
            normalMap={normalMap}
            normalScale={new THREE.Vector2(0.4, 0.4)}
          />
        </mesh>
      ))}

      {/* Fine Lead Cames Grid */}
      {[-1.24, -0.62, 0, 0.62, 1.24].map((offset, i) => (
        <React.Fragment key={i}>
          <mesh position={[offset, 0, 0.015]}>
            <boxGeometry args={[0.036, 3.14, 0.04]} />
            <meshStandardMaterial color="#151210" metalness={0.85} roughness={0.28} />
          </mesh>
          <mesh position={[0, offset, 0.015]}>
            <boxGeometry args={[3.14, 0.036, 0.04]} />
            <meshStandardMaterial color="#151210" metalness={0.85} roughness={0.28} />
          </mesh>
        </React.Fragment>
      ))}
    </group>
  );
}

export default function StainedGlass3D({ pointerNorm }) {
  return (
    <div className="hero__canvas-wrap" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5.2], fov: 44 }}
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={0.4} color="#fffbeb" />
        <directionalLight position={[4, 5, 4]} intensity={1.9} color="#fef3c7" />
        <directionalLight position={[-4, -2, 3]} intensity={0.65} color="#93c5fd" />
        <SkylightMesh pointerNorm={pointerNorm} />
      </Canvas>
    </div>
  );
}
