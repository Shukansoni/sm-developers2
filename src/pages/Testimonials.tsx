import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { Star, Quote, ChevronLeft, ChevronRight, Users, MessageCircle } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Raj Patel',
    role: 'CEO, TechNova Solutions',
    content: 'SM Developers transformed our digital presence completely. Their team delivered a highly scalable web application that exceeded our expectations in both performance and design.',
    rating: 5,
    gradient: 'from-cyan-400 to-blue-500'
  },
  {
    id: 2,
    name: 'Sarah Johnson',
    role: 'Founder, EcoStyle',
    content: 'Working with them on our e-commerce platform was seamless. The custom CRM integration and modern UI have significantly boosted our conversion rates.',
    rating: 5,
    gradient: 'from-purple-400 to-pink-500'
  },
  {
    id: 3,
    name: 'Amit Kumar',
    role: 'Director, BuildTech India',
    content: 'The software solution they built streamlined our entire operations. The attention to detail and post-launch support has been exceptional.',
    rating: 5,
    gradient: 'from-green-400 to-cyan-500'
  },
  {
    id: 4,
    name: 'Priya Sharma',
    role: 'Marketing Head, Global Retail',
    content: 'Their digital marketing and SEO strategies put us on the first page of Google within months. Highly recommend their comprehensive digital services.',
    rating: 5,
    gradient: 'from-orange-400 to-red-500'
  },
  {
    id: 5,
    name: 'David Chen',
    role: 'CTO, DataFlow Inc',
    content: 'We partnered with SM for our AI automation needs. The chatbot integration and workflow automation saved our team hundreds of hours.',
    rating: 5,
    gradient: 'from-violet-400 to-indigo-500'
  },
  {
    id: 6,
    name: 'Anita Desai',
    role: 'Owner, Anita Designs',
    content: 'The branding and portfolio website they created perfectly captures the essence of my business. The animations are so smooth and premium.',
    rating: 5,
    gradient: 'from-pink-400 to-purple-500'
  }
];

const Testimonials = () => {
  const isMobile = useIsMobile();
  const [activeIndex, setActiveIndex] = useState(0);

  // Auto-play carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((current) => (current + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => setActiveIndex((curr) => (curr + 1) % testimonials.length);
  const prev = () => setActiveIndex((curr) => (curr - 1 + testimonials.length) % testimonials.length);

  return (
    <div className="relative bg-[#0A1628]">
      <SEO 
        title="Client Reviews" 
        description="Read success stories and testimonials from clients who have transformed their businesses with SM Developers." 
      />
      <PageHeader 
        title="Client Reviews"
        subtitle="Don't just take our word for it. Hear from the businesses we've helped transform through innovative digital solutions."
        breadcrumbs={[{ label: 'Testimonials' }]}
        badge="Success Stories"
      />

      {/* ── OVERALL RATING BANNER ──────────────────────────────────────── */}
      <section className="pt-10 pb-20 relative z-10">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-strong rounded-[2.5rem] p-8 md:p-10 border border-cyan-500/20 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center shadow-lg shadow-cyan-500/20">
                <Star size={36} className="text-white fill-white" />
              </div>
              <div>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-orbitron text-4xl font-black text-white">5.0</span>
                  <span className="font-space text-gray-400">/ 5.0</span>
                </div>
                <div className="flex gap-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} className="text-[#FFD700] fill-[#FFD700]" />
                  ))}
                </div>
                <p className="font-space text-sm text-cyan-400 font-semibold uppercase tracking-widest">Average Rating</p>
              </div>
            </div>
            
            <div className="h-px md:h-20 w-full md:w-px bg-white/10" />

            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-purple-500/20 flex items-center justify-center">
                <Users size={28} className="text-purple-400" />
              </div>
              <div>
                <span className="font-orbitron text-3xl font-black text-white block mb-1">100+</span>
                <p className="font-space text-sm text-purple-400 font-semibold uppercase tracking-widest">Happy Clients</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FEATURED CAROUSEL ────────────────────────────────────────── */}
      <section className="py-20 relative overflow-hidden bg-[#0D1B2E]">
        <div className="absolute inset-0 circuit-bg opacity-15" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[280px] h-[140px] md:w-[800px] md:h-[400px] bg-cyan-500/5 rounded-full blur-[70px] md:blur-[120px]" />
        
        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-orbitron text-3xl md:text-4xl font-black">Featured <span className="gradient-text">Testimonial</span></h2>
          </div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeIndex}
                initial={{ opacity: 0, x: 50, scale: 0.95 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -50, scale: 0.95 }}
                transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
                className="glass-card rounded-[3rem] p-10 md:p-16 text-center relative border border-white/10"
              >
                <Quote size={60} className="mx-auto text-white/5 absolute top-8 left-10" />
                <Quote size={60} className="mx-auto text-white/5 absolute bottom-8 right-10 rotate-180" />
                
                <div className="flex justify-center gap-1 mb-8">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} size={24} className="text-[#FFD700] fill-[#FFD700]" />
                  ))}
                </div>

                <p className="font-space text-xl md:text-3xl text-white leading-relaxed mb-10 font-light max-w-3xl mx-auto">
                  "{testimonials[activeIndex].content}"
                </p>

                <div className="flex flex-col items-center">
                  <div className={`w-20 h-20 rounded-full bg-gradient-to-br ${testimonials[activeIndex].gradient} flex items-center justify-center p-[2px] mb-4 shadow-[0_0_20px_rgba(0,217,255,0.2)]`}>
                    <div className="w-full h-full rounded-full bg-[#0A1628] flex items-center justify-center border-2 border-[#0A1628]">
                      <span className={`font-orbitron text-2xl font-black bg-gradient-to-br ${testimonials[activeIndex].gradient} bg-clip-text text-transparent`}>
                        {testimonials[activeIndex].name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <h4 className="font-orbitron text-xl font-bold text-white mb-1">{testimonials[activeIndex].name}</h4>
                  <p className="font-space text-sm text-gray-400 uppercase tracking-widest">{testimonials[activeIndex].role}</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <button onClick={prev} className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 md:-translate-x-full md:-ml-8 w-14 h-14 rounded-full glass flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400/50 transition-all z-10 hover:scale-110">
              <ChevronLeft size={24} />
            </button>
            <button onClick={next} className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 md:translate-x-full md:-mr-8 w-14 h-14 rounded-full glass flex items-center justify-center text-white hover:text-cyan-400 hover:border-cyan-400/50 transition-all z-10 hover:scale-110">
              <ChevronRight size={24} />
            </button>
          </div>

          {/* Dots */}
          <div className="flex justify-center gap-3 mt-12">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setActiveIndex(i)}
                className={`transition-all duration-300 rounded-full ${
                  i === activeIndex 
                    ? 'w-10 h-2.5 bg-gradient-to-r from-cyan-400 to-purple-500 shadow-[0_0_10px_rgba(0,217,255,0.5)]' 
                    : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── ALL REVIEWS GRID ─────────────────────────────────────────── */}
      <section className="py-32 relative bg-[#0A1628]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="section-label mb-5">More Reviews</span>
            <h2 className="font-orbitron text-3xl md:text-4xl font-black">What Others Are <span className="gradient-text">Saying</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <motion.div
                key={testimonial.id}
                initial={isMobile ? false : { opacity: 0, y: 30 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: i * 0.1 }}
                className="glass-card rounded-3xl p-8 group hover:border-cyan-500/30 transition-all duration-500 flex flex-col h-full"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${testimonial.gradient} p-0.5 group-hover:scale-110 transition-transform duration-300`}>
                    <div className="w-full h-full rounded-[14px] bg-[#0A1628] flex items-center justify-center">
                      <span className={`font-orbitron text-xl font-black bg-gradient-to-br ${testimonial.gradient} bg-clip-text text-transparent`}>
                        {testimonial.name.charAt(0)}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-orbitron font-bold text-white">{testimonial.name}</h4>
                    <p className="font-space text-xs text-gray-500 uppercase tracking-wider">{testimonial.role}</p>
                  </div>
                </div>

                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, index) => (
                    <Star key={index} size={14} className="text-[#FFD700] fill-[#FFD700]" />
                  ))}
                </div>

                <p className="font-space text-gray-400 text-sm leading-relaxed flex-1">
                  "{testimonial.content}"
                </p>

                <Quote size={32} className="text-white/5 ml-auto mt-4 group-hover:text-cyan-500/10 transition-colors" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Testimonials;
