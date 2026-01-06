
import React, { useState, useEffect } from 'react';
import { Logo } from './Logo';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-[60] transition-all duration-300 ${
        isScrolled || isMenuOpen ? 'bg-white py-4 shadow-sm' : 'bg-transparent py-6'
      }`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Logo className="h-8 md:h-10" color={(isScrolled || isMenuOpen) ? "#D4873B" : "#FFFFFF"} />
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#how-it-works" className={`font-medium transition-colors ${isScrolled ? 'text-[#0A1520] hover:text-[#D4873B]' : 'text-white/80 hover:text-white'}`}>
              Comment ça marche
            </a>
            <a href="#partner" className={`font-medium transition-colors ${isScrolled ? 'text-[#0A1520] hover:text-[#D4873B]' : 'text-white/80 hover:text-white'}`}>
              Devenir partenaire
            </a>
            <button className="bg-[#D4873B] hover:bg-[#B8742F] text-white px-6 py-2.5 rounded-full font-semibold transition-all hover:-translate-y-0.5 shadow-lg active:scale-95">
              S'inscrire
            </button>
          </div>

          {/* Mobile Toggle Button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`md:hidden p-2 transition-colors rounded-lg ${isScrolled || isMenuOpen ? 'text-[#0A1520]' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16m-7 6h7" />
              </svg>
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-50 bg-white transition-transform duration-500 ease-in-out md:hidden ${
        isMenuOpen ? 'translate-y-0' : '-translate-y-full'
      }`}>
        <div className="flex flex-col h-full pt-32 px-8 pb-12">
          <div className="flex flex-col gap-8 text-center">
            <a 
              href="#features" 
              onClick={handleLinkClick}
              className="text-2xl font-bold text-[#0A1520] hover:text-[#D4873B] transition-colors"
            >
              Services
            </a>
            <a 
              href="#how-it-works" 
              onClick={handleLinkClick}
              className="text-2xl font-bold text-[#0A1520] hover:text-[#D4873B] transition-colors"
            >
              Comment ça marche
            </a>
            <a 
              href="#partner" 
              onClick={handleLinkClick}
              className="text-2xl font-bold text-[#0A1520] hover:text-[#D4873B] transition-colors"
            >
              Devenir partenaire
            </a>
          </div>
          
          <div className="mt-auto flex flex-col gap-4">
            <button className="w-full bg-[#D4873B] text-white py-4 rounded-2xl font-bold text-xl shadow-lg active:scale-95 transition-transform">
              S'inscrire maintenant
            </button>
            <p className="text-center text-[#6B7280] text-sm">
              Lancement en Mars 2025
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
