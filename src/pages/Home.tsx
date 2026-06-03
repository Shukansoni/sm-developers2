import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import {
  Code2, Globe, Rocket, Users, Layers, ArrowRight, Zap, Shield, Sparkles,
  Terminal, Database, Cloud, Bot, TrendingUp, ChevronDown, CheckCircle2,
  MonitorSmartphone, Palette, Layout, Hotel, Star
} from 'lucide-react';
import { useState, useEffect } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';

const stats = [
  { icon: Rocket, value: '150+', label: 'Projects Completed', color: '#00D9FF' },
  { icon: Users, value: '100+', label: 'Happy Clients', color: '#8B5CF6' },
  { icon: Layers, value: '50+', label: 'Technologies Used', color: '#3B82F6' },
  { icon: Zap, value: '200+', label: 'Digital Solutions', color: '#EC4899' },
];

const features = [
  { icon: Globe, title: 'Web Development', desc: 'Stunning, responsive websites that convert visitors into customers.', color: '#00D9FF' },
  { icon: Code2, title: 'Software Solutions', desc: 'Custom software built for your unique business needs.', color: '#3B82F6' },
  { icon: Bot, title: 'AI & Automation', desc: 'Intelligent automation systems that streamline operations.', color: '#8B5CF6' },
  { icon: TrendingUp, title: 'Digital Growth', desc: 'Data-driven strategies to scale your digital presence.', color: '#4ADE80' },
  { icon: Hotel, title: 'Hotel Reputation', desc: 'Boost bookings with strategic Google review management & profile optimization.', color: '#F59E0B', isNew: true },
];

const codeLines = [
  { text: '<!DOCTYPE html>', type: 'tag' },
  { text: '<html class="future">', type: 'tag' },
  { text: '  <head>', type: 'tag' },
  { text: '    <title>SM Developers</title>', type: 'string' },
  { text: '    <meta name="innovation" />', type: 'attr' },
  { text: '  </head>', type: 'tag' },
  { text: '  <body className="transforming">', type: 'tag' },
  { text: '    <div id="success">', type: 'tag' },
  { text: '      <h1>Your Future</h1>', type: 'content' },
  { text: '      <p>Starts Here</p>', type: 'content' },
  { text: '    </div>', type: 'tag' },
  { text: '  </body>', type: 'tag' },
  { text: '</html>', type: 'tag' },
];

const processSteps = [
  { title: 'Discovery & Planning', desc: 'We start by understanding your vision, goals, and target audience.' },
  { title: 'UI/UX Design', desc: 'Creating wireframes and stunning interfaces that engage users.' },
  { title: 'Development', desc: 'Writing clean, scalable code using modern technologies.' },
  { title: 'Testing & Launch', desc: 'Rigorous testing to ensure a flawless deployment.' },
];

const Home = () => {
  const isMobile = useIsMobile();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Auto-advance testimonials
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(p => (p + 1) % 3);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const headlineWords = "Transforming Businesses Through Technology & Innovation".split(' ');

  return (
    <div className="relative">
      <SEO 
        title="Home" 
        description="SM Developers is a premium digital agency delivering cutting-edge solutions in Web Development, Software Development, and AI Automation." 
      />
      {/* ── HERO SECTION ────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center pt-20 pb-16 overflow-hidden">
        {/* Background Effects */}
        <div className="absolute inset-0 bg-[#0A1628]" />
        <div className="absolute inset-0 noise-overlay opacity-30" />
        <div className="absolute inset-0 grid-bg opacity-30" />
        
        {/* Orbs */}
        <div className="absolute top-[10%] left-[10%] w-[250px] h-[250px] md:w-[600px] md:h-[600px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[140px] md:animate-pulse" />
        <div className="absolute bottom-[10%] right-[10%] w-[200px] h-[200px] md:w-[500px] md:h-[500px] bg-purple-500/10 rounded-full blur-[70px] md:blur-[120px] md:animate-pulse" style={{ animationDelay: '1s' }} />

        {/* Floating geometric shapes */}
        <motion.div className="absolute top-32 left-[15%] w-16 h-16 border-2 border-cyan-500/30 rounded-xl float-animation hidden md:block" />
        <motion.div className="absolute top-48 right-[12%] w-10 h-10 border-2 border-purple-500/30 rounded-full float-reverse hidden md:block" />
        <motion.div className="absolute bottom-40 left-[20%] w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-lg float-animation float-delay-2 hidden md:block" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-6 text-center lg:text-left z-10">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="section-label mb-6"
              >
                <Sparkles size={14} />
                Premium Digital Agency
              </motion.div>

              <h1 className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.1] mb-6">
                {headlineWords.map((word, i) => (
                  <motion.span
                    key={i}
                    className={`inline-block mr-3 ${['Businesses', 'Technology', 'Innovation'].includes(word) ? 'gradient-text' : 'text-white'}`}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: i * 0.1, ease: [0.4, 0, 0.2, 1] }}
                  >
                    {word}
                  </motion.span>
                ))}
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="font-space text-lg md:text-xl text-gray-400 mb-10 max-w-2xl mx-auto lg:mx-0 leading-relaxed"
              >
                SM Developers delivers cutting-edge solutions in Web Development, Software Development, AI Automation, Branding, and Digital Growth. We turn your vision into reality.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <Link to="/portfolio" className="btn-primary py-4 px-8 text-[15px]">
                  View Projects <ArrowRight size={18} className="ml-2" />
                </Link>
                <Link to="/contact" className="btn-secondary py-4 px-8 text-[15px]">
                  Start Your Project
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="flex items-center justify-center lg:justify-start gap-6 mt-12"
              >
                {[ { icon: Shield, label: 'Secure' }, { icon: Zap, label: 'Fast Delivery' }, { icon: Users, label: '24/7 Support' } ].map((badge, i) => (
                  <div key={i} className="flex items-center gap-2 text-gray-500 font-space text-sm">
                    <badge.icon size={16} className="text-cyan-400" />
                    <span>{badge.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Right Dashboard Mockup */}
            <div className="lg:col-span-6 relative hidden lg:block perspective-1000">
              <motion.div
                initial={{ opacity: 0, rotateY: 15, x: 50 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                transition={{ duration: 1, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="relative z-10 glass-strong rounded-3xl p-6 border border-cyan-500/20 shadow-2xl"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Header Bar */}
                <div className="flex items-center gap-2 mb-6 border-b border-white/5 pb-4">
                  <div className="flex gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-[#FF5F56]" />
                    <div className="w-3 h-3 rounded-full bg-[#FFBD2E]" />
                    <div className="w-3 h-3 rounded-full bg-[#27C93F]" />
                  </div>
                  <span className="ml-4 font-space text-xs text-gray-500">sm-developers-dashboard</span>
                </div>

                {/* Code Preview */}
                <div className="bg-[#050D1A] rounded-xl p-5 font-space text-sm mb-6 border border-white/5 shadow-inner">
                  {codeLines.map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 1 + i * 0.05 }}
                      className="flex"
                    >
                      <span className="text-gray-600 w-6 shrink-0 select-none">{i + 1}</span>
                      <span className={
                        line.type === 'tag' ? 'text-gray-400' :
                        line.type === 'string' ? 'text-green-400' :
                        line.type === 'attr' ? 'text-purple-400' :
                        'text-white font-bold'
                      }>{line.text}</span>
                    </motion.div>
                  ))}
                </div>

                {/* Stats row */}
                <div className="grid grid-cols-3 gap-4">
                  {[ { l: 'Traffic', v: '+127%' }, { l: 'Conversion', v: '+89%' }, { l: 'Revenue', v: '+234%' } ].map((s, i) => (
                    <div key={i} className="glass rounded-xl p-3 text-center bg-gradient-to-br from-cyan-500/5 to-purple-500/5">
                      <div className="font-space text-[10px] text-gray-400 uppercase tracking-widest">{s.l}</div>
                      <div className="font-orbitron text-lg font-bold text-green-400 mt-1">{s.v}</div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Floating badges */}
              <motion.div className="absolute -top-6 -right-6 glass rounded-2xl p-4 border border-purple-500/30 neon-glow-purple z-20 float-animation">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                    <Bot size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="font-space text-[10px] text-purple-300 uppercase tracking-wider">AI Powered</div>
                    <div className="font-orbitron text-sm font-bold text-white">Automation Active</div>
                  </div>
                </div>
              </motion.div>

              <motion.div className="absolute -bottom-8 -left-8 glass rounded-2xl p-4 border border-cyan-500/30 neon-glow-cyan z-20 float-reverse">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                    <Cloud size={20} className="text-white" />
                  </div>
                  <div>
                    <div className="font-space text-[10px] text-cyan-300 uppercase tracking-wider">Cloud Deployed</div>
                    <div className="font-orbitron text-sm font-bold text-white">99.9% Uptime</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll down indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center"
        >
          <span className="font-space text-[10px] text-gray-500 uppercase tracking-widest mb-2">Scroll Down</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}>
            <ChevronDown size={16} className="text-cyan-400" />
          </motion.div>
        </motion.div>
      </section>

      {/* ── STATS SECTION ───────────────────────────────────────────── */}
      <section className="py-20 relative border-y border-white/5 bg-gradient-to-b from-[#0A1628] to-[#0D1B2E]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={isMobile ? false : { opacity: 0, y: 30 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: i * 0.1 }}
                className="glass-card rounded-3xl p-8 text-center group"
              >
                <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-[#0A1628] border border-white/5 flex items-center justify-center group-hover:scale-110 transition-transform duration-500 shadow-inner">
                  <stat.icon size={28} style={{ color: stat.color }} />
                </div>
                <h3 className="font-orbitron text-4xl lg:text-5xl font-black mb-2" style={{ color: stat.color }}>
                  {stat.value}
                </h3>
                <p className="font-space text-sm text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES PREVIEW ──────────────────────────────────────── */}
      <section className="py-28 relative overflow-hidden bg-[#0A1628]">
        <div className="absolute inset-0 circuit-bg opacity-15" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          <div className="text-center mb-20">
            <span className="section-label mb-5">What We Do</span>
            <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-6">
              <span className="gradient-text">Powerful Solutions</span><br />for Modern Businesses
            </h2>
            <p className="font-space text-gray-400 text-lg max-w-2xl mx-auto">
              From concept to deployment, we deliver end-to-end digital solutions that drive growth and elevate your brand.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={isMobile ? false : { opacity: 0, y: 30 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: i * 0.1 }}
                className="service-card glass rounded-3xl p-8 group flex flex-col relative overflow-hidden"
              >
                {/* Colored glow orb per card */}
                <div
                  className="absolute top-0 right-0 w-32 h-32 rounded-full blur-3xl opacity-0 group-hover:opacity-20 transition-opacity duration-500 pointer-events-none"
                  style={{ background: feature.color }}
                />

                {/* "New" badge for Hotel Reputation */}
                {'isNew' in feature && feature.isNew && (
                  <span className="absolute top-4 right-4 text-[10px] font-space font-bold uppercase tracking-widest px-2 py-0.5 rounded-full border"
                    style={{ color: feature.color, borderColor: `${feature.color}55`, background: `${feature.color}15` }}
                  >
                    New
                  </span>
                )}

                <div
                  className="w-14 h-14 rounded-2xl border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ background: `${feature.color}18` }}
                >
                  <feature.icon size={26} style={{ color: feature.color }} className="transition-colors" />
                </div>
                <h3 className="font-orbitron text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="font-space text-gray-400 text-sm leading-relaxed mb-6 flex-1">{feature.desc}</p>
                <Link
                  to={`/services#${'isNew' in feature && feature.isNew ? 'hotel-reputation' : 'web-dev'}`}
                  className="inline-flex items-center text-sm font-space font-semibold opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{ color: feature.color }}
                >
                  Learn More <ArrowRight size={14} className="ml-1" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-16">
            <Link to="/services" className="btn-secondary px-8 py-3.5">
              Explore All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ── PROCESS TIMELINE ──────────────────────────────────────── */}
      <section className="py-28 relative bg-[#0D1B2E]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="text-center mb-20">
            <span className="section-label mb-5">How We Work</span>
            <h2 className="font-orbitron text-3xl md:text-5xl font-black mb-6">
              Our Proven <span className="gradient-text">Process</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-4 gap-8 relative">
            {/* Desktop connecting line */}
            <div className="hidden md:block absolute top-[40px] left-10 right-10 h-0.5 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20" />

            {processSteps.map((step, i) => (
              <motion.div
                key={i}
                initial={isMobile ? false : { opacity: 0, y: 30 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: i * 0.1 }}
                className="relative pt-6 md:pt-0 text-center"
              >
                <div className="w-20 h-20 mx-auto bg-[#0A1628] border-2 border-cyan-500/30 rounded-full flex items-center justify-center mb-6 relative z-10 shadow-[0_0_30px_rgba(0,217,255,0.15)] text-2xl font-orbitron font-black text-cyan-400">
                  0{i + 1}
                </div>
                <h3 className="font-orbitron text-lg font-bold text-white mb-3">{step.title}</h3>
                <p className="font-space text-sm text-gray-400">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECHNOLOGIES MARQUEE ──────────────────────────────────── */}
      <section className="py-20 bg-[#0A1628] border-y border-white/5 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12 text-center">
          <h3 className="font-space text-sm text-gray-500 uppercase tracking-widest font-medium">Powered by Industry Leading Tech</h3>
        </div>
        
        <div className="relative flex overflow-hidden group">
          <div className="marquee-track marquee-left gap-8 px-4">
            {['React', 'Node.js', 'TypeScript', 'TailwindCSS', 'Next.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Figma'].map((tech, i) => (
              <div key={i} className="px-6 py-3 rounded-xl glass border-white/5 text-gray-400 font-orbitron text-sm font-semibold whitespace-nowrap hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-default">
                {tech}
              </div>
            ))}
            {/* Duplicate for infinite loop */}
            {['React', 'Node.js', 'TypeScript', 'TailwindCSS', 'Next.js', 'MongoDB', 'PostgreSQL', 'AWS', 'Docker', 'Figma'].map((tech, i) => (
              <div key={i + 10} className="px-6 py-3 rounded-xl glass border-white/5 text-gray-400 font-orbitron text-sm font-semibold whitespace-nowrap hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-default">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;
