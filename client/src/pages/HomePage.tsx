import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Suspense, useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Starfield, CosmicDust } from '../components/Starfield';
import { planets } from '../data/planets';

function SolarSystemScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#ffdd88" />
      <directionalLight position={[10, 10, 5]} intensity={0.5} />
      
      <Starfield count={3000} depth={150} factor={5} />
      <CosmicDust count={1500} />
      
      <Sun />
      <OrbitingPlanets />
      
      <OrbitControls 
        enableZoom={false} 
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.2}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 1.5}
      />
    </>
  );
}

function Sun() {
  const sunRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (sunRef.current) {
      sunRef.current.rotation.y += 0.001;
      const scale = 1 + Math.sin(state.clock.elapsedTime * 0.5) * 0.02;
      sunRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={sunRef} position={[0, 0, 0]}>
      <sphereGeometry args={[2, 32, 32]} />
      <meshBasicMaterial color="#ffaa33" />
      <pointLight intensity={3} color="#ffdd88" distance={100} />
    </mesh>
  );
}

function OrbitingPlanets() {
  const planetData = useMemo(() => [
    { name: 'mercury', distance: 4, speed: 0.02, size: 0.15, color: '#8C7853' },
    { name: 'venus', distance: 5.5, speed: 0.015, size: 0.3, color: '#E6C35C' },
    { name: 'earth', distance: 7, speed: 0.01, size: 0.32, color: '#4A90D9' },
    { name: 'mars', distance: 8.5, speed: 0.008, size: 0.2, color: '#C1440E' },
    { name: 'jupiter', distance: 11, speed: 0.004, size: 0.8, color: '#D4A574' },
    { name: 'saturn', distance: 14, speed: 0.003, size: 0.7, color: '#E8D4A8' },
    { name: 'uranus', distance: 17, speed: 0.002, size: 0.5, color: '#7DE3E3' },
    { name: 'neptune', distance: 20, speed: 0.0015, size: 0.48, color: '#4B70DD' },
    { name: 'pluto', distance: 23, speed: 0.001, size: 0.12, color: '#C9B8A8' },
  ], []);

  return (
    <>
      {planetData.map((planet) => (
        <OrbitingPlanet key={planet.name} {...planet} />
      ))}
    </>
  );
}

function OrbitingPlanet({ name, distance, speed, size, color }: { 
  name: string; 
  distance: number; 
  speed: number; 
  size: number; 
  color: string;
}) {
  const meshRef = useRef<THREE.Mesh>(null);
  const initialAngle = useMemo(() => Math.random() * Math.PI * 2, []);

  useFrame((state) => {
    if (meshRef.current) {
      const angle = initialAngle + state.clock.elapsedTime * speed;
      meshRef.current.position.x = Math.cos(angle) * distance;
      meshRef.current.position.z = Math.sin(angle) * distance;
      meshRef.current.rotation.y += 0.01;
    }
  });

  return (
    <>
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[distance - 0.02, distance + 0.02, 64]} />
        <meshBasicMaterial color="#ffffff" opacity={0.1} transparent side={THREE.DoubleSide} />
      </mesh>
      
      <mesh ref={meshRef} scale={size}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color={color} roughness={0.8} metalness={0.2} />
      </mesh>
    </>
  );
}

export function HomePage() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-slate-950">
      <div className="absolute inset-0">
        <Canvas camera={{ position: [0, 15, 30], fov: 50 }}>
          <Suspense fallback={null}>
            <SolarSystemScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-center"
        >
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-wider">
            JOURNEY THROUGH
          </h1>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-wider">
            THE COSMOS
          </h1>
          <p className="text-lg md:text-xl text-white/70 max-w-xl mx-auto mb-8 px-4">
            Explore our solar system's planets in stunning 3D. Learn fascinating facts about each world and test your knowledge with interactive quizzes.
          </p>
          <Link
            to="/planets"
            className="pointer-events-auto inline-block px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 rounded-full text-white font-medium tracking-wider transition-all duration-300 hover:scale-105"
          >
            EXPLORE PLANETS
          </Link>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-8 left-0 right-0 flex justify-center gap-8"
      >
        {planets.slice(0, 5).map((planet, index) => (
          <Link
            key={planet.id}
            to={`/planet/${planet.id}`}
            className="group flex flex-col items-center gap-2 opacity-60 hover:opacity-100 transition-opacity"
          >
            <div 
              className="w-10 h-10 rounded-full transition-transform group-hover:scale-125"
              style={{ backgroundColor: planet.color }}
            />
            <span className="text-xs text-white/60 group-hover:text-white uppercase tracking-wide">
              {planet.name}
            </span>
          </Link>
        ))}
      </motion.div>
    </div>
  );
}
