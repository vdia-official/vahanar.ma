
import React from 'react';
import { SearchIcon, CalendarIcon, StarIcon } from './Icons';

const steps = [
  {
    num: "01",
    title: "Recherchez",
    text: "Trouvez le service ou le véhicule idéal parmi notre catalogue sélectionné.",
    icon: <SearchIcon />,
  },
  {
    num: "02",
    title: "Réservez",
    text: "Configurez vos options et payez en toute sécurité en quelques clics.",
    icon: <CalendarIcon />,
  },
  {
    num: "03",
    title: "Profitez",
    text: "Votre voyage commence ! Un support dédié vous accompagne 24/7.",
    icon: <StarIcon />,
  },
];

const HowItWorks: React.FC = () => {
  return (
    <section id="how-it-works" className="py-24 bg-[#F8F9FA] px-6">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-20 reveal opacity-0 translate-y-8 transition-all duration-700">
          <span className="text-[#D4873B] font-bold tracking-widest text-sm uppercase">Simplicité</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-4">Comment ça marche ?</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-12 relative">
          {/* Connector line hidden on mobile */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-[#D4873B]/10 -translate-y-1/2 z-0"></div>
          
          {steps.map((step, idx) => (
            <div 
              key={idx} 
              className="relative z-10 flex flex-col items-center text-center reveal opacity-0 translate-y-8 transition-all duration-700"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="text-6xl font-black text-[#D4873B]/5 absolute -top-8 left-1/2 -translate-x-1/2 select-none">
                {step.num}
              </div>
              <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center text-[#D4873B] shadow-xl shadow-[#D4873B]/5 border-4 border-[#F8F9FA] mb-8 relative">
                {step.icon}
                <div className="absolute -bottom-2 -right-2 bg-[#D4873B] text-white text-[10px] font-bold w-6 h-6 rounded-full flex items-center justify-center">
                  {idx + 1}
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
              <p className="text-[#6B7280] max-w-xs">{step.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
