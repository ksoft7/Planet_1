import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import { Suspense } from 'react';
import { Starfield, CosmicDust } from '../components/Starfield';

function BackgroundScene() {
  return (
    <>
      <ambientLight intensity={0.3} />
      <Starfield count={3000} depth={120} factor={5} />
      <CosmicDust count={1000} />
    </>
  );
}

export function AboutPage() {
  return (
    <div className="relative min-h-screen bg-slate-950">
      <div className="fixed inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 30], fov: 60 }}>
          <Suspense fallback={null}>
            <BackgroundScene />
          </Suspense>
        </Canvas>
      </div>

      <div className="relative z-10 pt-24 pb-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              ABOUT PLANETARIUM
            </h1>
            <p className="text-lg text-white/60">
              Your gateway to exploring the wonders of our solar system
            </p>
          </motion.div>

          <div className="grid gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30"
            >
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Our Mission</h2>
              <p className="text-white/80 leading-relaxed">
                Planetarium is an interactive educational platform designed to inspire curiosity about 
                space and our solar system. Through stunning 3D visualizations and engaging quizzes, 
                we aim to make learning about planets accessible and exciting for everyone.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30"
            >
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Features</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">🪐 3D Planet Models</h3>
                  <p className="text-white/70 text-sm">
                    Explore detailed 3D models of all nine planets (including Pluto) with realistic 
                    textures and smooth animations.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">📚 Educational Content</h3>
                  <p className="text-white/70 text-sm">
                    Learn fascinating facts about each planet's surface, atmosphere, moons, 
                    and unique characteristics.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">🎯 Interactive Quiz</h3>
                  <p className="text-white/70 text-sm">
                    Test your knowledge with 200+ questions covering all aspects of our solar system. 
                    Each quiz session presents 15 randomly selected questions.
                  </p>
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">✨ Immersive Experience</h3>
                  <p className="text-white/70 text-sm">
                    Enjoy a cosmic journey with animated starfields, smooth transitions, 
                    and planet-themed color schemes.
                  </p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30"
            >
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">The Planets</h2>
              <div className="grid grid-cols-3 md:grid-cols-9 gap-4">
                {[
                  { name: 'Mercury', color: '#8C7853' },
                  { name: 'Venus', color: '#E6C35C' },
                  { name: 'Earth', color: '#4A90D9' },
                  { name: 'Mars', color: '#C1440E' },
                  { name: 'Jupiter', color: '#D4A574' },
                  { name: 'Saturn', color: '#E8D4A8' },
                  { name: 'Uranus', color: '#7DE3E3' },
                  { name: 'Neptune', color: '#4B70DD' },
                  { name: 'Pluto', color: '#C9B8A8' },
                ].map((planet) => (
                  <div key={planet.name} className="text-center">
                    <div 
                      className="w-12 h-12 mx-auto rounded-full mb-2"
                      style={{ backgroundColor: planet.color }}
                    />
                    <span className="text-xs text-white/60">{planet.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-slate-900/60 backdrop-blur-md rounded-2xl p-8 border border-cyan-500/30"
            >
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">Technology</h2>
              <p className="text-white/80 leading-relaxed mb-4">
                Built with modern web technologies to deliver a seamless and immersive experience:
              </p>
              <div className="flex flex-wrap gap-3">
                {['React', 'Three.js', 'React Three Fiber', 'Framer Motion', 'Tailwind CSS', 'TypeScript'].map((tech) => (
                  <span 
                    key={tech}
                    className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-white/70 text-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-center pt-8"
            >
              <p className="text-white/40 text-sm">
                © 2024 Planetarium. An educational project exploring our solar system.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
