import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { useIsMobile } from '../hooks/useIsMobile';
import { Link } from 'react-router-dom';
import PageHeader from '../components/PageHeader';
import SEO from '../components/SEO';
import {
  Globe, Code2, ShoppingCart, Search, Megaphone, Palette, Bot,
  Monitor, Layers, FileText, RefreshCw, Database, Settings, Users,
  BarChart3, CreditCard, Package, UserCheck, TrendingUp, Share2,
  Instagram, Hexagon, BookOpen, Video, PlayCircle, Paintbrush, Layout,
  MessageSquare, MessageCircle, Workflow, Plug, Brain, ChevronRight, ArrowRight,Hotel,
  Star,ShieldCheck,CalendarCheck,MapPinned,MessageSquareWarning
} from 'lucide-react';

// Custom icons
function Store(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>; }
function User(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>; }
function Box(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path></svg>; }
function MapPin(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>; }
function Facebook(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>; }
function UserPlus(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="8.5" cy="7" r="4"></circle><line x1="20" y1="8" x2="20" y2="14"></line><line x1="23" y1="11" x2="17" y2="11"></line></svg>; }
function Eye(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>; }
function LinkIcon(props: any) { return <svg {...props} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg>; }

const serviceCategories = [
    {
  id: 'hotel-reputation',
  title: 'Hotel Reputation Management',
  icon: Hotel,
  description:
    'Transform your hotel’s online reputation and attract more bookings through strategic Google review management and profile optimization.',
  gradient: 'from-amber-400 via-orange-500 to-blue-600',
  colorHex: '#F59E0B',
  services: [
    { icon: Star, name: 'Professional Review Management' },
    { icon: MessageSquareWarning, name: 'Negative Review Response Strategy' },
    { icon: TrendingUp, name: 'Increase Positive Customer Reviews' },
    { icon: MapPinned, name: 'Google Business Profile Optimization' },
    { icon: ShieldCheck, name: 'Trust & Credibility Building' },
    { icon: CalendarCheck, name: 'More Direct Hotel Bookings' },
  ]
},
  {
    id: 'web-dev',
    title: 'Website Development',
    icon: Globe,
    description: 'Stunning, responsive websites that captivate visitors and convert them into loyal customers. We build digital storefronts that make a lasting impression.',
    gradient: 'from-cyan-400 to-blue-500',
    colorHex: '#00D9FF',
    services: [
      { icon: Monitor, name: 'Single Page Websites' },
      { icon: Layers, name: 'Multi Page Websites' },
      { icon: FileText, name: 'Portfolio Websites' },
      { icon: Code2, name: 'Dynamic Websites' },
      { icon: Globe, name: 'Business Websites' },
      { icon: Layout, name: 'Landing Pages' },
      { icon: Monitor, name: 'Responsive Websites' },
      { icon: RefreshCw, name: 'Website Redesign' },
    ]
  },
  {
    id: 'software-dev',
    title: 'Software Development',
    icon: Code2,
    description: 'Custom software solutions tailored to streamline your operations and boost productivity. We turn complex business logic into elegant applications.',
    gradient: 'from-blue-500 to-purple-500',
    colorHex: '#3B82F6',
    services: [
      { icon: Users, name: 'CRM Systems' },
      { icon: Database, name: 'ERP Systems' },
      { icon: CreditCard, name: 'Billing Software' },
      { icon: Settings, name: 'Admin Panels' },
      { icon: Package, name: 'Inventory Management' },
      { icon: UserCheck, name: 'Employee Management' },
      { icon: BarChart3, name: 'Automation Dashboards' },
      { icon: Code2, name: 'Custom Software' },
    ]
  },
  {
    id: 'ecommerce',
    title: 'E-Commerce Development',
    icon: ShoppingCart,
    description: 'Powerful e-commerce platforms that drive sales and deliver seamless shopping experiences from browsing to checkout.',
    gradient: 'from-purple-500 to-pink-500',
    colorHex: '#8B5CF6',
    services: [
      { icon: Store, name: 'Multi Vendor Systems' },
      { icon: CreditCard, name: 'Payment Gateway Integration' },
      { icon: ShoppingCart, name: 'Checkout Systems' },
      { icon: Package, name: 'Inventory Management' },
      { icon: User, name: 'Customer Dashboards' },
      { icon: Box, name: 'Product Management' },
    ]
  },
  {
    id: 'seo',
    title: 'SEO Services',
    icon: Search,
    description: 'Data-driven SEO strategies that improve visibility, dominate search rankings, and drive organic traffic to your website.',
    gradient: 'from-green-400 to-cyan-500',
    colorHex: '#4ADE80',
    services: [
      { icon: FileText, name: 'On-Page SEO' },
      { icon: LinkIcon, name: 'Off-Page SEO' },
      { icon: Settings, name: 'Technical SEO' },
      { icon: MapPin, name: 'Local SEO' },
      { icon: FileText, name: 'Content SEO' },
      { icon: BarChart3, name: 'Google Analytics' },
      { icon: TrendingUp, name: 'Search Ranking Improvement' },
    ]
  },
  {
    id: 'marketing',
    title: 'Digital Marketing',
    icon: Megaphone,
    description: 'Comprehensive digital marketing campaigns that amplify your brand reach and generate high-quality, convertible leads.',
    gradient: 'from-orange-400 to-red-500',
    colorHex: '#F97316',
    services: [
      { icon: Search, name: 'Google Ads' },
      { icon: Facebook, name: 'Meta Ads' },
      { icon: Instagram, name: 'Instagram Promotions' },
      { icon: UserPlus, name: 'Lead Generation' },
      { icon: Eye, name: 'Brand Awareness' },
      { icon: Share2, name: 'Social Media Marketing' },
    ]
  },

  {
    id: 'graphics',
    title: 'Graphics & Media',
    icon: Palette,
    description: 'Creative design solutions that make your brand stand out with stunning, professional visuals across all mediums.',
    gradient: 'from-pink-400 to-purple-500',
    colorHex: '#EC4899',
    services: [
      { icon: Hexagon, name: 'Logo Design' },
      { icon: BookOpen, name: 'Brochure Design' },
      { icon: Video, name: 'Video Editing' },
      { icon: PlayCircle, name: 'Motion Graphics' },
      { icon: Paintbrush, name: 'Branding Kits' },
      { icon: Layout, name: 'UI/UX Design' },
    ]
  },
  {
    id: 'ai-automation',
    title: 'AI & Automation',
    icon: Bot,
    description: 'Intelligent automation solutions powered by artificial intelligence to transform and future-proof your business operations.',
    gradient: 'from-violet-400 to-indigo-500',
    colorHex: '#A855F7',
    services: [
      { icon: Brain, name: 'AI Automation Systems' },
      { icon: MessageSquare, name: 'Chatbot Development' },
      { icon: MessageCircle, name: 'WhatsApp Automation' },
      { icon: Instagram, name: 'Instagram Automation' },
      { icon: Plug, name: 'API Integrations' },
      { icon: TrendingUp, name: 'AI Marketing Systems' },
      { icon: Workflow, name: 'n8n Workflow Automation' },
    ]
  }
];

const Services = () => {
  const isMobile = useIsMobile();
  const [activeTab, setActiveTab] = useState(serviceCategories[0].id);
  const [isSticky, setIsSticky] = useState(false);

  useEffect(() => {
  const handleScroll = () => {
    setIsSticky(window.scrollY > 400);

    const scrollPosition = window.scrollY + 250;

    let currentId = serviceCategories[0].id;

    for (const category of serviceCategories) {
      const section = document.getElementById(category.id);

      if (section && scrollPosition >= section.offsetTop) {
        currentId = category.id;
      }
    }

    setActiveTab(currentId);
  };

  window.addEventListener("scroll", handleScroll, {
    passive: true,
  });

  handleScroll();

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);

  const scrollToSection = (id: string) => {
  setActiveTab(id);

  const element = document.getElementById(id);

  if (element) {
    const yOffset = -120;
    const y =
      element.getBoundingClientRect().top +
      window.pageYOffset +
      yOffset;

    window.scrollTo({
      top: y,
      behavior: "smooth",
    });
  }
};

  return (
    <div className="relative bg-[#0A1628]">
      <PageHeader 
        title="Our Services"
        subtitle="Comprehensive digital solutions tailored to elevate your business. We combine creativity, technology, and strategy to deliver measurable results."
        breadcrumbs={[{ label: 'Services' }]}
        badge="What We Do"
      />

      {/* ── STICKY CATEGORY NAV ──────────────────────────────────────── */}
      <div className={`sticky top-20 z-40 transition-all duration-300 border-b border-white/5 ${isSticky ? 'bg-[#0A1628]/90 backdrop-blur-xl py-4 shadow-lg' : 'bg-transparent py-4'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex overflow-x-auto hide-scrollbar gap-3 pb-2 snap-x">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => scrollToSection(cat.id)}
                className={`snap-start whitespace-nowrap px-5 py-2.5 rounded-xl font-space text-sm font-medium transition-all ${
                  activeTab === cat.id
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-400 border border-cyan-500/30 shadow-[0_0_15px_rgba(0,217,255,0.15)]'
                    : 'glass text-gray-400 hover:text-white hover:border-white/20'
                }`}
              >
                <div className="flex items-center gap-2">
                  <cat.icon size={16} />
                  {cat.title}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* ── SERVICES SECTIONS ────────────────────────────────────────── */}
      <div className="py-20 relative">
        <div className="absolute inset-0 circuit-bg opacity-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative space-y-32">
          {serviceCategories.map((category, idx) => {
            const isReversed = idx % 2 !== 0;

            return (
              <section key={category.id} id={category.id} className="scroll-mt-32">
                <div className={`flex flex-col lg:flex-row gap-12 lg:gap-20 items-center ${isReversed ? 'lg:flex-row-reverse' : ''}`}>
                  
                  {/* Left/Right Intro Box */}
                  <motion.div
                    initial={isMobile ? false : { opacity: 0, x: isReversed ? 40 : -40 }}
                    whileInView={isMobile ? undefined : { opacity: 1, x: 0 }}
                    viewport={isMobile ? undefined : { once: true, margin: "-100px" }}
                    transition={isMobile ? undefined : { duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
                    className="w-full lg:w-5/12"
                  >
                    <div className={`w-24 h-24 rounded-[2rem] bg-gradient-to-br ${category.gradient} flex items-center justify-center mb-8 shadow-2xl relative`}>
                      <category.icon size={48} className="text-white" />
                      <div className="absolute inset-0 rounded-[2rem] bg-white mix-blend-overlay opacity-20" />
                    </div>
                    
                    <h2 className="font-orbitron text-4xl font-black text-white mb-6 leading-tight">
                      {category.title.split(' ')[0]} <br/>
                      <span className="gradient-text" style={{ backgroundImage: `linear-gradient(135deg, ${category.colorHex}, #ffffff)` }}>
                        {category.title.split(' ').slice(1).join(' ')}
                      </span>
                    </h2>
                    
                    <p className="font-space text-gray-400 text-lg leading-relaxed mb-8">
                      {category.description}
                    </p>

                    <Link to="/contact" className="inline-flex items-center font-space font-semibold text-lg hover:gap-2 transition-all" style={{ color: category.colorHex }}>
                      Discuss Requirements <ArrowRight size={20} className="ml-2" />
                    </Link>
                  </motion.div>

                  {/* Services Grid */}
                  <div className="w-full lg:w-7/12">
                    <div className="grid sm:grid-cols-2 gap-5">
                      {category.services.map((service, sIdx) => (
                        <motion.div
                          key={sIdx}
                          initial={isMobile ? false : { opacity: 0, y: 20 }}
                          whileInView={isMobile ? undefined : { opacity: 1, y: 0 }}
                          viewport={isMobile ? undefined : { once: true, margin: "-50px" }}
                          transition={isMobile ? undefined : { duration: 0.5, delay: sIdx * 0.05 }}
                          className="glass-card rounded-2xl p-6 group cursor-default relative overflow-hidden"
                        >
                          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${category.gradient} opacity-5 rounded-full blur-2xl group-hover:opacity-10 transition-opacity`} />
                          
                          <div className="flex items-center gap-4 relative z-10">
                            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.gradient} bg-opacity-10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                              <service.icon size={20} className="text-white" />
                            </div>
                            <div className="flex-1">
                              <h4 className="font-space font-bold text-gray-200 group-hover:text-white transition-colors">{service.name}</h4>
                            </div>
                            <ChevronRight size={16} className="text-gray-600 group-hover:text-white transition-colors" />
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                </div>
                
                {/* Separator Line */}
                {idx < serviceCategories.length - 1 && (
                  <div className="mt-32 h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                )}
              </section>
            );
          })}
        </div>
      </div>


      {/* ── FLOATING GET QUOTE BUTTON ─────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: isSticky ? 1 : 0, y: isSticky ? 0 : 50 }}
        className="fixed bottom-8 right-8 z-50 hidden md:block"
      >
        <Link to="/contact" className="btn-primary py-3 px-6 rounded-full shadow-2xl flex items-center gap-2">
          <MessageSquare size={18} />
          Get a Quote
        </Link>
      </motion.div>

    </div>
  );
};

export default Services;
