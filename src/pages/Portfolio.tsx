import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import SEO from '../components/SEO';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import { ExternalLink, ArrowRight, Globe, Code2, Zap, MonitorPlay } from 'lucide-react';

interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  url: string;
  image: string;
  techStack: string[];
  features: string[];
  color: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Harvin Rubtech',
    category: 'Business Website',
    description: 'A premium industrial rubber products website showcasing their comprehensive product catalog with modern design and seamless user experience. Includes a custom CMS for product management.',
    url: 'https://harvinrubtech.com/',
    image: 'https://images.unsplash.com/photo-1565514020179-026b92b84bb6?w=1200&auto=format&fit=crop&q=80',
    techStack: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    features: ['Product Catalog', 'Responsive Design', 'Contact System', 'SEO Optimized'],
    color: 'from-cyan-400 to-blue-500'
  },
  {
    id: 2,
    title: 'Liz Curtains',
    category: 'E-Commerce Website',
    description: 'An elegant e-commerce platform for premium curtains and home decor featuring product galleries, shopping cart, and secure checkout system. Fully integrated with inventory management.',
    url: 'https://www.lizcurtain.com/',
    image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=1200&auto=format&fit=crop&q=80',
    techStack: ['React', 'PHP', 'MySQL', 'Payment Gateway'],
    features: ['E-Commerce', 'Product Gallery', 'Secure Checkout', 'Admin Panel'],
    color: 'from-purple-400 to-pink-500'
  }
];

const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredProjects = activeFilter === 'All' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="relative bg-[#0A1628]">
      <SEO 
        title="Portfolio" 
        description="Explore our latest digital projects, including web applications, e-commerce platforms, and innovative business solutions." 
      />
      <PageHeader 
        title="Our Portfolio"
        subtitle="Explore our latest projects and see how we've helped businesses achieve their digital goals with innovative, scalable solutions."
        breadcrumbs={[{ label: 'Portfolio' }]}
        badge="Featured Work"
      />

      {/* ── FILTER TABS ────────────────────────────────────────────────── */}
      <section className="pt-10 pb-16 relative z-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className="relative px-6 py-3 rounded-full font-space text-sm font-medium transition-all duration-300 overflow-hidden group"
              >
                {activeFilter === category && (
                  <motion.span
                    layoutId="portfolioTab"
                    className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-600 neon-glow-cyan"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className={`relative z-10 ${activeFilter === category ? 'text-white' : 'text-gray-400 group-hover:text-white'}`}>
                  {category}
                </span>
                {activeFilter !== category && (
                  <span className="absolute inset-0 rounded-full border border-white/10 group-hover:border-cyan-500/30 transition-colors" />
                )}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── PROJECTS GRID ──────────────────────────────────────────────── */}
      <section className="pb-32 relative overflow-hidden">
        <div className="absolute inset-0 circuit-bg opacity-10" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.length > 0 ? (
              <motion.div layout className="grid lg:grid-cols-2 gap-12">
                {filteredProjects.map((project) => (
                  <motion.div
                    layout
                    key={project.id}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.4 }}
                    className="group"
                  >
                    {/* Image Container */}
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[2rem] border border-white/10 mb-6 bg-[#0D1B2E]">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-105"
                      />
                      
                      {/* Gradients */}
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A1628] via-[#0A1628]/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-500" />
                      
                      {/* Badge */}
                      <div className="absolute top-6 left-6">
                        <span className={`px-4 py-2 rounded-full text-xs font-space font-bold bg-gradient-to-r ${project.color} text-white shadow-lg`}>
                          {project.category}
                        </span>
                      </div>

                      {/* Hover Overlay Content */}
                      <div className="absolute inset-0 flex flex-col justify-end p-8 translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-out">
                        <div className="flex gap-4">
                          <a href={project.url} target="_blank" rel="noopener noreferrer" className="btn-primary py-3 px-6 text-sm">
                            Live Preview <ExternalLink size={16} className="ml-2" />
                          </a>
                          <button className="w-12 h-12 rounded-xl glass flex items-center justify-center hover:bg-white/10 transition-colors">
                            <MonitorPlay size={18} className="text-white" />
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Content Box (Always Visible) */}
                    <div className="px-2">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <h3 className="font-orbitron text-2xl font-black text-white group-hover:text-cyan-400 transition-colors">
                            {project.title}
                          </h3>
                        </div>
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-cyan-500 transition-all shrink-0">
                          <ArrowRight size={18} className="-rotate-45" />
                        </a>
                      </div>
                      
                      <p className="font-space text-gray-400 text-sm leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Tech Stack */}
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.techStack.map((tech, i) => (
                          <span key={i} className="px-3 py-1.5 rounded-lg text-xs font-medium font-space bg-[#0D1B2E] border border-white/5 text-gray-300">
                            {tech}
                          </span>
                        ))}
                      </div>

                      {/* Features */}
                      <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4 pt-4 border-t border-white/5">
                        {project.features.map((feature, i) => (
                          <span key={i} className="flex items-center text-xs font-space text-gray-500">
                            <Zap size={12} className="mr-1.5 text-cyan-400" />
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                className="text-center py-32 glass-strong rounded-[3rem] border border-white/5"
              >
                <Globe size={64} className="mx-auto text-gray-600 mb-6" />
                <h3 className="font-orbitron text-2xl font-bold text-white mb-2">No projects found</h3>
                <p className="font-space text-gray-400 text-lg">Check back later or try a different category.</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

    </div>
  );
};

export default Portfolio;
