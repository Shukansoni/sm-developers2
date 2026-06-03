import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { Mail, Instagram, Github, ArrowUpRight, Heart, ArrowUp, MapPin, Phone } from 'lucide-react';

const Footer = () => {
  const isMobile = useIsMobile();
  const year = new Date().getFullYear();

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative pt-24 pb-8 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#050d1a] to-transparent" />
      <div className="absolute inset-0 circuit-bg opacity-20" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent" />

      {/* Scan line decoration */}
      <motion.div
        initial={{ x: '-100%' }}
        animate={{ x: '100%' }}
        transition={{ duration: 4, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
        className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-purple-500/60 to-transparent"
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* CTA Strip */}
        <div className="mb-20">
          <motion.div
            initial={isMobile ? false : { opacity: 0, y: 30 }}
            whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
            viewport={isMobile ? undefined : { once: true }}
            className="glass-strong rounded-3xl p-10 md:p-14 relative overflow-hidden text-center"
          >
            {/* Glow orb */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[125px] md:w-[600px] md:h-[250px] bg-purple-500/15 rounded-full blur-[70px] md:blur-[100px] pointer-events-none" />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[100px] md:w-[400px] md:h-[200px] bg-cyan-500/10 rounded-full blur-[50px] md:blur-[80px] pointer-events-none" />

            <div className="relative">
              <span className="section-label mb-5 inline-flex">Ready to Build?</span>
              <h2 className="font-orbitron text-3xl md:text-4xl lg:text-5xl font-black mb-4">
                Let's Create Something{' '}
                <span className="gradient-text">Extraordinary</span>
              </h2>
              <p className="font-space text-gray-400 text-lg max-w-2xl mx-auto mb-8">
                Your vision, our expertise. Together we build future-ready digital experiences that transform businesses.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="btn-primary text-base px-8 py-3.5">
                  Start Your Project →
                </Link>
                <Link to="/portfolio" className="btn-secondary text-base px-8 py-3.5">
                  View Our Work
                </Link>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-5 group">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform" style={{ boxShadow: '0 0 20px rgba(0,217,255,0.3)' }}>
                <span className="font-orbitron text-xl font-black text-white tracking-tighter">SM</span>
              </div>
              <div>
                <div className="font-orbitron text-lg font-bold gradient-text">SM Developers</div>
                <div className="font-space text-[10px] text-gray-500 tracking-widest uppercase">Digital Innovation Studio</div>
              </div>
            </Link>
            <p className="font-space text-gray-500 text-sm leading-relaxed mb-6">
              Transforming businesses through cutting-edge technology. Building the digital future, one innovation at a time.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: 'https://www.instagram.com/developer_sm?igsh=bHp6Mnd1c3E0Mjlh', color: '#EC4899', label: 'Instagram' },
                { icon: Github,    href: 'https://github.com/Shukansoni', color: '#94A3B8', label: 'GitHub' },
                { icon: Mail,      href: 'mailto:smdeveloper010@gmail.com', color: '#00D9FF', label: 'Email' },
              ].map(({ icon: Icon, href, color, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target={href.startsWith('http') ? '_blank' : undefined}
                  rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  aria-label={label}
                  whileHover={{ scale: 1.1, y: -3 }}
                  className="w-10 h-10 rounded-xl glass flex items-center justify-center transition-all duration-300"
                  style={{ color }}
                >
                  <Icon size={17} />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-orbitron text-xs font-semibold text-white uppercase tracking-widest mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { name: 'Home', path: '/' },
                { name: 'About Us', path: '/about' },
                { name: 'Our Services', path: '/services' },
                { name: 'Portfolio', path: '/portfolio' },
                { name: 'Our Team', path: '/team' },
                { name: 'Contact', path: '/contact' },
              ].map(link => (
                <li key={link.path}>
                  <Link to={link.path} className="group flex items-center gap-2 font-space text-sm text-gray-500 hover:text-cyan-400 transition-colors duration-300">
                    <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity -rotate-45 text-cyan-400" />
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-orbitron text-xs font-semibold text-white uppercase tracking-widest mb-6">Services</h3>
            <ul className="space-y-3">
              {[
                { name: 'Hotel Reputation Management', path: '/services#hotel-reputation' },
                { name: 'Web Development', path: '/services' },
                { name: 'Software Development', path: '/services' },
                { name: 'E-Commerce', path: '/services' },
                { name: 'AI & Automation', path: '/services' },
                { name: 'Digital Marketing', path: '/services' },
                { name: 'SEO Optimization', path: '/services' },
                { name: 'Graphics & Media', path: '/services' },
              ].map(s => (
                <li key={s.name}>
                  <Link to={s.path} className="group flex items-center gap-2 font-space text-sm text-gray-500 hover:text-cyan-400 transition-colors duration-300">
                    <ArrowUpRight size={13} className="opacity-0 group-hover:opacity-100 transition-opacity -rotate-45 text-cyan-400" />
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-orbitron text-xs font-semibold text-white uppercase tracking-widest mb-6">Get In Touch</h3>
            <div className="space-y-4">
              <a href="mailto:smdeveloper010@gmail.com" className="flex items-center gap-3 font-space text-sm text-gray-500 hover:text-cyan-400 transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center shrink-0 group-hover:border-cyan-500/40 transition-colors">
                  <Mail size={15} className="text-cyan-400" />
                </div>
                smdeveloper010@gmail.com
              </a>
              <a href="https://www.instagram.com/developer_sm" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 font-space text-sm text-gray-500 hover:text-pink-400 transition-colors group">
                <div className="w-9 h-9 rounded-lg bg-pink-500/10 border border-pink-500/20 flex items-center justify-center shrink-0 group-hover:border-pink-500/40 transition-colors">
                  <Instagram size={15} className="text-pink-400" />
                </div>
                @developer_sm
              </a>
              <div className="flex items-center gap-3 font-space text-sm text-gray-500">
                <div className="w-9 h-9 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center justify-center shrink-0">
                  <MapPin size={15} className="text-green-400" />
                </div>
                Available Worldwide 🌍
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-space text-xs text-gray-600 flex items-center gap-1">
            © {year} SM Developers. Crafted with <Heart size={12} className="text-red-500 fill-red-500 mx-0.5" /> & Code
          </p>
          <div className="flex items-center gap-5 text-xs text-gray-600 font-space">
            <span>Built with React + TypeScript</span>
            <span className="w-1 h-1 rounded-full bg-cyan-400/40" />
            <span>Powered by Innovation</span>
          </div>
          {/* Back to top */}
          <motion.button
            onClick={scrollTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-500 hover:text-cyan-400 hover:border-cyan-500/30 transition-all"
            aria-label="Back to top"
          >
            <ArrowUp size={16} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
