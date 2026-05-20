import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MouseGlow from './components/MouseGlow';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Team from './pages/Team';
import Technologies from './pages/Technologies';
import Process from './pages/Process';
import Testimonials from './pages/Testimonials';
import Contact from './pages/Contact';

/* ── Preloader ────────────────────────────────────────────────── */
const Preloader = ({ onDone }: { onDone: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(interval); setTimeout(onDone, 400); return 100; }
        return p + Math.random() * 14;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [onDone]);

  const pct = Math.min(Math.round(progress), 100);

  return (
    <motion.div
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden"
      style={{ background: '#0A1628' }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-20" />

      {/* Glow orbs */}
      <div className="absolute top-1/3 left-1/3 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[130px] md:animate-pulse" />
      <div className="absolute bottom-1/3 right-1/3 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-purple-500/10 rounded-full blur-[70px] md:blur-[120px] md:animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-60"
        initial={{ top: '-2px' }}
        animate={{ top: '100vh' }}
        transition={{ duration: 2.5, ease: 'linear', repeat: Infinity }}
      />

      <div className="relative text-center z-10">
        {/* Logo ring */}
        <div className="relative w-36 h-36 mx-auto mb-10">
          {/* Outer rotating ring */}
          <svg className="absolute inset-0 w-full h-full rotate-ring" viewBox="0 0 144 144">
            <circle cx="72" cy="72" r="68" fill="none" stroke="url(#preloaderGrad1)" strokeWidth="1.5" strokeDasharray="8 6" />
            <defs>
              <linearGradient id="preloaderGrad1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#00D9FF" />
                <stop offset="100%" stopColor="#8B5CF6" />
              </linearGradient>
            </defs>
          </svg>
          {/* Inner reverse ring */}
          <svg className="absolute inset-2 w-[calc(100%-16px)] h-[calc(100%-16px)] rotate-ring-reverse" viewBox="0 0 112 112">
            <circle cx="56" cy="56" r="52" fill="none" stroke="url(#preloaderGrad2)" strokeWidth="1" strokeDasharray="4 8" opacity="0.5" />
            <defs>
              <linearGradient id="preloaderGrad2" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="100%" stopColor="#00D9FF" />
              </linearGradient>
            </defs>
          </svg>
          {/* Center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-2xl pulse-glow">
              <span className="font-orbitron text-3xl font-black text-white tracking-tighter">SM</span>
            </div>
          </div>
        </div>

        {/* Agency name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="font-orbitron text-2xl font-bold gradient-text mb-1">SM Developers</h1>
          <p className="font-space text-sm text-gray-400 tracking-widest uppercase">Digital Innovation Studio</p>
        </motion.div>

        {/* Progress bar */}
        <div className="mt-10 w-64 mx-auto">
          <div className="h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: 'linear-gradient(90deg, #00D9FF, #8B5CF6)', width: `${pct}%` }}
              transition={{ ease: 'easeOut' }}
            />
          </div>
          <div className="flex justify-between mt-2">
            <span className="font-space text-xs text-gray-600">Initializing</span>
            <span className="font-orbitron text-xs text-cyan-400">{pct}%</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/* ── Page Transition Wrapper ─────────────────────────────────── */
const pageVariants = {
  initial: {
    opacity: 0,
    y: 18,
  },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
    },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: {
      duration: 0.3,
    },
  },
};

const ScrollToTopHelper = () => {
  useEffect(() => {
    const html = document.documentElement;
    const originalScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    html.style.scrollBehavior = originalScrollBehavior;
  }, []);
  return null;
};

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <ScrollToTopHelper />
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/team" element={<Team />} />
          <Route path="/technologies" element={<Technologies />} />
          <Route path="/process" element={<Process />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
};

/* ── App ─────────────────────────────────────────────────────── */
function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <Router>
      <AnimatePresence>
        {isLoading && <Preloader onDone={() => setIsLoading(false)} key="preloader" />}
      </AnimatePresence>

      {!isLoading && (
        <div className="min-h-screen bg-[#0A1628] relative overflow-hidden flex flex-col">
          <MouseGlow />
          <Navbar />
          <main className="flex-grow min-h-[70vh]">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      )}
    </Router>
  );
}

export default App;
