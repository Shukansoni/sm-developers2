import { motion, useScroll, useTransform } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import {
  MessageSquare, Lightbulb, PenTool, Code2, ShieldCheck, Rocket, 
  ArrowRight, FileText, Layout, Database, CheckCircle
} from 'lucide-react';

const processSteps = [
  {
    icon: MessageSquare,
    title: 'Discovery & Consultation',
    desc: 'We begin by understanding your business goals, target audience, and technical requirements. This foundation ensures our solution aligns perfectly with your vision.',
    color: 'from-cyan-400 to-blue-500',
    shadow: 'rgba(0, 217, 255, 0.3)',
    deliverables: ['Requirements Document', 'Project Timeline', 'Cost Estimation']
  },
  {
    icon: Lightbulb,
    title: 'Strategy & Planning',
    desc: 'Our experts map out the optimal technical architecture, choose the right tech stack, and create a comprehensive roadmap for development.',
    color: 'from-blue-500 to-purple-500',
    shadow: 'rgba(59, 130, 246, 0.3)',
    deliverables: ['System Architecture', 'Tech Stack Selection', 'Milestone Planning']
  },
  {
    icon: PenTool,
    title: 'UI/UX Design',
    desc: 'We craft intuitive, engaging, and beautiful user interfaces. Our designs focus on user experience, conversion optimization, and brand consistency.',
    color: 'from-purple-500 to-pink-500',
    shadow: 'rgba(168, 85, 247, 0.3)',
    deliverables: ['Wireframes', 'Interactive Prototypes', 'Design System']
  },
  {
    icon: Code2,
    title: 'Development & Implementation',
    desc: 'Our developers write clean, scalable, and secure code. We follow agile methodologies, providing you with regular updates and functional prototypes.',
    color: 'from-pink-500 to-red-500',
    shadow: 'rgba(236, 72, 153, 0.3)',
    deliverables: ['Frontend Code', 'Backend Systems', 'API Integration']
  },
  {
    icon: ShieldCheck,
    title: 'Testing & Quality Assurance',
    desc: 'Rigorous testing across multiple devices and browsers. We ensure your application is bug-free, secure, and performs optimally under load.',
    color: 'from-red-500 to-orange-500',
    shadow: 'rgba(239, 68, 68, 0.3)',
    deliverables: ['QA Reports', 'Security Audit', 'Performance Testing']
  },
  {
    icon: Rocket,
    title: 'Deployment & Support',
    desc: 'Smooth deployment to production environments. Post-launch, we provide continuous monitoring, maintenance, and support to ensure long-term success.',
    color: 'from-orange-500 to-yellow-500',
    shadow: 'rgba(249, 115, 22, 0.3)',
    deliverables: ['Live Application', 'Documentation', 'Support SLA']
  }
];

const Process = () => {
  const isMobile = useIsMobile();
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <div className="relative bg-[#0A1628]">
      <SEO 
        title="Our Process" 
        description="Learn about our systematic, agile development process. From discovery to deployment, we ensure transparency and quality at every step." 
      />
      <PageHeader 
        title="Our Process"
        subtitle="We follow a systematic, agile approach to turn your vision into a successful digital reality. Transparency and quality at every step."
        breadcrumbs={[{ label: 'Process' }]}
        badge="How We Work"
      />

      <section className="py-24 relative overflow-hidden" ref={containerRef}>
        <div className="absolute inset-0 circuit-bg opacity-10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative max-w-5xl mx-auto">
            
            {/* ── CENTRAL ANIMATED LINE ── */}
            <div className="absolute left-[38px] md:left-1/2 top-0 bottom-0 w-1.5 bg-white/5 -translate-x-1/2 rounded-full hidden md:block" />
            <motion.div
              className="absolute left-[38px] md:left-1/2 top-0 w-1.5 bg-gradient-to-b from-cyan-400 via-purple-500 to-pink-500 -translate-x-1/2 rounded-full origin-top hidden md:block"
              style={{ height: lineHeight }}
            />

            <div className="space-y-24">
              {processSteps.map((step, index) => {
                const isEven = index % 2 === 0;

                return (
                  <motion.div
                    key={index}
                    initial={isMobile ? false : { opacity: 0, y: 50 }}
                    whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                    viewport={isMobile ? undefined : { once: true, margin: "-100px" }}
                    transition={isMobile ? undefined : { duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
                    className={`relative flex flex-col md:flex-row items-center gap-8 md:gap-0 ${isEven ? '' : 'md:flex-row-reverse'}`}
                  >
                    
                    {/* Content Box */}
                    <div className={`w-full md:w-5/12 ${isEven ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'} relative z-10`}>
                      <div className="glass-card rounded-[2rem] p-8 md:p-10 border border-white/5 group hover:border-white/20 transition-all duration-500 hover:-translate-y-2">
                        
                        {/* Mobile Icon (hidden on desktop) */}
                        <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 md:hidden shadow-lg`} style={{ boxShadow: `0 10px 30px ${step.shadow}` }}>
                          <step.icon size={28} className="text-white" />
                        </div>

                        <div className={`inline-block px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-gray-300 font-space text-xs font-bold uppercase tracking-widest mb-6 ${isEven ? 'md:ml-auto' : ''}`}>
                          Phase 0{index + 1}
                        </div>
                        
                        <h3 className="font-orbitron text-2xl lg:text-3xl font-black text-white mb-4 group-hover:text-cyan-400 transition-colors">
                          {step.title}
                        </h3>
                        
                        <p className="font-space text-gray-400 leading-relaxed mb-8">
                          {step.desc}
                        </p>

                        {/* Deliverables List */}
                        <div className={`flex flex-col gap-3 ${isEven ? 'md:items-end' : 'md:items-start'}`}>
                          <span className="font-space text-xs text-gray-500 uppercase tracking-widest font-semibold mb-1">Deliverables</span>
                          {step.deliverables.map((item, i) => (
                            <div key={i} className={`flex items-center gap-3 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                              <CheckCircle size={16} className="text-cyan-400 shrink-0" />
                              <span className="font-space text-sm text-gray-300">{item}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Central Icon Node (Desktop Only) */}
                    <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-[100px] justify-center z-20">
                      <div className="relative group perspective-1000">
                        <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-2xl blur-xl opacity-40 group-hover:opacity-80 transition-opacity duration-500`} />
                        <div className={`w-20 h-20 rounded-2xl bg-[#0A1628] border-2 border-white/10 relative z-10 flex items-center justify-center transform transition-transform duration-500 group-hover:rotate-y-180`}>
                          {/* Front */}
                          <div className="absolute inset-0 flex items-center justify-center backface-hidden">
                            <step.icon size={32} className="text-white" />
                          </div>
                          {/* Back */}
                          <div className={`absolute inset-0 bg-gradient-to-br ${step.color} rounded-[14px] flex items-center justify-center backface-hidden rotate-y-180`}>
                            <span className="font-orbitron text-2xl font-black text-white">0{index + 1}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Empty Space for alignment */}
                    <div className="hidden md:block md:w-5/12" />
                    
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};

export default Process;
