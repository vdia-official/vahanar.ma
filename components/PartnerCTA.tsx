
import React, { useState } from 'react';
import { FormStatus } from '../types';

const PartnerCTA: React.FC = () => {
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');
    setTimeout(() => setStatus('success'), 1500);
  };

  return (
    <section id="partner" className="py-24 gold-gradient px-6 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 left-0 w-full h-full opacity-10 flex flex-wrap pointer-events-none">
        {Array.from({ length: 12 }).map((_, i) => (
          <div key={i} className="w-1/4 h-1/3 border border-white"></div>
        ))}
      </div>

      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16 relative z-10">
        <div className="flex-1 text-white reveal opacity-0 translate-y-8 transition-all duration-700">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
            Développez votre activité avec VAHANAR
          </h2>
          <p className="text-xl text-white/90 mb-10 leading-relaxed">
            Agences de location, guides touristiques ou chauffeurs indépendants : 
            rejoignez la plateforme leader de la mobilité premium au Maroc.
          </p>
          
          <ul className="space-y-6">
            {[
              "Accès à une clientèle internationale premium",
              "Gestion simplifiée via notre interface partenaire",
              "Paiements garantis et ponctuels",
              "Support professionnel dédié"
            ].map((benefit, i) => (
              <li key={i} className="flex items-center gap-4 text-lg">
                <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                </div>
                {benefit}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex-1 w-full max-w-xl reveal opacity-0 translate-y-8 transition-all duration-700 delay-200">
          <div className="bg-white rounded-[2rem] p-8 md:p-10 shadow-2xl relative">
            <h3 className="text-2xl font-bold mb-6 text-[#0A1520]">Devenir partenaire</h3>
            
            {status === 'success' ? (
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center text-green-600 mx-auto mb-6">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
                </div>
                <h4 className="text-xl font-bold mb-2">Demande reçue !</h4>
                <p className="text-[#6B7280]">Notre équipe vous contactera sous 24h.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input required type="text" placeholder="Nom entreprise" className="w-full px-5 py-3.5 rounded-xl border border-[#F3F4F6] focus:border-[#D4873B] outline-none transition-all" />
                  <input required type="email" placeholder="Email" className="w-full px-5 py-3.5 rounded-xl border border-[#F3F4F6] focus:border-[#D4873B] outline-none transition-all" />
                </div>
                <input required type="tel" placeholder="Téléphone" className="w-full px-5 py-3.5 rounded-xl border border-[#F3F4F6] focus:border-[#D4873B] outline-none transition-all" />
                <select required className="w-full px-5 py-3.5 rounded-xl border border-[#F3F4F6] focus:border-[#D4873B] outline-none transition-all bg-white appearance-none">
                  <option value="">Type de service</option>
                  <option value="rental">Location de voiture</option>
                  <option value="chauffeur">Chauffeur privé</option>
                  <option value="tours">Tours & Expériences</option>
                </select>
                <button 
                  disabled={status === 'loading'}
                  className="w-full bg-[#0A1520] hover:bg-[#1A2332] text-white py-4 rounded-xl font-bold text-lg transition-all hover:shadow-lg active:scale-95 disabled:opacity-70 flex items-center justify-center"
                >
                  {status === 'loading' ? (
                    <svg className="animate-spin h-6 w-6 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  ) : (
                    "Envoyer ma candidature"
                  )}
                </button>
              </form>
            )}
            
            <p className="text-[#6B7280] text-xs mt-6 text-center">
              En envoyant ce formulaire, vous acceptez nos conditions de partenariat.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerCTA;
