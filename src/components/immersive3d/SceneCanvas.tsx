'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  getGameVisualAsset,
  PROJECT_SCENE_ACCENTS,
  type SceneVariant,
} from '@/lib/immersive3d/registry';

interface SceneCanvasProps {
  variant: SceneVariant;
  sceneKey: string;
  accent?: string;
  secondary?: string;
}

function CameraRig({ motion, variant }: { motion: boolean; variant: SceneVariant }) {
  const { camera, pointer } = useThree();
  const target = useRef(new THREE.Vector3());
  const isHero = variant === 'universe';

  useFrame((_, delta) => {
    const px = pointer.x * (motion ? 0.55 : 0);
    const py = pointer.y * (motion ? 0.3 : 0);
    target.current.set(px, (isHero ? 0.25 : 0.1) + py, isHero ? 6.4 : 4.8);
    camera.position.lerp(target.current, 1 - Math.exp(-delta * (motion ? 2.2 : 6)));
    camera.lookAt(0, 0, 0);
  });

  return null;
}

function AmbientParticles({ count = 120 }: { count?: number }) {
  const geometry = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const seed = i + 1;
      const radius = 2.4 + ((seed * 3.7) % 5.2);
      const theta = seed * 2.39996;
      const phi = Math.acos(1 - 2 * (((seed * 0.6180339) % 1)));
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.cos(phi) * 0.72;
      positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta) - 1.2;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    return geo;
  }, [count]);

  const pointsRef = useRef<THREE.Points | null>(null);
  useFrame((_, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * 0.025;
    }
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        color="#c4b5fd"
        size={0.04}
        sizeAttenuation
        transparent
        opacity={0.75}
        depthWrite={false}
      />
    </points>
  );
}

/**
 * Sculptural geometric core for the SANDY DIGITAL HUB hero & visual panels.
 * Strictly aligned to Purple (#8B5CF6 / #5B21B6), Lavender (#A78BFA / #EDE7FF), and Obsidian (#090810).
 */
function HubCoreSculpture({ motion }: { motion: boolean }) {
  const group = useRef<THREE.Group | null>(null);
  const ringA = useRef<THREE.Mesh | null>(null);
  const ringB = useRef<THREE.Mesh | null>(null);
  const inner = useRef<THREE.Mesh | null>(null);

  useFrame((state, delta) => {
    if (!motion) return;
    const t = state.clock.elapsedTime;
    if (group.current) {
      group.current.position.y = Math.sin(t * 0.7) * 0.12;
      group.current.rotation.y += delta * 0.18;
    }
    if (inner.current) {
      inner.current.rotation.x += delta * 0.25;
      inner.current.rotation.z -= delta * 0.15;
    }
    if (ringA.current) {
      ringA.current.rotation.z += delta * 0.22;
    }
    if (ringB.current) {
      ringB.current.rotation.x += delta * 0.16;
      ringB.current.rotation.y -= delta * 0.2;
    }
  });

  const satellites = useMemo(
    () => [
      { pos: [2.15, 0.55, 0.4] as [number, number, number], size: 0.14, color: '#EDE7FF' },
      { pos: [-2.05, -0.45, 0.65] as [number, number, number], size: 0.18, color: '#A78BFA' },
      { pos: [0.45, 1.95, -0.45] as [number, number, number], size: 0.12, color: '#8B5CF6' },
      { pos: [-0.85, -1.75, -0.2] as [number, number, number], size: 0.15, color: '#C4B5FD' },
      { pos: [1.35, -1.25, 0.8] as [number, number, number], size: 0.1, color: '#FFFFFF' },
    ],
    [],
  );

  return (
    <group ref={group}>
      {/* Faceted obsidian-violet core */}
      <mesh>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshStandardMaterial
          color="#17122a"
          emissive="#5B21B6"
          emissiveIntensity={0.42}
          metalness={0.78}
          roughness={0.22}
          flatShading
        />
      </mesh>

      {/* Luminous wireframe shell */}
      <mesh scale={1.14}>
        <icosahedronGeometry args={[1.08, 1]} />
        <meshBasicMaterial
          color="#A78BFA"
          wireframe
          transparent
          opacity={0.34}
        />
      </mesh>

      {/* Glowing lavender nucleus */}
      <mesh ref={inner} scale={0.58}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#EDE7FF"
          emissive="#8B5CF6"
          emissiveIntensity={1.65}
          metalness={0.25}
          roughness={0.18}
        />
      </mesh>

      {/* Primary orbital torus */}
      <mesh ref={ringA} rotation={[1.18, 0.35, 0.2]}>
        <torusGeometry args={[1.82, 0.032, 16, 120]} />
        <meshStandardMaterial
          color="#A78BFA"
          emissive="#8B5CF6"
          emissiveIntensity={1.15}
          metalness={0.65}
          roughness={0.22}
        />
      </mesh>

      {/* Crisp secondary ivory ring */}
      <mesh ref={ringB} rotation={[0.52, -0.6, 0.85]}>
        <torusGeometry args={[2.22, 0.015, 12, 120]} />
        <meshStandardMaterial
          color="#FFFFFF"
          emissive="#DDD6FE"
          emissiveIntensity={0.95}
          metalness={0.4}
          roughness={0.25}
        />
      </mesh>

      {/* Outer subtle precision ring */}
      <mesh rotation={[-0.7, 0.25, -0.15]}>
        <torusGeometry args={[2.6, 0.008, 8, 120]} />
        <meshBasicMaterial color="#7C3AED" transparent opacity={0.45} />
      </mesh>

      {/* Orbiting geometric nodes */}
      {satellites.map((sat, idx) => (
        <mesh key={idx} position={sat.pos}>
          <octahedronGeometry args={[sat.size, 0]} />
          <meshStandardMaterial
            color={sat.color}
            emissive="#8B5CF6"
            emissiveIntensity={0.9}
            metalness={0.45}
            roughness={0.2}
          />
        </mesh>
      ))}
    </group>
  );
}

function GameWorld({ sceneKey, motion }: { sceneKey: string; motion: boolean }) {
  const asset = getGameVisualAsset(sceneKey);
  const sculpture = useRef<THREE.Group | null>(null);

  useFrame((state, delta) => {
    if (!motion || !sculpture.current) return;
    sculpture.current.rotation.y += delta * 0.2;
    sculpture.current.position.y = Math.sin(state.clock.elapsedTime * 0.9) * 0.08;
  });

  const primaryMat = (
    <meshStandardMaterial
      color={asset.accent}
      emissive={asset.accent}
      emissiveIntensity={0.7}
      metalness={0.55}
      roughness={0.24}
    />
  );
  const secondaryMat = (
    <meshStandardMaterial
      color={asset.secondary}
      emissive="#8B5CF6"
      emissiveIntensity={0.45}
      metalness={0.45}
      roughness={0.26}
    />
  );

  return (
    <group ref={sculpture}>
      {asset.model === 'signal-ring' && (
        <>
          <mesh rotation={[0.5, 0.1, -0.4]}>
            <torusGeometry args={[0.92, 0.055, 14, 60]} />
            {primaryMat}
          </mesh>
          <mesh rotation={[-0.48, 0.25, 0.6]}>
            <torusGeometry args={[0.7, 0.025, 10, 60]} />
            {secondaryMat}
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.42, 1]} />
            {primaryMat}
          </mesh>
          <mesh position={[0.98, 0.3, 0]}>
            <sphereGeometry args={[0.12, 16, 12]} />
            {secondaryMat}
          </mesh>
        </>
      )}

      {asset.model === 'memory-grid' &&
        Array.from({ length: 16 }, (_, index) => {
          const row = Math.floor(index / 4);
          const col = index % 4;
          const lit = [1, 6, 10, 11].includes(index);
          return (
            <mesh key={index} position={[(col - 1.5) * 0.44, (1.5 - row) * 0.44, 0]}>
              <boxGeometry args={[0.36, 0.36, lit ? 0.18 : 0.08]} />
              <meshStandardMaterial
                color={lit ? asset.accent : '#1f1b32'}
                emissive={lit ? '#8B5CF6' : '#2e264d'}
                emissiveIntensity={lit ? 1.15 : 0.18}
                metalness={0.5}
                roughness={0.28}
              />
            </mesh>
          );
        })}

      {asset.model === 'number-cubes' &&
        Array.from({ length: 7 }, (_, index) => (
          <mesh
            key={index}
            position={[
              (index - 3) * 0.36,
              Math.sin(index * 0.85) * 0.26,
              Math.cos(index * 0.72) * 0.18,
            ]}
            rotation={[0.25, index * 0.22, 0.12]}
          >
            <boxGeometry args={[0.28, 0.28, 0.28]} />
            <meshStandardMaterial
              color={index === 3 ? '#EDE7FF' : '#261e44'}
              emissive={index === 3 ? '#8B5CF6' : '#5B21B6'}
              emissiveIntensity={index === 3 ? 1.05 : 0.32}
              metalness={0.62}
              roughness={0.24}
            />
          </mesh>
        ))}

      {asset.model === 'sequence-core' && (
        <>
          <mesh>
            <dodecahedronGeometry args={[0.6, 0]} />
            {primaryMat}
          </mesh>
          <mesh rotation={[0.42, 0.18, 0.2]}>
            <torusGeometry args={[1.02, 0.024, 8, 56]} />
            {secondaryMat}
          </mesh>
          {[0, 1, 2, 3].map((i) => (
            <mesh
              key={i}
              position={[
                Math.cos((i * Math.PI) / 2) * 1.15,
                Math.sin((i * Math.PI) / 2) * 0.56,
                Math.sin(i * 1.7) * 0.28,
              ]}
            >
              <octahedronGeometry args={[0.17, 0]} />
              {i % 2 ? secondaryMat : primaryMat}
            </mesh>
          ))}
        </>
      )}

      {asset.model === 'anomaly-cluster' &&
        Array.from({ length: 7 }, (_, i) => {
          const angle = (i / 7) * Math.PI * 2;
          const outlier = i === 5;
          return (
            <mesh
              key={i}
              position={[
                Math.cos(angle) * 0.88,
                Math.sin(angle) * 0.62,
                Math.sin(angle * 2) * 0.22,
              ]}
              rotation={[outlier ? 0.85 : 0.2, angle, outlier ? 0.55 : 0.1]}
              scale={outlier ? [0.34, 0.52, 0.28] : 0.3}
            >
              <octahedronGeometry args={[1, 0]} />
              <meshStandardMaterial
                color={outlier ? '#FFFFFF' : '#5B21B6'}
                emissive={outlier ? '#A78BFA' : '#8B5CF6'}
                emissiveIntensity={outlier ? 1.1 : 0.45}
                metalness={0.48}
                roughness={0.22}
              />
            </mesh>
          );
        })}

      {asset.model === 'pair-cards' &&
        [-1, 1].map((side) => (
          <group
            key={side}
            position={[side * 0.58, 0, 0]}
            rotation={[0.08, side * -0.15, side * -0.09]}
          >
            <mesh>
              <boxGeometry args={[0.72, 1.02, 0.14]} />
              <meshStandardMaterial color="#1d1730" metalness={0.5} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0, 0.085]}>
              <torusGeometry args={[0.21, 0.04, 10, 32]} />
              {side < 0 ? primaryMat : secondaryMat}
            </mesh>
            <mesh position={[0, 0, 0.085]}>
              <octahedronGeometry args={[0.11, 0]} />
              {side < 0 ? secondaryMat : primaryMat}
            </mesh>
          </group>
        ))}
    </group>
  );
}

function ProjectWorld({
  sceneKey,
  accent,
  secondary,
}: {
  sceneKey: string;
  accent?: string;
  secondary?: string;
}) {
  const palette = PROJECT_SCENE_ACCENTS[sceneKey] ?? PROJECT_SCENE_ACCENTS.universe;
  const primary = accent ?? palette.accent;
  const comp = secondary ?? palette.secondary;

  return (
    <group rotation={[0.18, -0.25, 0.06]}>
      <mesh>
        <icosahedronGeometry args={[0.72, 1]} />
        <meshStandardMaterial
          color="#17122a"
          emissive={primary}
          emissiveIntensity={0.35}
          metalness={0.72}
          roughness={0.24}
          flatShading
        />
      </mesh>
      <mesh rotation={[0.55, 0.2, -0.25]}>
        <torusGeometry args={[1.08, 0.036, 12, 64]} />
        <meshStandardMaterial
          color={primary}
          emissive={primary}
          emissiveIntensity={0.95}
          metalness={0.55}
          roughness={0.25}
        />
      </mesh>
      <mesh rotation={[-0.45, 0.65, 0.3]}>
        <torusGeometry args={[0.88, 0.016, 8, 64]} />
        <meshStandardMaterial
          color={comp}
          emissive={comp}
          emissiveIntensity={0.8}
        />
      </mesh>
    </group>
  );
}

function SceneContents({
  variant,
  sceneKey,
  accent,
  secondary,
  motion,
}: SceneCanvasProps & { motion: boolean }) {
  return (
    <>
      <CameraRig motion={motion} variant={variant} />
      <ambientLight intensity={0.55} />
      <hemisphereLight args={['#EDE7FF', '#090810', 0.7]} />
      <directionalLight position={[-3, 5, 5]} intensity={2.1} color="#FFFFFF" />
      <pointLight
        position={[3.4, 2.2, 1.8]}
        intensity={3.2}
        color={accent ?? '#8B5CF6'}
        distance={12}
      />
      <pointLight
        position={[-3.2, -1.6, 1.8]}
        intensity={2.0}
        color={secondary ?? '#A78BFA'}
        distance={10}
      />
      <AmbientParticles count={variant === 'universe' ? 110 : 42} />
      {variant === 'universe' && <HubCoreSculpture motion={motion} />}
      {variant === 'game' && <GameWorld sceneKey={sceneKey} motion={motion} />}
      {variant !== 'universe' && variant !== 'game' && (
        <ProjectWorld sceneKey={sceneKey} accent={accent} secondary={secondary} />
      )}
    </>
  );
}

export default function SceneCanvas({
  variant,
  sceneKey,
  accent,
  secondary,
}: SceneCanvasProps) {
  const [reducedMotion, setReducedMotion] = useState(true);
  const [lowPower, setLowPower] = useState(true);

  useEffect(() => {
    const pref = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPref = () => setReducedMotion(pref.matches);
    const prefId = window.requestAnimationFrame(syncPref);
    pref.addEventListener('change', syncPref);

    const syncPower = () =>
      setLowPower(
        window.innerWidth < 768 || window.matchMedia('(pointer: coarse)').matches,
      );
    const powerId = window.requestAnimationFrame(syncPower);
    window.addEventListener('resize', syncPower, { passive: true });

    return () => {
      pref.removeEventListener('change', syncPref);
      window.cancelAnimationFrame(prefId);
      window.cancelAnimationFrame(powerId);
      window.removeEventListener('resize', syncPower);
    };
  }, []);

  const motion = !reducedMotion;
  const cameraPos: [number, number, number] =
    variant === 'universe' ? [0, 0.25, 6.4] : [0, 0.1, 4.8];

  return (
    <Canvas
      camera={{
        position: cameraPos,
        fov: variant === 'universe' ? 42 : 38,
        near: 0.1,
        far: 45,
      }}
      dpr={lowPower ? [0.8, 1] : [1, 1.5]}
      frameloop={motion && variant === 'universe' ? 'always' : 'demand'}
      gl={{
        alpha: true,
        antialias: !lowPower,
        powerPreference: 'low-power',
        preserveDrawingBuffer: false,
      }}
      onCreated={({ gl }) => {
        gl.toneMapping = THREE.ACESFilmicToneMapping;
        gl.toneMappingExposure = 1.12;
        gl.outputColorSpace = THREE.SRGBColorSpace;
      }}
    >
      <SceneContents
        variant={variant}
        sceneKey={sceneKey}
        accent={accent}
        secondary={secondary}
        motion={motion}
      />
    </Canvas>
  );
}
