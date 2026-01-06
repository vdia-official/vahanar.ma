
import React from 'react';
import { CarIcon, CompassIcon, LockIcon } from './Icons';

const features = [
  {
    title: "Location de véhicules",
    description: "Une large gamme de véhicules premium, des citadines agiles aux SUV familiaux pour tous vos trajets.",
    icon: <CarIcon />,
  },
  {
    title: "Tours & Expériences",
    description: "Découvrez le Maroc authentique avec nos tours guidés personnalisés et nos expériences sur mesure.",
    icon: <CompassIcon />,
  },
  {
    title: "Paiement sécurisé",
    description: "Transactions chiffrées et sécurisées via les méthodes de paiement locales et internationales.",
    icon: <LockIcon />,
  },
];

const Features: React.FC = () => {
  return (
    <section id="features" className="py-24 bg-white px-6">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal opacity-0 translate-y-8 transition-all duration-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Tout ce dont vous avez besoin pour vos déplacements</h2>
          <p className="text-[#6B7280] text-lg">VAHANAR centralise tous les services de mobilité pour une expérience sans friction.</p>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div 
              key={idx} 
              className="p-8 rounded-3xl bg-[#F8F9FA] border border-transparent transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:border-[#D4873B]/30 reveal opacity-0 translate-y-8 transition-all duration-700"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-[#D4873B] shadow-sm mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-4">{feature.title}</h3>
              <p className="text-[#6B7280] leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
