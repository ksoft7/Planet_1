import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Suspense } from 'react';
import { Starfield } from '../components/Starfield';
import { PlanetPreview } from '../components/PlanetModel';
import { planets } from '../data/planets';

function BackgroundScene() {
  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} />
      <Starfield count={2000} depth={100} factor={4} />
    </>
  );
}

interface PlanetCardProps {
  planet: typeof planets[0];
  index: number;
}

function PlanetCard({ planet, index }: PlanetCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Link
        to={`/planet/${planet.id}`}
        className="group block relative overflow-hidden rounded-2xl border border-cyan-500/30 bg-slate-900/40 backdrop-blur-md hover:border-cyan-400/60 transition-all duration-300"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-24 h-24 flex-shrink-0">
              <Canvas camera={{ position: [0, 0, 3], fov: 50 }}>
                <ambientLight intensity={0.5} />
                <directionalLight position={[5, 5, 5]} intensity={1} />
                <Suspense fallback={null}>
                  <PlanetPreview 
                    modelPath={planet.modelPath} 
                    scale={planet.scale * 0.3}
                    color={planet.color}
                  />
                </Suspense>
              </Canvas>
            </div>
            
            <div className="flex-1 min-w-0">
              <h3 className="text-xl font-bold text-cyan-400 mb-1 group-hover:text-cyan-300 transition-colors">
                {planet.name.toUpperCase()}
              </h3>
              <p className="text-sm text-white/60 line-clamp-3">
                {planet.description}
              </p>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-white/10">
            <button className="w-full py-2 px-4 bg-white/5 hover:bg-white/10 border border-white/20 rounded-lg text-white/80 text-sm font-medium tracking-wide transition-all">
              EXPLORE
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export function PlanetsPage() {
  return (
    <div className="relative min-h-screen bg-slate-950">
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 pt-24 pb-16 px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            EXPLORE THE PLANETS
          </h1>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            Discover the unique characteristics of each planet in our solar system. Click on any planet to learn more.
          </p>
        </motion.div>

        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {planets.map((planet, index) => (
            <PlanetCard key={planet.id} planet={planet} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center"
        >
          <p className="text-white/40 text-sm">
            ABOUT • CREDITS • PRIVACY POLICY • © 2024 PLANETARIUM
          </p>
        </motion.div>
      </div>
    </div>
  );
}
