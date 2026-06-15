import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { X, ArrowRight, Menu, ChevronDown, ChevronRight } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileSubmenuOpen, setMobileSubmenuOpen] = useState(false);
  
  const headerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { id: 1, title: 'À Propos', path: '/About', links: [] },
    { 
      id: 3, 
      title: 'Services', 
      path: '/services', 
      links: ['Rénovation', 'Éco-responsable', 'Construction', 'Aménagement'] 
    },
    { id: 0, title: 'Projets', path: '/Projects', links: [] },
    { id: 4, title: 'Contact', path: '/contact', links: [] },
  ];

  // Handle Scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setActiveSubmenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isMobileMenuOpen]);

  const handleMenuClick = (e, item) => {
    if (item.links && item.links.length > 0) {
      e.preventDefault();
      setActiveSubmenu(activeSubmenu === item.id ? null : item.id);
    } else {
      setActiveSubmenu(null);
      navigate(item.path);
    }
  };

  const normalizePath = (str) => str.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  return (
    <>
      <header 
        ref={headerRef}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled || activeSubmenu !== null 
            ? 'bg-[#8B0000] py-3 shadow-xl backdrop-blur-md' 
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between">
            
            {/* LOGO */}
            <div className="flex-shrink-0">
  <Link to="/" onClick={() => { setActiveSubmenu(null); setIsMobileMenuOpen(false); }}>
  <img
    src="/logo1.png"
    alt="Ideal Construction"
    className={`transition-all duration-500 object-contain
      h-20 lg:h-40
    `}
  />
</Link>
            </div>

            {/* NAVIGATION DESKTOP */}
            <nav className="hidden lg:block">
              <ul className="flex space-x-10">
                {menuItems.map((item) => (
                  <li key={item.id} className="relative">
                    <button 
                      onClick={(e) => handleMenuClick(e, item)}
                      className={`text-white font-bold uppercase text-[11px] tracking-[0.3em] py-4 border-b-2 flex items-center gap-2 transition-all ${
                        activeSubmenu === item.id || location.pathname === item.path
                          ? 'border-white' 
                          : 'border-transparent hover:border-white/50'
                      }`}
                    >
                      {item.title}
                      {item.links.length > 0 && (
                        <ChevronDown size={14} className={`transition-transform duration-300 ${activeSubmenu === item.id ? 'rotate-180' : ''}`} />
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* MOBILE TOGGLE */}
            <button 
              className="lg:hidden text-white p-2" 
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <Menu size={32} />
            </button>
          </div>
        </div>

        {/* MEGA MENU (DESKTOP) */}
        <div 
          className={`hidden lg:block absolute left-0 w-full bg-[#660000] transition-all duration-500 ease-in-out overflow-hidden shadow-2xl ${
            activeSubmenu !== null ? 'max-h-[500px] opacity-100 border-t border-white/10' : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="container mx-auto px-6 py-16">
            <div className="flex">
              <div className="w-1/3 border-r border-white/10 pr-12">
                <h6 className="text-white uppercase text-[10px] tracking-widest mb-4">Notre Expertise</h6>
                <h2 className="text-white text-4xl font-serif italic mb-6 leading-tight">
                  {menuItems.find(i => i.id === activeSubmenu)?.title === 'Services' ? 'Ingénierie & Construction' : 'À découvrir'}
                </h2>
                <button 
                  onClick={() => { navigate('/services'); setActiveSubmenu(null); }}
                  className="group bg-white text-black px-8 py-3 flex items-center font-bold text-[10px] uppercase tracking-widest hover:bg-black hover:text-white transition-all"
                >
                  VOIR TOUS NOS SERVICES <ArrowRight size={18} className="ml-3 group-hover:translate-x-2 transition-transform" />
                </button>
              </div>
              
              <div className="w-2/3 pl-12 grid grid-cols-2 gap-x-12 gap-y-2">
                {menuItems.find(i => i.id === activeSubmenu)?.links.map((link, idx) => (
                  <Link 
                    key={idx} 
                    to={`/services/${normalizePath(link)}`} 
                    onClick={() => setActiveSubmenu(null)}
                    className="text-white text-lg font-bold flex justify-between items-center py-4 border-b border-white/5 hover:pl-4 transition-all duration-300"
                  >
                    {link} <ArrowRight size={16} className="opacity-30" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* MOBILE MENU (FULL SCREEN OVERLAY) */}
      <div className={`fixed inset-0 bg-[#8B0000] z-[70] transition-transform duration-500 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
         <div className="flex flex-col h-full p-8">
            <div className="flex justify-between items-center mb-12">
                <img src="/whitelogo.png" alt="Logo" className="h-12" />
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-white p-2">
                    <X size={35} />
                </button>
            </div>
            
            <nav className="flex flex-col space-y-4 overflow-y-auto">
                {menuItems.map(item => (
                  <div key={item.id} className="border-b border-white/10">
                    {item.links.length > 0 ? (
                      <>
                        <button 
                          onClick={() => setMobileSubmenuOpen(!mobileSubmenuOpen)}
                          className="w-full flex justify-between items-center text-white text-3xl font-bold uppercase py-4"
                        >
                          {item.title}
                          <ChevronDown className={`transition-transform ${mobileSubmenuOpen ? 'rotate-180' : ''}`} size={24} />
                        </button>
                        <div className={`transition-all duration-300 overflow-hidden ${mobileSubmenuOpen ? 'max-h-80 mb-4' : 'max-h-0'}`}>
                          {item.links.map((link, idx) => (
                            <Link
                              key={idx}
                              to={`/services/${normalizePath(link)}`}
                              onClick={() => setIsMobileMenuOpen(false)}
                              className="flex items-center text-white/80 text-xl py-3 pl-4"
                            >
                              <ChevronRight size={16} className="mr-2" /> {link}
                            </Link>
                          ))}
                        </div>
                      </>
                    ) : (
                      <Link 
                        to={item.path} 
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block text-white text-3xl font-bold uppercase py-4"
                      >
                        {item.title}
                      </Link>
                    )}
                  </div>
                ))}
            </nav>

            <div className="mt-auto pt-10">
              <button 
                onClick={() => { navigate('/contact'); setIsMobileMenuOpen(false); }}
                className="w-full bg-white text-[#8B0000] font-bold py-4 uppercase tracking-widest text-sm"
              >
                Demander un Devis
              </button>
            </div>
         </div>
      </div>
    </>
  );
};

export default Header;