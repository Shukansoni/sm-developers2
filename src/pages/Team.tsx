import { motion } from 'framer-motion';
import { useIsMobile } from '../hooks/useIsMobile';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { Github, Instagram, Mail, Phone, Code2, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const teamMembers = [
  {
    name: 'Shukan Soni',
    role: 'Full Stack Web Developer & Co-Founder',
    phone: '915791603',
    email: 'shukansoni1@gmail.com',
    github: 'https://github.com/Shukansoni',
    instagram: 'https://instagram.com/shukan_1',
    gradient: 'from-cyan-400 via-blue-500 to-purple-600',
    glowColor: 'rgba(0, 217, 255, 0.4)',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Tailwind CSS']
  },
  {
    name: 'Manthan Patel',
    role: 'Full Stack Web Developer & Co-Founder',
    phone: '8140519426',
    email: 'manthanpatel26510@gmail.com',
    github: 'https://github.com/Manthan2312',
    instagram: 'https://instagram.com/thisismanthanpatel',
    gradient: 'from-purple-400 via-pink-500 to-blue-600',
    glowColor: 'rgba(168, 85, 247, 0.4)',
    skills: ['React', 'PHP', 'MySQL', 'JavaScript', 'UI/UX Design']
  }
];

const Team = () => {
  const isMobile = useIsMobile();
  return (
    <div className="relative bg-[#0A1628]">
      <SEO 
        title="Our Team" 
        description="Meet the brilliant minds and full stack developers behind SM Developers, dedicated to bringing your digital vision to life." 
      />
      <PageHeader 
        title="Our Team"
        subtitle="Meet the brilliant minds behind SM Developers. Our team of passionate innovators are dedicated to bringing your vision to life."
        breadcrumbs={[{ label: 'Team' }]}
        badge="The Core"
      />

      <section className="py-24 relative overflow-hidden">
        {/* Background circuit */}
        <div className="absolute inset-0 circuit-bg opacity-10" />
        
        {/* Large floating orbs */}
        <div className="absolute top-20 left-[10%] w-[250px] h-[250px] md:w-[500px] md:h-[500px] bg-cyan-500/10 rounded-full blur-[80px] md:blur-[140px]" />
        <div className="absolute bottom-20 right-[10%] w-[200px] h-[200px] md:w-[500px] md:h-[500px] bg-purple-500/10 rounded-full blur-[70px] md:blur-[140px]" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <motion.div
                key={index}
                initial={isMobile ? false : { opacity: 0, y: 50 }}
                whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                viewport={isMobile ? undefined : { once: true }}
                transition={isMobile ? undefined : { delay: index * 0.2, duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
                className="group relative"
              >
                {/* Main Card */}
                <div className="glass-card rounded-[2.5rem] overflow-hidden relative z-10 transition-all duration-500 group-hover:-translate-y-4">
                  {/* Glowing backdrop border effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" style={{ boxShadow: `inset 0 0 0 1px ${member.glowColor}` }} />

                  {/* Top Gradient Banner */}
                  <div className={`h-40 bg-gradient-to-r ${member.gradient} relative overflow-hidden`}>
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 noise-overlay opacity-30" />
                    
                    {/* Animated grid in banner */}
                    <div className="absolute inset-0 opacity-20" style={{
                      backgroundImage: `radial-gradient(circle at 25% 25%, white 1.5px, transparent 1.5px), radial-gradient(circle at 75% 75%, white 1.5px, transparent 1.5px)`,
                      backgroundSize: '40px 40px'
                    }} />
                  </div>
                  
                  {/* Content Area */}
                  <div className="p-8 md:p-10 -mt-20 relative z-10">
                    
                    {/* Floating Avatar */}
                    <div className="relative w-36 h-36 mx-auto mb-8">
                      <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-60 transition-opacity duration-500`} />
                      <div className="relative w-full h-full rounded-3xl bg-[#0A1628] border-2 border-white/10 flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-500">
                        <span className={`font-orbitron text-5xl font-black bg-gradient-to-br ${member.gradient} bg-clip-text text-transparent`}>
                          {member.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                    </div>
                    
                    {/* Text Details */}
                    <div className="text-center mb-8">
                      <h3 className="font-orbitron text-3xl font-black text-white mb-2">{member.name}</h3>
                      <p className="font-space text-sm font-semibold uppercase tracking-widest bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                        {member.role}
                      </p>
                    </div>
                    
                    {/* Skills Chips */}
                    <div className="flex flex-wrap justify-center gap-2 mb-10">
                      {member.skills.map((skill, i) => (
                        <span
                          key={i}
                          className="px-4 py-1.5 rounded-full text-xs font-space font-medium bg-[#0D1B2E] border border-white/10 text-gray-300 group-hover:border-white/20 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                    
                    {/* Social/Contact Links */}
                    <div className="flex justify-center gap-4">
                      {[
                        { icon: Mail, href: `mailto:${member.email}`, color: 'text-cyan-400', hoverBg: 'hover:bg-cyan-500/10 hover:border-cyan-500/30' },
                        { icon: Github, href: member.github, color: 'text-gray-300', hoverBg: 'hover:bg-white/10 hover:border-white/30' },
                        { icon: Instagram, href: member.instagram, color: 'text-pink-400', hoverBg: 'hover:bg-pink-500/10 hover:border-pink-500/30' },
                        { icon: Phone, href: `tel:${member.phone}`, color: 'text-green-400', hoverBg: 'hover:bg-green-500/10 hover:border-green-500/30' }
                      ].map((social, i) => (
                        <a
                          key={i}
                          href={social.href}
                          target={social.href.startsWith('http') ? '_blank' : undefined}
                          rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                          className={`w-12 h-12 rounded-xl glass border-white/5 flex items-center justify-center ${social.color} transition-all duration-300 ${social.hoverBg} hover:scale-110 hover:-translate-y-1`}
                        >
                          <social.icon size={20} />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Floating Contact Detail Bar (Reveals on Hover) */}
                <div className="absolute -bottom-6 left-8 right-8 z-0 transition-all duration-500 group-hover:-bottom-12 opacity-0 group-hover:opacity-100 hidden md:block">
                  <div className="glass-strong rounded-2xl p-4 flex items-center justify-between border border-white/10 shadow-2xl">
                    <div className="flex items-center gap-3">
                      <Mail size={14} className="text-cyan-400" />
                      <span className="font-space text-xs text-gray-400 truncate max-w-[150px]">{member.email}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Phone size={14} className="text-green-400" />
                      <span className="font-space text-xs text-gray-400">{member.phone}</span>
                    </div>
                  </div>
                </div>

              </motion.div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
};

export default Team;
