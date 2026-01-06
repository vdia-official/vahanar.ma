
import React from 'react';
import WaitlistForm from './WaitlistForm';

const FinalCTA: React.FC = () => {
  return (
    <section className="py-24 gold-gradient px-6">
      <div className="container mx-auto max-w-4xl bg-[#0A1520] rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl reveal opacity-0 translate-y-8 transition-all duration-700">
        {/* Decorative circle */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#D4873B] opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-[#D4873B] opacity-10 rounded-full blur-3xl"></div>

        <div className="relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-8 leading-tight">
            Prêt à transformer vos <br className="hidden md:block" /> voyages au Maroc ?
          </h2>
          <p className="text-white/60 text-lg mb-12 max-w-xl mx-auto">
            Rejoignez les 400+ pré-inscrits et soyez informé dès l'ouverture officielle en Mars 2025.
          </p>
          
          <div className="flex justify-center mb-16">
            <WaitlistForm dark />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-white/10">
            <div>
              <p className="text-[#D4873B] text-3xl font-black mb-1">400+</p>
              <p className="text-white/40 text-sm font-bold uppercase tracking-wider">Inscrits</p>
            </div>
            <div>
              <p className="text-[#D4873B] text-3xl font-black mb-1">15+</p>
              <p className="text-white/40 text-sm font-bold uppercase tracking-wider">Partenaires</p>
            </div>
            <div>
              <p className="text-[#D4873B] text-3xl font-black mb-1">MARS 2025</p>
              <p className="text-white/40 text-sm font-bold uppercase tracking-wider">Lancement</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTA;
