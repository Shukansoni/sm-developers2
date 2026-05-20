import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Sparkles } from 'lucide-react';

interface PageHeaderProps {
  title: string;
  subtitle: string;
  breadcrumbs?: { label: string; path?: string }[];
  badge?: string;
}

const PageHeader = ({ title, subtitle, breadcrumbs, badge }: PageHeaderProps) => {
  const words = title.split(' ');

  return (
    <section className="relative pt-36 pb-24 overflow-hidden">
      {/* Layered background */}
      <div className="absolute inset-0 bg-[#0A1628]" />
      <div className="absolute inset-0 grid-bg opacity-25" />
      <div className="absolute inset-0 circuit-bg opacity-15" />

      {/* Gradient orbs */}
      <div className="absolute top-10 left-1/4 w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[140px] md:animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[200px] h-[200px] md:w-[400px] md:h-[400px] bg-purple-500/10 rounded-full blur-[70px] md:blur-[120px] md:animate-pulse" style={{ animationDelay: '1.5s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[100px] md:w-[600px] md:h-[200px] bg-blue-500/5 rounded-full blur-[60px] md:blur-[80px]" />

      {/* Floating geometry */}
      <motion.div
        animate={{ y: [-15, 15, -15], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-28 left-[6%] w-14 h-14 border border-cyan-500/20 rounded-xl hidden md:block"
      />
      <motion.div
        animate={{ y: [12, -12, 12], rotate: [0, -5, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute top-36 right-[8%] w-10 h-10 border border-purple-500/25 rounded-full hidden md:block"
      />
      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
        className="absolute bottom-16 left-[18%] w-8 h-8 bg-blue-500/10 rounded-lg rotate-12 hidden md:block"
      />
      <motion.div
        animate={{ y: [10, -10, 10], rotate: [45, 90, 45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute bottom-20 right-[20%] w-6 h-6 border border-cyan-400/20 rotate-45 hidden md:block"
      />

      {/* Horizontal glow line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/40 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Breadcrumbs */}
        {breadcrumbs && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-2 mb-8 text-sm"
          >
            <Link to="/" className="text-gray-500 hover:text-cyan-400 transition-colors flex items-center gap-1">
              <ArrowLeft size={13} />
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight size={12} className="text-gray-700" />
                {crumb.path
                  ? <Link to={crumb.path} className="text-gray-500 hover:text-cyan-400 transition-colors">{crumb.label}</Link>
                  : <span className="text-cyan-400 font-medium">{crumb.label}</span>
                }
              </span>
            ))}
          </motion.div>
        )}

        {/* Badge */}
        {badge && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.05 }}
            className="flex justify-center mb-6"
          >
            <span className="section-label">
              <Sparkles size={13} />
              {badge}
            </span>
          </motion.div>
        )}

        {/* Title — word-by-word reveal */}
        <motion.h1
          className="font-orbitron text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-tight mb-6"
          aria-label={title}
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              className="inline-block mr-4 gradient-text"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 + i * 0.12, ease: [0.4, 0, 0.2, 1] }}
            >
              {word}
            </motion.span>
          ))}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-space text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed"
        >
          {subtitle}
        </motion.p>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="mt-10 w-24 h-px mx-auto"
          style={{ background: 'linear-gradient(90deg, transparent, #00D9FF, transparent)' }}
        />
      </div>
    </section>
  );
};

export default PageHeader;
