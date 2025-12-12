import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { Suspense } from 'react';
import { Starfield } from '../components/Starfield';
import { PlanetModel } from '../components/PlanetModel';
import { getPlanetById, planets } from '../data/planets';

function PlanetScene({ modelPath, scale, rotationSpeed }: { modelPath: string; scale: number; rotationSpeed: number }) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.2} />
      <pointLight position={[-10, -10, -5]} intensity={0.3} color="#4488ff" />
      
      <Starfield count={1500} depth={80} factor={3} />
      
      <PlanetModel 
        modelPath={modelPath} 
        scale={scale * 0.8} 
        rotationSpeed={rotationSpeed}
        autoRotate={true}
      />
      
      <OrbitControls 
        enableZoom={true}
        enablePan={false}
        minDistance={3}
        maxDistance={15}
        autoRotate={false}
      />
    </>
  );
}

export function PlanetDetailPage() {
  const { planetId } = useParams<{ planetId: string }>();
  const planet = getPlanetById(planetId || '');

  if (!planet) {
    return (
      <div className="min-h-screen bg-slate-950 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-white mb-4">Planet Not Found</h1>
          <Link to="/planets" className="text-cyan-400 hover:text-cyan-300">
            Return to Planets
          </Link>
        </div>
      </div>
    );
  }

  const currentIndex = planets.findIndex(p => p.id === planet.id);
  const prevPlanet = planets[currentIndex - 1];
  const nextPlanet = planets[currentIndex + 1];

  return (
    <div className={`relative min-h-screen bg-gradient-to-br ${planet.gradient}`}>
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 8], fov: 45 }}>
          <Suspense fallback={null}>
            <PlanetScene 
              modelPath={planet.modelPath}
              scale={planet.scale}
              rotationSpeed={planet.rotationSpeed}
            />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 min-h-screen flex">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center"
        >
          <div className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-white/10">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">
              {planet.name.toUpperCase()}:
            </h1>
            <h2 className="text-2xl md:text-3xl font-light text-white/80 mb-6">
              {planet.subtitle}
            </h2>

            <p className="text-white/70 mb-8 leading-relaxed">
              {planet.description}
            </p>

            <div className="space-y-3 mb-8">
              {Object.entries(planet.facts).map(([key, value]) => (
                <div key={key} className="flex items-center gap-3">
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: planet.color }} />
                  <span className="text-white/60 capitalize">{key.replace(/([A-Z])/g, ' $1')}:</span>
                  <span className="text-white font-medium">{value}</span>
                </div>
              ))}
            </div>

            <div className="bg-white/5 rounded-xl p-4 mb-6">
              <h3 className="text-sm font-medium text-white/60 mb-2 uppercase tracking-wide">Did You Know?</h3>
              <p className="text-white/80 text-sm leading-relaxed">
                {planet.detailedInfo}
              </p>
            </div>

            <div className="flex gap-4">
              <Link
                to="/planets"
                className="px-6 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-lg text-white font-medium transition-all"
              >
                ALL PLANETS
              </Link>
              <Link
                to="/quiz"
                className="px-6 py-3 bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-400/40 rounded-lg text-cyan-300 font-medium transition-all"
              >
                TAKE QUIZ
              </Link>
            </div>
          </div>
        </motion.div>

        <div className="hidden md:flex w-1/2 items-center justify-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-center text-white/40"
          >
            <p className="text-sm tracking-wider">DRAG TO ROTATE • SCROLL TO ZOOM</p>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-0 right-0 z-20 flex justify-center gap-4 px-4">
        {prevPlanet && (
          <Link
            to={`/planet/${prevPlanet.id}`}
            className="px-4 py-2 bg-slate-900/60 backdrop-blur-sm border border-white/20 rounded-full text-white/80 hover:text-white hover:bg-slate-800/60 transition-all flex items-center gap-2"
          >
            <span>←</span>
            <span>{prevPlanet.name}</span>
          </Link>
        )}
        {nextPlanet && (
          <Link
            to={`/planet/${nextPlanet.id}`}
            className="px-4 py-2 bg-slate-900/60 backdrop-blur-sm border border-white/20 rounded-full text-white/80 hover:text-white hover:bg-slate-800/60 transition-all flex items-center gap-2"
          >
            <span>{nextPlanet.name}</span>
            <span>→</span>
          </Link>
        )}
      </div>
    </div>
  );
}
