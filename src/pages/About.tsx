import { motion, useScroll, useTransform } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import {
  Target, Eye, Lightbulb, Award, Users, Rocket,
  CheckCircle2, ArrowRight, Globe, Code2, Bot,
  TrendingUp, Palette, Search, Shield, Zap
} from 'lucide-react';

const services = [
  { icon: Globe, title: 'Web Development', color: 'from-cyan-400 to-blue-500' },
  { icon: Code2, title: 'Software Development', color: 'from-blue-500 to-purple-500' },
  { icon: Bot, title: 'AI Automation', color: 'from-purple-500 to-pink-500' },
  { icon: Palette, title: 'Branding', color: 'from-pink-400 to-orange-500' },
  { icon: Search, title: 'SEO Optimization', color: 'from-green-400 to-cyan-500' },
  { icon: TrendingUp, title: 'Digital Growth', color: 'from-yellow-400 to-red-500' },
];


const timeline = [
  { year: '2022', title: 'The Inception', desc: 'Founded with a vision to revolutionize the digital landscape.' },
  { year: '2023', title: 'AI Integration', desc: 'Pioneered AI-powered solutions for business automation.' },
  { year: '2024', title: 'Global Reach', desc: 'Expanded services internationally with clients worldwide.' },
  { year: '2025', title: 'Innovation Hub', desc: 'Established as a leading digital innovation studio.' }
];

const whyChooseUs = [
  { icon: Shield, title: 'Trusted Quality', desc: 'Delivering enterprise-grade solutions with rigorous quality assurance.' },
  { icon: Users, title: 'Expert Team', desc: 'A dedicated team of senior developers, designers, and strategists.' },
  { icon: Zap, title: 'Fast Delivery', desc: 'Agile methodologies ensuring rapid and efficient project completion.' },
  { icon: Globe, title: 'Global Standards', desc: 'Adhering to international best practices in coding and design.' }
];

const About = () => {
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
        title="About Us" 
        description="Learn about SM Developers, our mission, vision, and the journey of building future-ready digital experiences." 
      />
      <PageHeader 
        title="About Us"
        subtitle="Discover the story behind SM Developers — a premium digital agency dedicated to transforming businesses through technology and innovation."
        breadcrumbs={[{ label: 'About Us' }]}
        badge="Our Story"
      />

      {/* ── WHO WE ARE ────────────────────────────────────────────── */}
      <section className="py-32 relative overflow-hidden bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left */}
            <motion.div
              initial={isMobile ? false : { opacity: 0, x: -40 }}
              whileInView={isMobile ? undefined : { opacity: 1, x: 0 }}
              viewport={isMobile ? undefined : { once: true }}
              transition={isMobile ? undefined : { duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            >
              <h2 className="font-orbitron text-4xl lg:text-5xl font-black mb-8 leading-tight">
                A Premium Digital Agency <br />
                <span className="gradient-text">Focused on Excellence</span>
              </h2>
              <p className="font-space text-gray-400 text-lg leading-relaxed mb-6">
                SM Developers is a forward-thinking digital agency that specializes in creating exceptional digital experiences. We combine creativity with technical expertise to deliver solutions that drive real business results.
              </p>
              <p className="font-space text-gray-400 text-lg leading-relaxed mb-10">
                From stunning websites and powerful software applications to intelligent AI automation systems, we provide comprehensive digital solutions that help businesses thrive in the modern world.
              </p>

              <div className="flex flex-wrap gap-3">
                {services.map((service, i) => (
                  <div key={i} className={`flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r ${service.color} bg-opacity-10 border border-white/5`}>
                    <service.icon size={16} className="text-white" />
                    <span className="font-space text-sm font-medium text-white">{service.title}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Right Visual */}
            <motion.div
              initial={isMobile ? false : { opacity: 0, scale: 0.9, rotateY: -15 }}
              whileInView={isMobile ? undefined : { opacity: 1, scale: 1, rotateY: 0 }}
              viewport={isMobile ? undefined : { once: true }}
              transition={isMobile ? undefined : { duration: 1, ease: [0.4, 0, 0.2, 1] }}
              className="relative perspective-1000"
            >
              <div className="glass-strong rounded-[2.5rem] p-8 border border-cyan-500/20 shadow-2xl relative z-10" style={{ transformStyle: 'preserve-3d' }}>
                <div className="grid grid-cols-2 gap-4">
                  {services.slice(0, 4).map((service, i) => (
                    <motion.div
                      key={i}
                      whileHover={{ scale: 1.05, y: -5 }}
                      className={`p-8 rounded-3xl bg-gradient-to-br ${service.color} bg-opacity-10 border border-white/5`}
                    >
                      <service.icon size={36} className="mb-4 text-white" />
                      <h4 className="font-space font-bold text-white leading-tight">{service.title}</h4>
                    </motion.div>
                  ))}
                </div>

                {/* Floating Experience Badge */}
                <motion.div
                  className="absolute -top-8 -right-8 glass rounded-3xl p-6 border border-purple-500/30 neon-glow-purple shadow-xl z-20"
                  animate={{ y: [-10, 10, -10] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center">
                      <Award size={28} className="text-white" />
                    </div>
                    <div>
                      <div className="font-space text-xs text-purple-300 uppercase tracking-widest">Experience</div>
                      <div className="font-orbitron text-2xl font-black text-white">5+ Years</div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── MISSION & VISION ──────────────────────────────────────── */}
      <section className="py-24 relative bg-[#0D1B2E]">
        <div className="absolute inset-0 circuit-bg opacity-15" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 30 }}
              whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
              viewport={isMobile ? undefined : { once: true }}
              className="glass-card rounded-[2.5rem] p-12 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-36 h-36 md:w-64 md:h-64 bg-cyan-500/10 rounded-full blur-[50px] md:blur-[80px] group-hover:bg-cyan-500/20 transition-colors duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center mb-8 shadow-lg shadow-cyan-500/25 group-hover:scale-110 transition-transform duration-500">
                  <Target size={36} className="text-white" />
                </div>
                <h3 className="font-orbitron text-3xl font-black text-white mb-6">Our Mission</h3>
                <p className="font-space text-gray-400 text-lg leading-relaxed">
                  To empower businesses with innovative digital solutions that drive growth, efficiency, and success. We are committed to delivering excellence in every project we undertake, turning complex challenges into elegant solutions.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={isMobile ? false : { opacity: 0, y: 30 }}
              whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
              viewport={isMobile ? undefined : { once: true }}
              transition={isMobile ? undefined : { delay: 0.1 }}
              className="glass-card rounded-[2.5rem] p-12 relative overflow-hidden group"
            >
              <div className="absolute top-0 right-0 w-36 h-36 md:w-64 md:h-64 bg-purple-500/10 rounded-full blur-[50px] md:blur-[80px] group-hover:bg-purple-500/20 transition-colors duration-500" />
              <div className="relative z-10">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-purple-400 to-pink-500 flex items-center justify-center mb-8 shadow-lg shadow-purple-500/25 group-hover:scale-110 transition-transform duration-500">
                  <Eye size={36} className="text-white" />
                </div>
                <h3 className="font-orbitron text-3xl font-black text-white mb-6">Our Vision</h3>
                <p className="font-space text-gray-400 text-lg leading-relaxed">
                  To be the global leader in digital innovation, recognized for transforming ideas into impactful digital realities that shape the future of business and technology across industries worldwide.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────────────── */}
      <section className="py-32 relative bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <span className="section-label mb-5">Why Choose Us</span>
            <h2 className="font-orbitron text-4xl lg:text-5xl font-black">
              The <span className="gradient-text">SM Developers</span> Advantage
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {whyChooseUs.map((item, i) => (
              <motion.div
                key={i}
                initial={isMobile ? false : { opacity: 0, y: 30 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: i * 0.1 }}
                className="service-card glass rounded-3xl p-8 text-center group"
              >
                <div className="w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br from-cyan-500/10 to-purple-500/10 border border-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <item.icon size={36} className="text-cyan-400 group-hover:text-purple-400 transition-colors" />
                </div>
                <h3 className="font-orbitron text-xl font-bold text-white mb-4">{item.title}</h3>
                <p className="font-space text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR JOURNEY (TIMELINE) ────────────────────────────────── */}
      <section className="py-32 relative overflow-hidden bg-[#0D1B2E]" ref={containerRef}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-24">
            <span className="section-label mb-5">Our Journey</span>
            <h2 className="font-orbitron text-4xl lg:text-5xl font-black">
              Building the <span className="gradient-text">Future</span>, Step by Step
            </h2>
          </div>

          <div className="relative max-w-4xl mx-auto">
            {/* Draw-on-scroll connecting line */}
            <div className="absolute left-[38px] md:left-1/2 top-0 bottom-0 w-1 bg-white/5 -translate-x-1/2 rounded-full" />
            <motion.div
              className="absolute left-[38px] md:left-1/2 top-0 w-1 bg-gradient-to-b from-cyan-400 via-purple-500 to-blue-500 -translate-x-1/2 rounded-full origin-top"
              style={{ height: lineHeight }}
            />

            <div className="space-y-16">
              {timeline.map((item, index) => (
                <motion.div
                  key={index}
                  initial={isMobile ? false : { opacity: 0, y: 30 }}
                  whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                  viewport={isMobile ? undefined : { once: true, margin: "-100px" }}
                  className={`relative flex items-center justify-between md:justify-normal gap-8 md:gap-0 ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Content Box */}
                  <div className={`ml-auto md:ml-0 w-[calc(100%-80px)] md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-16' : 'md:text-left md:pl-16'}`}>
                    <div className="glass-card rounded-3xl p-8 hover:border-cyan-500/30">
                      <div className="inline-block px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 font-orbitron font-bold text-sm mb-4">
                        {item.year}
                      </div>
                      <h3 className="font-orbitron text-2xl font-bold text-white mb-3">{item.title}</h3>
                      <p className="font-space text-gray-400 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-[38px] md:left-1/2 -translate-x-1/2 w-[76px] flex justify-center z-10">
                    <div className="w-14 h-14 rounded-full bg-[#0D1B2E] border-4 border-cyan-500 flex items-center justify-center shadow-[0_0_20px_rgba(0,217,255,0.3)]">
                      <CheckCircle2 size={24} className="text-white" />
                    </div>
                  </div>

                  {/* Empty space for alternating layout */}
                  <div className="hidden md:block md:w-5/12" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default About;
