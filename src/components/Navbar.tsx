import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home',         path: '/' },
  { name: 'About',        path: '/about' },
  { name: 'Services',     path: '/services' },
  { name: 'Portfolio',    path: '/portfolio' },
  { name: 'Team',         path: '/team' },
  { name: 'Tech',         path: '/technologies' },
  { name: 'Process',      path: '/process' },
  { name: 'Testimonials', path: '/testimonials' },
];

const Navbar = () => {
  const [isOpen, setIsOpen]       = useState(false);
  const [scrolled, setScrolled]   = useState(false);
  const [hovered, setHovered]     = useState<string | null>(null);
  const location = useLocation();
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => { setIsOpen(false); }, [location]);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
        className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 pt-4"
      >
        {/* Floating pill container */}
        <div
          ref={navRef}
          className={`w-full max-w-7xl transition-all duration-500 rounded-2xl ${
            scrolled && !isOpen
              ? 'glass-strong shadow-2xl shadow-black/40 py-3 px-4 lg:px-6'
              : 'bg-transparent py-4 px-4 lg:px-6'
          }`}
        >
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-3 group shrink-0">
              <div className="relative">
                <motion.div
                  whileHover={{ scale: 1.08 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                  className="w-11 h-11 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg"
                  style={{ boxShadow: '0 0 20px rgba(0,217,255,0.4)' }}
                >
                  <span className="font-orbitron text-base font-black text-white tracking-tighter">SM</span>
                </motion.div>
                <span className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-green-400 border-2 border-[#0A1628] animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <div className="font-orbitron text-lg font-bold gradient-text leading-none">SM Developers</div>
                <div className="font-space text-[10px] text-gray-500 tracking-widest uppercase mt-0.5">Digital Innovation Studio</div>
              </div>
            </Link>

            {/* Desktop nav links */}
            <div className="hidden lg:flex items-center gap-6">
              {navLinks.map(link => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    onMouseEnter={() => setHovered(link.path)}
                    onMouseLeave={() => setHovered(null)}
                    className={`relative px-4 py-2 rounded-xl font-space text-[13px] font-medium transition-all duration-300 ${
                      isActive ? 'text-cyan-400' : 'text-gray-400 hover:text-white'
                    }`}
                  >
                    {/* Active / hover bg */}
                    {(isActive || hovered === link.path) && (
                      <motion.span
                        layoutId="navbar-pill"
                        className="absolute inset-0 rounded-xl"
                        style={{
                          background: isActive
                            ? 'linear-gradient(135deg, rgba(0,217,255,0.12), rgba(139,92,246,0.08))'
                            : 'rgba(255,255,255,0.04)',
                          border: isActive
                            ? '1px solid rgba(0,217,255,0.25)'
                            : '1px solid rgba(255,255,255,0.05)',
                        }}
                        transition={{ type: 'spring', bounce: 0.2, duration: 0.5 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                    {/* Active dot */}
                    {isActive && (
                      <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-cyan-400" />
                    )}
                  </Link>
                );
              })}
            </div>

            {/* CTA + Mobile button */}
            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden lg:inline-flex btn-primary text-sm py-2.5 px-6"
              >
                Start Project
              </Link>

              <button
                id="nav-mobile-toggle"
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden relative w-10 h-10 rounded-xl glass flex items-center justify-center text-gray-300 hover:text-white hover:border-cyan-500/30 transition-all"
              >
                <AnimatePresence mode="wait">
                  {isOpen
                    ? <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}><X size={20} /></motion.span>
                    : <motion.span key="m" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.2 }}><Menu size={20} /></motion.span>
                  }
                </AnimatePresence>
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu — Full screen overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: 'rgba(10,22,40,0.97)', backdropFilter: 'blur(30px)' }}
          >
            {/* Glow orb */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-cyan-500/8 rounded-full blur-[70px] md:blur-[100px] pointer-events-none" />

            <div className="flex flex-col h-full overflow-hidden px-6 pt-28 pb-6">
              <div className="flex-1 overflow-y-auto no-scrollbar space-y-2 pr-1">
                {[...navLinks, { name: 'Contact', path: '/contact' }].map((link, i) => {
                  const isActive = location.pathname === link.path;
                  return (
                    <motion.div
                      key={link.path}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.05, duration: 0.3 }}
                    >
                      <Link
                        to={link.path}
                        className={`flex items-center justify-between px-5 py-4 rounded-2xl transition-all duration-300 ${
                          isActive
                            ? 'bg-gradient-to-r from-cyan-500/15 to-purple-500/10 text-cyan-400 border border-cyan-500/20'
                            : 'text-gray-300 hover:bg-white/5 hover:text-white border border-transparent'
                        }`}
                      >
                        <span className="font-orbitron text-lg font-semibold">{link.name}</span>
                        {isActive && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Bottom CTA */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="pt-4 mt-4 border-t border-white/5 shrink-0"
              >
                <Link to="/contact" className="btn-primary w-full text-base py-4 justify-center">
                  🚀 Start Your Project
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
