
import React from 'react';
import WaitlistForm from './WaitlistForm';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen dark-gradient pt-32 pb-20 px-6 flex items-center overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-[-10%] right-[-10%] w-[60%] h-[60%] bg-[#D4873B] opacity-[0.05] rounded-full blur-[120px]"></div>
      
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-16">
        <div className="flex-1 text-left z-10 reveal opacity-0 translate-y-8 transition-all duration-700">
          <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8">
            <span className="flex h-2 w-2 rounded-full bg-[#10B981]"></span>
            <span className="text-white/80 text-sm font-medium">Bientôt disponible en Mars 2025</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">
            Votre voyage au <span className="text-gold">Maroc</span> commence ici
          </h1>
          
          <p className="text-xl text-white/70 mb-10 max-w-2xl leading-relaxed">
            Réservez vos voitures, chauffeurs privés et tours touristiques en une seule application. 
            La mobilité simplifiée pour explorer le Royaume.
          </p>

          <WaitlistForm dark />
          
          <div className="mt-8 flex items-center gap-4">
            <div className="flex -space-x-3">
              {[1, 2, 3, 4].map((i) => (
                <img 
                  key={i}
                  src={`https://picsum.photos/seed/${i + 10}/48/48`}
                  alt="User"
                  className="w-10 h-10 rounded-full border-2 border-[#1A2332]"
                />
              ))}
            </div>
            <p className="text-white/60 text-sm">
              <span className="text-white font-bold">+400 personnes</span> sur liste d'attente
            </p>
          </div>

          <div className="mt-12 flex gap-4 opacity-40">
            <div className="border border-white/20 rounded-lg px-4 py-2 flex items-center gap-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.96.95-2.06 1.72-3.3 1.72-1.25 0-1.63-.78-2.92-.78-1.3 0-1.74.76-2.93.76-1.2 0-2.3-.77-3.26-1.72-1.95-1.93-3.44-5.46-3.44-8.72 0-3.33 2.1-5.1 4.14-5.1 1.08 0 2.1.75 2.76.75.65 0 1.66-.75 2.78-.75 1.15 0 2.22.6 2.92 1.48-2.35 1.3-1.96 4.67.4 5.67-.9 2.13-2.2 4.45-3.15 5.79zM12 5.03c.5-.6 1.02-1.4 1.02-2.3 0-.15-.02-.3-.04-.44-.8.03-1.8.54-2.38 1.2-.5.58-.96 1.42-.96 2.28 0 .16.03.3.05.4.85-.06 1.8-.57 2.3-1.14z"/></svg>
              <div>
                <p className="text-[10px] text-white/60 uppercase font-bold tracking-wider leading-none">Disponible bientôt</p>
                <p className="text-sm text-white font-bold leading-none mt-1">App Store</p>
              </div>
            </div>
            <div className="border border-white/20 rounded-lg px-4 py-2 flex items-center gap-3">
              <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M17.523 15.304l-2.555-2.556a3.504 3.504 0 00.32-1.503c0-1.931-1.569-3.5-3.5-3.5a3.483 3.483 0 00-1.748.468L6.46 4.633a.5.5 0 00-.734.654l2.555 2.556a3.504 3.504 0 00-.32 1.503c0 1.931 1.569 3.5 3.5 3.5a3.483 3.483 0 001.748-.468l3.579 3.58a.5.5 0 00.734-.654z"/></svg>
              <div>
                <p className="text-[10px] text-white/60 uppercase font-bold tracking-wider leading-none">Disponible bientôt</p>
                <p className="text-sm text-white font-bold leading-none mt-1">Google Play</p>
              </div>
            </div>
          </div>
        </div>

        <div className="flex-1 relative reveal opacity-0 translate-y-8 transition-all duration-700 delay-300">
          <div className="relative mx-auto w-[280px] md:w-[320px] aspect-[1/2] bg-[#0A1520] rounded-[3rem] border-8 border-[#1A2332] shadow-2xl overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-full p-4 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <div className="text-white/40 text-[10px] font-bold tracking-widest">VAHANAR</div>
                <div className="w-12 h-1 bg-white/20 rounded-full"></div>
              </div>
              <div className="flex items-center justify-between mb-8">
                <div>
                  <p className="text-white/60 text-xs">Bonjour,</p>
                  <p className="text-white font-bold text-lg">Explorateur</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-[#D4873B]/20 overflow-hidden">
                  <img src="https://picsum.photos/seed/profile/80/80" alt="Profile" />
                </div>
              </div>
              
              <div className="bg-white/5 rounded-2xl p-4 mb-6">
                <p className="text-white/40 text-[10px] mb-2 font-bold">OÙ ALLEZ-VOUS ?</p>
                <div className="flex items-center gap-3 text-white/20 border-b border-white/10 pb-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                  <span className="text-sm">Marrakech, Maroc...</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-[#D4873B] rounded-2xl p-4 h-32 flex flex-col justify-end shadow-lg shadow-[#D4873B]/20">
                  <div className="bg-white/20 w-8 h-8 rounded-lg flex items-center justify-center mb-2">
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
                  </div>
                  <p className="text-white font-bold">Louer une voiture</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-2xl p-4 h-24 flex flex-col justify-end">
                    <p className="text-white/80 font-bold text-sm">Chauffeur</p>
                  </div>
                  <div className="bg-white/5 rounded-2xl p-4 h-24 flex flex-col justify-end">
                    <p className="text-white/80 font-bold text-sm">Tours</p>
                  </div>
                </div>
              </div>
            </div>
            {/* Gloss reflection */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent pointer-events-none"></div>
          </div>
          
          {/* Floating cards */}
          <div className="absolute top-1/4 -right-8 md:-right-12 bg-white rounded-2xl p-4 shadow-xl border border-[#F3F4F6] max-w-[160px] animate-bounce-slow">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"/></svg>
              </div>
              <p className="text-[10px] font-bold text-[#6B7280]">CONFIRMÉ</p>
            </div>
            <p className="text-xs text-[#0A1520] font-medium">Location BMW X5</p>
            <p className="text-[10px] text-[#6B7280]">Demain, 10:00</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s infinite ease-in-out;
        }
      `}</style>
    </section>
  );
};

export default Hero;
