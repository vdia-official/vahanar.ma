
import React from 'react';
import { Logo } from './Logo';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A1520] text-white pt-20 pb-10 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1">
            <Logo color="#FFFFFF" className="h-8 mb-6" />
            <p className="text-white/50 leading-relaxed max-w-xs">
              La solution de mobilité premium au Maroc. Simplifier vos déplacements, d'un point A à un point B, partout dans le Royaume.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold text-lg mb-6">Service</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Location de voiture</a></li>
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Chauffeur privé</a></li>
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Expériences & Tours</a></li>
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Vahanar Pro</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Entreprise</h4>
            <ul className="space-y-4 text-white/60">
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">À propos</a></li>
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Partenaires</a></li>
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Carrières</a></li>
              <li><a href="#" className="hover:text-[#D4873B] transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Suivez-nous</h4>
            <div className="flex gap-4 mb-8">
              {['facebook', 'twitter', 'instagram', 'linkedin'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#D4873B] transition-all">
                  <span className="sr-only">{social}</span>
                  <div className="w-5 h-5 bg-current opacity-60"></div>
                </a>
              ))}
            </div>
            <p className="text-white/40 text-sm">Abonnez-vous à notre newsletter pour les actualités.</p>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/40 text-sm">
            © 2025 VAHANAR. Tous droits réservés. Fabriqué avec passion au Maroc.
          </p>
          <div className="flex gap-8 text-white/40 text-sm">
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
            <a href="#" className="hover:text-white transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">CGV</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
