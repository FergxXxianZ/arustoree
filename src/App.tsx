import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Youtube, 
  Users, 
  Clock, 
  Eye, 
  CheckCircle2, 
  Star, 
  Zap, 
  ShieldCheck, 
  TrendingUp,
  Menu,
  X,
  ChevronDown,
  ArrowRight,
  Award
} from 'lucide-react';
import { SERVICES, TESTIMONIALS, FAQS, WHATSAPP_NUMBER, HOW_IT_WORKS, WHY_CHOOSE_US, PAYMENT_METHODS } from './constants';
import { YouTubeTools } from './components/YouTubeTools';
import { LiveOrderNotification } from './components/LiveOrderNotification';
import { WhatsAppButton } from './components/WhatsAppButton';
import { ToolsPage } from './pages/ToolsPage';

const CustomCursor = () => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      {/* Red Animated Arrow Cursor */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] hidden md:block"
        animate={{
          x: mousePos.x,
          y: mousePos.y,
          scale: isHovering ? 1.2 : 1,
          rotate: isHovering ? 15 : 0,
        }}
        transition={{ type: 'spring', stiffness: 1000, damping: 35, mass: 0.1 }}
      >
        <motion.div
          animate={{
            y: [0, -4, 0],
            filter: isHovering 
              ? ['drop-shadow(0 0 8px rgba(255,0,0,0.8))', 'drop-shadow(0 0 15px rgba(255,0,0,1))', 'drop-shadow(0 0 8px rgba(255,0,0,0.8))']
              : ['drop-shadow(0 0 3px rgba(255,0,0,0.4))', 'drop-shadow(0 0 8px rgba(255,0,0,0.6))', 'drop-shadow(0 0 3px rgba(255,0,0,0.4))']
          }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            xmlns="http://www.w3.org/2000/svg"
            className="text-brand"
          >
            <path 
              d="M5.65376 12.3822L2.99988 3.14705C2.80777 2.47903 3.46214 1.86961 4.12248 2.11724L21.1611 8.50671C21.7345 8.72175 21.7547 9.5273 21.1962 9.77157L12.0473 13.7735C11.9045 13.836 11.7899 13.947 11.7231 14.0878L7.37131 23.2534C7.13167 23.7581 6.41234 23.7458 6.19061 23.2325L5.65376 12.3822Z" 
              fill="currentColor" 
              stroke="white" 
              strokeWidth="1"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>
      </motion.div>
    </>
  );
};

const BackgroundElements = () => (
  <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
    {/* Animated Mesh Gradients */}
    <motion.div 
      animate={{ 
        x: [0, 100, 0], 
        y: [0, 50, 0],
        scale: [1, 1.2, 1]
      }}
      transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-brand/10 blur-[120px] rounded-full"
    />
    <motion.div 
      animate={{ 
        x: [0, -80, 0], 
        y: [0, 100, 0],
        scale: [1, 1.1, 1]
      }}
      transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      className="absolute top-[20%] -right-[10%] w-[50%] h-[50%] bg-brand/5 blur-[100px] rounded-full"
    />
    <motion.div 
      animate={{ 
        x: [0, 50, 0], 
        y: [0, -100, 0],
        scale: [1, 1.3, 1]
      }}
      transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
      className="absolute -bottom-[10%] left-[20%] w-[40%] h-[40%] bg-brand/10 blur-[110px] rounded-full"
    />

    {/* Grid Pattern Overlay */}
    <div className="absolute inset-0 bg-grid-pattern opacity-20" />
    
    {/* Noise Texture Overlay */}
    <div className="absolute inset-0 opacity-[0.03] mix-blend-overlay pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />

    {/* Floating Particles */}
    {[...Array(15)].map((_, i) => (
      <motion.div
        key={i}
        initial={{ 
          x: Math.random() * 100 + "%", 
          y: Math.random() * 100 + "%",
          opacity: Math.random() * 0.5 + 0.1
        }}
        animate={{ 
          y: [null, "-=100px", "+=100px"],
          opacity: [0.2, 0.5, 0.2]
        }}
        transition={{ 
          duration: Math.random() * 10 + 10, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="absolute w-1 h-1 bg-brand rounded-full blur-[1px]"
      />
    ))}
  </div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [currentPage, setCurrentPage] = useState<'home' | 'tools'>('home');
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (currentPage === 'tools') {
      window.scrollTo(0, 0);
      setActiveSection('tools');
    }
  }, [currentPage]);

  useEffect(() => {
    if (currentPage !== 'home') return;

    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['home', 'layanan', 'testimoni', 'faq'];
    
    sections.forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [currentPage, isLoading]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80; // Navbar height
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleNavClick = (item: string) => {
    const targetId = item.toLowerCase();
    if (item === 'Tools') {
      setCurrentPage('tools');
      setActiveSection('tools');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      if (currentPage !== 'home') {
        setCurrentPage('home');
        setActiveSection(targetId);
        // Wait for page transition to complete before scrolling
        setTimeout(() => scrollToSection(targetId), 500);
      } else {
        setActiveSection(targetId);
        scrollToSection(targetId);
      }
    }
    setIsMenuOpen(false);
  };

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-dark-bg z-[100] flex flex-col items-center justify-center">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 360]
          }}
          transition={{ duration: 2, repeat: Infinity }}
          className="text-brand mb-4"
        >
          <Youtube size={64} fill="currentColor" />
        </motion.div>
        <h2 className="text-2xl font-bold text-white tracking-tight">Arus Store</h2>
        <div className="w-48 h-1 bg-white/10 rounded-full mt-4 overflow-hidden">
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="w-full h-full bg-brand"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-slate-100 relative overflow-x-hidden">
      <CustomCursor />
      <BackgroundElements />
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <button 
              onClick={() => setCurrentPage('home')}
              className="flex items-center gap-2 hover:opacity-80 transition-opacity"
            >
              <div className="bg-brand p-2 rounded-xl text-white shadow-lg shadow-brand/20">
                <TrendingUp size={24} />
              </div>
              <span className="text-2xl font-extrabold tracking-tighter text-white">
                ARUS<span className="text-brand">STORE</span>
              </span>
            </button>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-2">
              {['Home', 'Layanan', 'Tools', 'Testimoni', 'FAQ'].map((item) => {
                const isActive = activeSection === item.toLowerCase();
                return (
                  <button
                    key={item}
                    onClick={() => handleNavClick(item)}
                    className={`text-sm font-bold transition-all relative px-5 py-2.5 rounded-full ${
                      isActive ? 'text-brand' : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    <span className="relative z-10">{item}</span>
                    {isActive && (
                      <motion.div
                        layoutId="activeNav"
                        className="absolute inset-0 bg-brand/15 rounded-full shadow-[0_0_15px_rgba(255,0,0,0.1)]"
                        transition={{ type: "spring", stiffness: 300, damping: 30, mass: 0.8 }}
                      />
                    )}
                  </button>
                );
              })}
              <div className="ml-4">
                <button
                  onClick={() => handleNavClick('Layanan')}
                  className="bg-brand text-white px-6 py-2.5 rounded-full text-sm font-bold hover:bg-brand-dark transition-all shadow-lg shadow-brand/40 active:scale-95"
                >
                  Mulai Sekarang
                </button>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-dark-bg border-b border-white/5 overflow-hidden"
            >
              <div className="px-4 py-6 space-y-4">
                {['Home', 'Layanan', 'Tools', 'Testimoni', 'FAQ'].map((item) => {
                  const isActive = activeSection === item.toLowerCase();
                  return (
                    <button
                      key={item}
                      onClick={() => handleNavClick(item)}
                      className={`block w-full text-left text-lg font-bold transition-all px-4 py-2 rounded-xl ${
                        isActive ? 'text-brand bg-brand/10' : 'text-slate-300 hover:bg-white/5'
                      }`}
                    >
                      {item}
                    </button>
                  );
                })}
                <button
                  onClick={() => handleNavClick('Layanan')}
                  className="block w-full text-center bg-brand text-white py-4 rounded-xl font-bold shadow-lg shadow-brand/20"
                >
                  Mulai Sekarang
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AnimatePresence mode="wait">
        {currentPage === 'home' ? (
          <motion.div
            key="home"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
          >
            {/* Hero Section */}
            <section id="home" className="pt-24 pb-20 lg:pt-32 lg:pb-32 overflow-hidden relative">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.08)_0%,transparent_70%)] pointer-events-none" />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="inline-flex items-center gap-2 bg-brand/10 text-brand px-4 py-2 rounded-full text-sm font-bold mb-6 border border-brand/20">
                    <Zap size={16} />
                    <span>#1 YouTube Growth Service in Indonesia</span>
                  </div>
                  <h1 className="text-5xl lg:text-7xl font-extrabold text-white leading-[1.1] tracking-tight mb-6">
                    Naikkan View, Subscriber, dan Monetisasi <span className="text-brand">YouTube</span> Anda Sekarang !
                  </h1>
                  <p className="text-lg text-slate-400 mb-10 max-w-lg leading-relaxed">
                    Dapatkan view, subscriber, dan jam tayang berkualitas tinggi untuk mempercepat monetisasi dan kredibilitas channel Anda.
                  </p>
                  <div className="flex flex-wrap gap-4">
                    <button
                      onClick={() => handleNavClick('Layanan')}
                      className="bg-brand text-white px-8 py-4 rounded-2xl font-bold text-lg flex items-center gap-2 hover:bg-brand-dark transition-all shadow-xl shadow-brand/40"
                    >
                      Lihat Layanan <ArrowRight size={20} />
                    </button>
                    <div className="flex items-center gap-4 px-6">
                      <div className="flex -space-x-3">
                        {[1, 2, 3, 4].map((i) => (
                          <img
                            key={i}
                            src={`https://picsum.photos/seed/avatar${i}/100/100`}
                            alt="User"
                            className="w-10 h-10 rounded-full border-2 border-dark-bg"
                            referrerPolicy="no-referrer"
                          />
                        ))}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">10,000+</p>
                        <p className="text-xs text-slate-500">Pelanggan Puas</p>
                      </div>
                    </div>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="relative"
                >
                  <div className="absolute -inset-4 bg-brand/20 blur-3xl rounded-full animate-pulse" />
                  <div className="relative glass p-8 rounded-[2rem] shadow-2xl border-white/5">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-colors">
                        <Eye className="text-brand mb-3" size={32} />
                        <h3 className="text-2xl font-bold text-white">1M+</h3>
                        <p className="text-sm text-slate-500">Views Terkirim</p>
                      </div>
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-colors">
                        <Users className="text-brand mb-3" size={32} />
                        <h3 className="text-2xl font-bold text-white">500K+</h3>
                        <p className="text-sm text-slate-500">Subscribers</p>
                      </div>
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-colors">
                        <Clock className="text-brand mb-3" size={32} />
                        <h3 className="text-2xl font-bold text-white">100K+</h3>
                        <p className="text-sm text-slate-500">Jam Tayang</p>
                      </div>
                      <div className="bg-white/5 p-6 rounded-2xl border border-white/5 hover:border-brand/30 transition-colors">
                        <ShieldCheck className="text-brand mb-3" size={32} />
                        <h3 className="text-2xl font-bold text-white">100%</h3>
                        <p className="text-sm text-slate-500">Aman & Legal</p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Why Choose Us Section */}
          <section className="pt-10 pb-24 bg-dark-bg border-y border-white/5">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {WHY_CHOOSE_US.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex flex-col items-center text-center p-6"
                  >
                    <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center text-brand mb-6">
                      <item.icon size={32} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">{item.title}</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Services Section */}
          <section id="layanan" className="pt-10 pb-24 bg-black/40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
              <h2 className="text-brand font-bold tracking-widest uppercase text-lg mb-4">Layanan Kami</h2>
              <h3 className="text-5xl lg:text-6xl font-extrabold text-white mb-6">Pilih Paket Pertumbuhan Anda</h3>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Kami menyediakan berbagai layanan optimasi YouTube dengan kualitas terbaik dan harga yang kompetitif.
              </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {SERVICES.map((service, index) => (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative group"
                >
                  {service.isBestSeller && (
                    <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-10 bg-brand text-white px-4 py-1 rounded-full text-xs font-bold shadow-lg shadow-brand/20">
                      BEST SELLER
                    </div>
                  )}
                  <div className="bg-dark-card h-full p-8 rounded-[2rem] border border-white/5 transition-all duration-300 group-hover:-translate-y-2 group-hover:border-brand/40 group-hover:shadow-2xl group-hover:shadow-brand/10 flex flex-col">
                    <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand mb-6 group-hover:bg-brand group-hover:text-white transition-colors">
                      <service.icon size={28} />
                    </div>
                    <h4 className="text-xl font-bold text-white mb-3">{service.title}</h4>
                    <p className="text-slate-500 text-sm mb-6 flex-grow">{service.description}</p>
                    <div className="mb-6">
                      <p className="text-xs text-slate-500 font-semibold uppercase mb-1">Harga</p>
                      <p className="text-xl font-extrabold text-brand">{service.price}</p>
                    </div>
                    <ul className="space-y-3 mb-8">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-2 text-sm text-slate-400">
                          <CheckCircle2 size={16} className="text-brand shrink-0" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo Arus Store, saya ingin memesan ${service.title}.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full py-4 rounded-xl border-2 border-brand text-brand font-bold hover:bg-brand hover:text-white transition-all text-center"
                    >
                      Pesan Sekarang
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* How it Works Section */}
          <section className="pt-10 pb-24 bg-dark-bg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-brand font-bold tracking-widest uppercase text-lg mb-4">Langkah Mudah</h2>
                <h3 className="text-5xl lg:text-6xl font-extrabold text-white mb-6">Cara Melakukan Pemesanan</h3>
              </div>
              <div className="grid md:grid-cols-3 gap-12">
                {HOW_IT_WORKS.map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.2 }}
                    className="relative p-8 bg-white/5 rounded-3xl border border-white/5"
                  >
                    <span className="absolute -top-6 -left-4 text-6xl font-black text-brand/10 select-none">
                      {item.step}
                    </span>
                    <h4 className="text-2xl font-bold text-white mb-4 relative z-10">{item.title}</h4>
                    <p className="text-slate-500 leading-relaxed relative z-10">{item.description}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Testimonials Section */}
          <section id="testimoni" className="pt-10 pb-24 bg-black text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
              <h2 className="text-brand font-bold tracking-widest uppercase text-lg mb-4">Testimoni</h2>
              <h3 className="text-5xl lg:text-6xl font-extrabold mb-6">Apa Kata Mereka?</h3>
              <p className="text-slate-400 max-w-2xl mx-auto text-lg">
                Ribuan kreator telah mempercayakan pertumbuhan channel mereka kepada Arus Store.
              </p>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
              {TESTIMONIALS.map((testi, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white/5 backdrop-blur-sm p-8 rounded-[2rem] border border-white/10 hover:border-brand/40 transition-colors"
                >
                  <div className="flex gap-1 text-brand mb-6">
                    {[...Array(testi.rating)].map((_, i) => (
                      <Star key={i} size={18} fill="currentColor" />
                    ))}
                  </div>
                  <p className="text-slate-300 italic mb-8 leading-relaxed">"{testi.comment}"</p>
                  <div className="flex items-center gap-4">
                    <img 
                      src={testi.avatar} 
                      alt={testi.name} 
                      className="w-12 h-12 rounded-full object-cover border-2 border-brand"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="font-bold text-white">{testi.name}</h4>
                      <p className="text-xs text-slate-500">{testi.role}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* FAQ Section */}
          <section id="faq" className="pt-10 pb-24 bg-dark-bg">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="text-center mb-16">
                <h2 className="text-brand font-bold tracking-widest uppercase text-lg mb-4">FAQ</h2>
                <h3 className="text-5xl font-extrabold text-white mb-6">Pertanyaan Umum</h3>
              </div>

              <div className="space-y-4">
                {FAQS.map((faq, index) => (
                  <div 
                    key={index}
                    className="border border-white/5 rounded-2xl overflow-hidden bg-white/5"
                  >
                    <button
                      onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-white/5 transition-colors"
                    >
                      <span className="font-bold text-white">{faq.question}</span>
                      <ChevronDown 
                        size={20} 
                        className={`text-slate-500 transition-transform ${activeFaq === index ? 'rotate-180 text-brand' : ''}`} 
                      />
                    </button>
                    <AnimatePresence>
                      {activeFaq === index && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="px-8 pb-6 text-slate-400 text-sm leading-relaxed"
                        >
                          {faq.answer}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </motion.div>
      ) : (
        <motion.div
          key="tools"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <ToolsPage onBack={() => setCurrentPage('home')} />
        </motion.div>
      )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-black py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-2">
              <button 
                onClick={() => handleNavClick('Home')}
                className="flex items-center gap-2 mb-6 hover:opacity-80 transition-opacity"
              >
                <div className="bg-brand p-2 rounded-xl text-white">
                  <TrendingUp size={24} />
                </div>
                <span className="text-2xl font-extrabold tracking-tighter text-white">
                  ARUS<span className="text-brand">STORE</span>
                </span>
              </button>
              <p className="text-slate-500 max-w-sm mb-8">
                Partner terpercaya untuk pertumbuhan channel YouTube Anda. Kami menyediakan layanan berkualitas dengan proses yang aman dan cepat.
              </p>
              
              <div className="mb-8">
                <h5 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Metode Pembayaran</h5>
                <div className="flex flex-wrap gap-4">
                  {PAYMENT_METHODS.map((payment) => (
                    <div key={payment.name} className="bg-white/10 p-2 rounded-lg border border-white/5 hover:bg-white/20 transition-colors">
                      <img src={payment.logo} alt={payment.name} className="h-6 w-auto grayscale hover:grayscale-0 transition-all" />
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex gap-4">
                {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                  <a 
                    key={social} 
                    href="#" 
                    className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center text-slate-400 hover:text-brand hover:bg-white/10 transition-all border border-white/5"
                  >
                    <span className="sr-only">{social}</span>
                    <div className="w-5 h-5 bg-current rounded-sm opacity-20" />
                  </a>
                ))}
              </div>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Navigasi</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><button onClick={() => handleNavClick('Home')} className="hover:text-brand transition-colors">Home</button></li>
                <li><button onClick={() => handleNavClick('Layanan')} className="hover:text-brand transition-colors">Layanan</button></li>
                <li><button onClick={() => handleNavClick('Tools')} className="hover:text-brand transition-colors">Tools</button></li>
                <li><button onClick={() => handleNavClick('Testimoni')} className="hover:text-brand transition-colors">Testimoni</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-white mb-6">Bantuan</h4>
              <ul className="space-y-4 text-slate-500 text-sm">
                <li><button onClick={() => handleNavClick('FAQ')} className="hover:text-brand transition-colors">FAQ</button></li>
                <li><a href="#" className="hover:text-brand transition-colors">Syarat & Ketentuan</a></li>
                <li><a href="#" className="hover:text-brand transition-colors">Kebijakan Privasi</a></li>
                <li><a href={`https://wa.me/${WHATSAPP_NUMBER}?text=Halo Arus Store, saya ingin bertanya sesuatu.`} target="_blank" rel="noopener noreferrer" className="hover:text-brand transition-colors">Kontak Admin</a></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-xs">
            <p>© 2026 Arus Store. All rights reserved. Created by <a href="https://instagram.com/fergians" target="_blank" rel="noopener noreferrer" className="text-brand hover:underline">fergians</a></p>
            <div className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-brand" />
              <span>Secure Payment & Data Protection</span>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating Elements */}
      <WhatsAppButton />
      <LiveOrderNotification />
    </div>
  );
}
