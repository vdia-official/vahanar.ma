
import React from 'react';

const AppPreview: React.FC = () => {
  return (
    <section className="py-24 dark-gradient px-6 overflow-hidden">
      <div className="container mx-auto">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          <div className="flex-1 reveal opacity-0 translate-y-8 transition-all duration-700">
            <span className="bg-[#D4873B] text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-6 inline-block">App Mobile</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8 leading-tight">
              Toute la mobilité dans votre poche
            </h2>
            <p className="text-xl text-white/70 mb-10">
              Une application intuitive conçue pour les voyageurs exigeants. Gérez vos réservations, contactez vos chauffeurs et découvrez de nouvelles aventures.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#D4873B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                </div>
                <div>
                  <p className="text-white font-bold">Expérience native</p>
                  <p className="text-white/50 text-sm">iOS & Android</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center">
                  <svg className="w-6 h-6 text-[#D4873B]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z"/></svg>
                </div>
                <div>
                  <p className="text-white font-bold">Ultra-rapide</p>
                  <p className="text-white/50 text-sm">Réservation en 60s</p>
                </div>
              </div>
            </div>

            <div className="inline-block bg-[#D4873B]/20 border border-[#D4873B]/40 px-6 py-4 rounded-2xl">
              <p className="text-white font-medium">Lancement officiel</p>
              <p className="text-[#D4873B] text-2xl font-black uppercase tracking-tighter">Mars 2025</p>
            </div>
          </div>

          <div className="flex-1 relative flex justify-center reveal opacity-0 translate-y-8 transition-all duration-700 delay-300">
            {/* Phone Mockups Overlapping */}
            <div className="relative w-full h-[450px] md:h-[600px]">
              {/* Phone 1: Details */}
              <div className="absolute top-0 left-0 w-[200px] md:w-[260px] aspect-[1/2] bg-[#1A2332] rounded-[2.5rem] border-4 border-white/10 shadow-2xl z-10 translate-x-12 translate-y-12 rotate-[-6deg]">
                <div className="p-4 flex flex-col h-full">
                  <div className="w-16 h-4 bg-white/5 rounded-full mb-6 mx-auto"></div>
                  <div className="w-full h-32 bg-white/10 rounded-xl mb-4"></div>
                  <div className="space-y-2">
                    <div className="w-full h-3 bg-white/20 rounded-full"></div>
                    <div className="w-2/3 h-3 bg-white/10 rounded-full"></div>
                  </div>
                </div>
              </div>
              
              {/* Phone 2: Home (Center) */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[220px] md:w-[280px] aspect-[1/2] bg-[#0A1520] rounded-[3rem] border-8 border-[#1A2332] shadow-2xl z-30">
                <div className="p-4 flex flex-col h-full overflow-hidden">
                  <div className="flex justify-center mb-6">
                    <div className="w-20 h-1 bg-white/10 rounded-full"></div>
                  </div>
                  <div className="text-white/60 text-[10px] mb-4">BONJOUR, MOHAMED</div>
                  <div className="text-white font-bold text-xl mb-6">Prêt pour votre prochain voyage ?</div>
                  <div className="bg-[#D4873B] rounded-2xl p-4 h-24 mb-4"></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white/5 h-20 rounded-xl"></div>
                    <div className="bg-white/5 h-20 rounded-xl"></div>
                  </div>
                </div>
              </div>

              {/* Phone 3: Confirmation */}
              <div className="absolute top-0 right-0 w-[200px] md:w-[260px] aspect-[1/2] bg-[#1A2332] rounded-[2.5rem] border-4 border-white/10 shadow-2xl z-20 -translate-x-12 translate-y-20 rotate-[6deg]">
                 <div className="p-4 flex flex-col h-full items-center justify-center text-center">
                    <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mb-4">
                      <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7"/></svg>
                    </div>
                    <div className="text-white font-bold mb-2">Succès !</div>
                    <div className="w-full h-2 bg-white/10 rounded-full mb-2"></div>
                    <div className="w-1/2 h-2 bg-white/10 rounded-full"></div>
                 </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppPreview;
