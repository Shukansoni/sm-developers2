import { motion } from 'framer-motion';
import { useState } from 'react';
import SEO from '../components/SEO';
import PageHeader from '../components/PageHeader';
import { Mail, MapPin, Phone, Send, CheckCircle2, MessageSquare, Clock, Globe } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setFormData({ name: '', email: '', service: '', message: '' });
      setTimeout(() => setIsSubmitted(false), 5000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="relative bg-[#0A1628]">
      <SEO 
        title="Contact Us" 
        description="Get in touch with SM Developers. Let's discuss your project and build something extraordinary together." 
      />
      <PageHeader 
        title="Let's Talk"
        subtitle="Ready to transform your ideas into reality? Get in touch with us to discuss your project, and let's build something extraordinary together."
        breadcrumbs={[{ label: 'Contact' }]}
        badge="Get In Touch"
      />

      <section className="py-24 relative overflow-hidden">
        {/* Background Maps / World Graphic */}
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'100%25\' height=\'100%25\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cdefs%3E%3Cpattern id=\'grid\' width=\'40\' height=\'40\' patternUnits=\'userSpaceOnUse\'%3E%3Cpath d=\'M 40 0 L 0 0 0 40\' fill=\'none\' stroke=\'%23ffffff\' stroke-width=\'1\'/%3E%3C/pattern%3E%3C/defs%3E%3Crect width=\'100%25\' height=\'100%25\' fill=\'url(%23grid)\' /%3E%3C/svg%3E")' }} />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-20 pointer-events-none flex items-center justify-center">
           <Globe size={800} strokeWidth={0.5} className="text-cyan-500 hidden md:block md:animate-[spin_120s_linear_infinite]" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-16">
            
            {/* ── LEFT: CONTACT INFO ── */}
            <div className="lg:col-span-5 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              >
                <h2 className="font-orbitron text-4xl font-black text-white mb-6">Contact <span className="gradient-text">Information</span></h2>
                <p className="font-space text-gray-400 text-lg mb-12">
                  Fill out the form and our team will get back to you within 24 hours. We're excited to hear about your project!
                </p>

                <div className="space-y-8">
                  {/* Email */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner group-hover:bg-cyan-500/20">
                      <Mail size={24} className="text-cyan-400" />
                    </div>
                    <div>
                      <h4 className="font-space font-semibold text-white mb-1">Email Us</h4>
                      <a href="mailto:smdeveloper010@gmail.com" className="font-space text-gray-400 hover:text-cyan-400 transition-colors block mb-1">
                        smdeveloper010@gmail.com
                      </a>
                      <p className="font-space text-xs text-gray-500">We aim to reply within 2 hours</p>
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner group-hover:bg-green-500/20">
                      <Phone size={24} className="text-green-400" />
                    </div>
                    <div>
                      <h4 className="font-space font-semibold text-white mb-1">Call Us</h4>
                      <a href="tel:915791603" className="font-space text-gray-400 hover:text-green-400 transition-colors block">
                        +91 915791603
                      </a>
                      <a href="tel:8140519426" className="font-space text-gray-400 hover:text-green-400 transition-colors block">
                        +91 8140519426
                      </a>
                    </div>
                  </div>

                  {/* Location */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-purple-500/10 to-pink-500/10 border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner group-hover:bg-purple-500/20">
                      <MapPin size={24} className="text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-space font-semibold text-white mb-1">Location</h4>
                      <p className="font-space text-gray-400 mb-1">
                        Available Worldwide
                      </p>
                      <p className="font-space text-xs text-gray-500">Remote & Digital Agency</p>
                    </div>
                  </div>

                  {/* Hours */}
                  <div className="flex items-start gap-6 group">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-orange-500/10 to-red-500/10 border border-white/5 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300 shadow-inner group-hover:bg-orange-500/20">
                      <Clock size={24} className="text-orange-400" />
                    </div>
                    <div>
                      <h4 className="font-space font-semibold text-white mb-1">Business Hours</h4>
                      <p className="font-space text-gray-400 mb-1">Mon - Fri: 9:00 AM - 6:00 PM</p>
                      <p className="font-space text-gray-400">Sat - Sun: Closed</p>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="mt-16">
                  <h4 className="font-orbitron text-sm font-bold text-white uppercase tracking-widest mb-6">Follow Us</h4>
                  <div className="flex gap-4">
                    <a href="https://instagram.com/developer_sm" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass border border-white/5 flex items-center justify-center text-pink-400 hover:bg-pink-500/10 hover:border-pink-500/30 transition-all hover:-translate-y-1">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>
                    </a>
                    <a href="https://github.com/Shukansoni" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-xl glass border border-white/5 flex items-center justify-center text-gray-300 hover:bg-white/10 hover:border-white/30 transition-all hover:-translate-y-1">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path></svg>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* ── RIGHT: CONTACT FORM ── */}
            <div className="lg:col-span-7 relative z-10">
              <motion.div
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], delay: 0.2 }}
                className="glass-strong rounded-[2.5rem] p-8 md:p-12 border border-cyan-500/20 shadow-2xl relative overflow-hidden"
              >
                {/* Form Glow Background */}
                <div className="absolute top-0 right-0 w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-cyan-500/10 rounded-full blur-[70px] md:blur-[100px] pointer-events-none" />
                <div className="absolute bottom-0 left-0 w-[250px] h-[250px] md:w-[400px] md:h-[400px] bg-purple-500/10 rounded-full blur-[70px] md:blur-[100px] pointer-events-none" />

                <h3 className="font-orbitron text-2xl font-bold text-white mb-8 relative z-10">Send us a Message</h3>

                {isSubmitted ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center justify-center py-20 text-center relative z-10"
                  >
                    <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center mb-6 neon-glow-cyan">
                      <CheckCircle2 size={48} className="text-green-400" />
                    </div>
                    <h3 className="font-orbitron text-3xl font-bold text-white mb-4">Message Sent!</h3>
                    <p className="font-space text-gray-400 text-lg">Thank you for reaching out. We will get back to you shortly.</p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="font-space text-sm text-gray-400 ml-1">Your Name</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          placeholder="John Doe"
                          className="form-input"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="font-space text-sm text-gray-400 ml-1">Email Address</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          placeholder="john@example.com"
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="font-space text-sm text-gray-400 ml-1">Service Required</label>
                      <select
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        required
                        className="form-input appearance-none cursor-pointer"
                        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' fill=\'none\' viewBox=\'0 0 24 24\' stroke=\'%2300D9FF\'%3E%3Cpath stroke-linecap=\'round\' stroke-linejoin=\'round\' stroke-width=\'2\' d=\'M19 9l-7 7-7-7\'%3E%3C/path%3E%3C/svg%3E")', backgroundPosition: 'right 1rem center', backgroundRepeat: 'no-repeat', backgroundSize: '1.5em 1.5em', paddingRight: '3rem' }}
                      >
                        <option value="" disabled>Select a service...</option>
                        <option value="web">Web Development</option>
                        <option value="software">Software Development</option>
                        <option value="ecommerce">E-Commerce</option>
                        <option value="ai">AI & Automation</option>
                        <option value="marketing">Digital Marketing</option>
                        <option value="seo">SEO Optimization</option>
                        <option value="graphics">Graphics & Branding</option>
                        <option value="other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <label className="font-space text-sm text-gray-400 ml-1">Project Details</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        placeholder="Tell us about your project, goals, and timeline..."
                        className="form-input resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className={`btn-primary w-full py-4 text-lg mt-4 flex items-center justify-center gap-2 ${isSubmitting ? 'opacity-80 cursor-wait' : ''}`}
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send size={20} />
                          Send Message
                        </>
                      )}
                    </button>
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;
