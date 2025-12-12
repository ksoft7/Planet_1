import { useRef, Suspense } from 'react';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';

interface PlanetModelProps {
  modelPath: string;
  scale?: number;
  rotationSpeed?: number;
  position?: [number, number, number];
  autoRotate?: boolean;
}

function LoadedPlanet({ modelPath, scale = 1, rotationSpeed = 0.002, autoRotate = true }: PlanetModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const { scene } = useGLTF(modelPath);
  
  useFrame(() => {
    if (groupRef.current && autoRotate) {
      groupRef.current.rotation.y += rotationSpeed;
    }
  });

  return (
    <group ref={groupRef} scale={scale}>
      <primitive object={scene.clone()} />
    </group>
  );
}

function PlanetFallback({ scale = 1, color = '#888888' }: { scale?: number; color?: string }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.rotation.y += 0.002;
    }
  });

  return (
    <mesh ref={meshRef} scale={scale}>
      <sphereGeometry args={[1, 32, 32]} />
      <meshStandardMaterial color={color} roughness={0.8} />
    </mesh>
  );
}

export function PlanetModel({ modelPath, scale = 1, rotationSpeed = 0.002, position = [0, 0, 0], autoRotate = true }: PlanetModelProps) {
  return (
    <group position={position}>
      <Suspense fallback={<PlanetFallback scale={scale} />}>
        <LoadedPlanet 
          modelPath={modelPath} 
          scale={scale} 
          rotationSpeed={rotationSpeed}
          autoRotate={autoRotate}
        />
      </Suspense>
    </group>
  );
}

export function PlanetPreview({ modelPath, scale = 0.5, color = '#888888' }: { modelPath: string; scale?: number; color?: string }) {
  return (
    <Suspense fallback={<PlanetFallback scale={scale} color={color} />}>
      <LoadedPlanet modelPath={modelPath} scale={scale} rotationSpeed={0.003} autoRotate={true} />
    </Suspense>
  );
}
