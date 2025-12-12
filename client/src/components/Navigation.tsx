import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

export function Navigation() {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'HOME' },
    { path: '/planets', label: 'PLANETS' },
    { path: '/quiz', label: 'QUIZ' },
    { path: '/about', label: 'ABOUT' },
  ];

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-center py-4"
    >
      <div className="flex gap-1 bg-slate-900/60 backdrop-blur-md border border-slate-700/50 rounded-full px-2 py-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`
                px-6 py-2 rounded-full text-sm font-medium tracking-wider transition-all duration-300
                ${isActive 
                  ? 'bg-white text-slate-900' 
                  : 'text-white/80 hover:text-white hover:bg-white/10'
                }
              `}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </motion.nav>
  );
}
