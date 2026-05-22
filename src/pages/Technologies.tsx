import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { Cpu, Shield, Zap, RefreshCw } from 'lucide-react';

const technologies = [
  { name: 'React', category: 'Frontend', color: 'from-[#61DAFB] to-[#00B4D8]', shadow: 'rgba(97, 218, 251, 0.4)', icon: '⚛️' },
  { name: 'Next.js', category: 'Frontend', color: 'from-gray-300 to-white', shadow: 'rgba(255, 255, 255, 0.4)', icon: '▲' },
  { name: 'TypeScript', category: 'Frontend', color: 'from-[#3178C6] to-[#2563EB]', shadow: 'rgba(49, 120, 198, 0.4)', icon: 'TS' },
  { name: 'Tailwind CSS', category: 'Frontend', color: 'from-[#38B2AC] to-[#0D9488]', shadow: 'rgba(56, 178, 172, 0.4)', icon: '🌊' },
  { name: 'Framer Motion', category: 'Frontend', color: 'from-[#FF0055] to-[#E11D48]', shadow: 'rgba(255, 0, 85, 0.4)', icon: '🎭' },
  { name: 'Three.js', category: 'Frontend', color: 'from-gray-400 to-gray-200', shadow: 'rgba(156, 163, 175, 0.4)', icon: '🧊' },

  { name: 'Node.js', category: 'Backend', color: 'from-[#339933] to-[#16A34A]', shadow: 'rgba(51, 153, 51, 0.4)', icon: '🟢' },
  { name: 'Express.js', category: 'Backend', color: 'from-gray-500 to-gray-400', shadow: 'rgba(107, 114, 128, 0.4)', icon: '🚂' },
  { name: 'PHP', category: 'Backend', color: 'from-[#777BB4] to-[#4F46E5]', shadow: 'rgba(119, 123, 180, 0.4)', icon: '🐘' },
  { name: 'Python', category: 'Backend', color: 'from-[#3776AB] to-[#FFD43B]', shadow: 'rgba(55, 118, 171, 0.4)', icon: '🐍' },
  
  { name: 'MongoDB', category: 'Database', color: 'from-[#47A248] to-[#22C55E]', shadow: 'rgba(71, 162, 72, 0.4)', icon: '🍃' },
  { name: 'PostgreSQL', category: 'Database', color: 'from-[#336791] to-[#2563EB]', shadow: 'rgba(51, 103, 145, 0.4)', icon: '🐘' },
  { name: 'MySQL', category: 'Database', color: 'from-[#4479A1] to-[#F29111]', shadow: 'rgba(68, 121, 161, 0.4)', icon: '🐬' },
  { name: 'Redis', category: 'Database', color: 'from-[#DC382D] to-[#EF4444]', shadow: 'rgba(220, 56, 45, 0.4)', icon: '⚡' },
  
  { name: 'Docker', category: 'DevOps', color: 'from-[#2496ED] to-[#3B82F6]', shadow: 'rgba(36, 150, 237, 0.4)', icon: '🐳' },
  { name: 'AWS', category: 'DevOps', color: 'from-[#FF9900] to-[#F59E0B]', shadow: 'rgba(255, 153, 0, 0.4)', icon: '☁️' },
  { name: 'Git', category: 'DevOps', color: 'from-[#F05032] to-[#EF4444]', shadow: 'rgba(240, 80, 50, 0.4)', icon: '🌲' },
  { name: 'CI/CD', category: 'DevOps', color: 'from-[#2088FF] to-[#3B82F6]', shadow: 'rgba(32, 136, 255, 0.4)', icon: '🔄' },

  { name: 'Figma', category: 'Design', color: 'from-[#F24E1E] via-[#A259FF] to-[#1ABCFE]', shadow: 'rgba(162, 89, 255, 0.4)', icon: '🎨' },
  { name: 'Adobe CC', category: 'Design', color: 'from-[#FF0000] to-[#990000]', shadow: 'rgba(255, 0, 0, 0.4)', icon: '✒️' }
];

const categories = ['All', 'Frontend', 'Backend', 'Database', 'DevOps', 'Design'];

const features = [
  { icon: Zap, title: 'High Performance', desc: 'Optimized tech stacks that deliver lightning-fast load times and seamless user experiences.' },
  { icon: Shield, title: 'Secure by Design', desc: 'Enterprise-grade security protocols implemented at every layer of our applications.' },
  { icon: Cpu, title: 'Scalable Architecture', desc: 'Cloud-native infrastructure built to grow seamlessly with your business needs.' },
  { icon: RefreshCw, title: 'Modern Ecosystem', desc: 'Always utilizing the latest stable frameworks for future-proof digital solutions.' }
];

const Technologies = () => {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState('All');

  const filteredTech = activeTab === 'All' 
    ? technologies 
    : technologies.filter(t => t.category === activeTab);

  return (
    <div className="relative bg-[#0A1628]">
      <SEO 
        title="Technologies" 
        description="Discover the cutting-edge technologies, frameworks, and databases we use to build scalable, high-performance digital products." 
      />
      <PageHeader 
        title="Our Tech Stack"
        subtitle="We leverage the latest and most powerful technologies to build secure, scalable, and high-performance digital solutions."
        breadcrumbs={[{ label: 'Technologies' }]}
        badge="The Engine"
      />

      {/* ── FILTER TABS ────────────────────────────────────────────────── */}
      <section className="pt-10 pb-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveTab(category)}
                className="relative px-6 py-3 rounded-full font-space text-sm font-medium transition-all duration-300 overflow-hidden group"
              >
                {activeTab === category && (
                  <motion.span
                    layoutId="techTab"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 neon-glow-cyan"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 ${activeTab === category ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                  {category}
                </span>
                {activeTab !== category && (
                  <span className="absolute inset-0 rounded-full border border-white/10 group-hover:border-cyan-500/30 transition-colors" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── TECH GRID ──────────────────────────────────────────────────── */}
      <section className="pb-32 relative overflow-hidden min-h-[400px]">
        <div className="absolute inset-0 grid-bg opacity-10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            <motion.div layout className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6">
              {filteredTech.map((tech) => (
                <motion.div
                  layout
                  key={tech.name}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.4 }}
                  className="group relative"
                >
                  <div 
                    className="glass rounded-2xl p-6 text-center border border-white/5 transition-all duration-500 hover:-translate-y-2"
                    style={{ '--hover-glow': tech.shadow } as any}
                  >
                    {/* Dynamic Hover Glow */}
                    <div 
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"
                      style={{ boxShadow: `0 20px 40px ${tech.shadow}` }}
                    />
                    
                    <div className="w-16 h-16 mx-auto mb-4 rounded-xl bg-[#0D1B2E] border border-white/10 flex items-center justify-center text-3xl font-bold shadow-inner group-hover:scale-110 transition-transform duration-500 relative overflow-hidden">
                      {/* Inner gradient sweep */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${tech.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                      
                      <span className="relative z-10 filter drop-shadow-md">
                        {tech.icon}
                      </span>
                    </div>
                    
                    <h3 className={`font-orbitron font-bold text-white mb-1 group-hover:bg-gradient-to-r group-hover:${tech.color} group-hover:bg-clip-text group-hover:text-transparent transition-all`}>
                      {tech.name}
                    </h3>
                    <p className="font-space text-xs text-gray-500 uppercase tracking-widest">
                      {tech.category}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* ── WHY OUR STACK ────────────────────────────────────────────── */}
      <section className="py-32 relative bg-[#0D1B2E]">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="section-label mb-5">Architecture</span>
            <h2 className="font-orbitron text-4xl lg:text-5xl font-black">
              Why Our <span className="gradient-text">Stack Matters</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={isMobile ? false : { opacity: 0, y: 30 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: i * 0.1 }}
                className="glass-card rounded-[2rem] p-8 text-center group hover:border-cyan-500/30"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 group-hover:bg-cyan-500/20">
                  <feature.icon size={28} className="text-cyan-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="font-orbitron text-xl font-bold text-white mb-4">{feature.title}</h3>
                <p className="font-space text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Technologies;
