
import React from 'react';
import { StarIcon } from './Icons';

const testimonials = [
  {
    id: 1,
    name: "Thomas L.",
    role: "Voyageur d'affaires",
    avatar: "https://picsum.photos/seed/user1/100/100",
    content: "Une flexibilité incroyable. J'ai pu réserver un chauffeur à Casablanca puis une location à Marrakech en un clin d'œil.",
    rating: 5,
  },
  {
    id: 2,
    name: "Sarah M.",
    role: "Touriste Digitale",
    avatar: "https://picsum.photos/seed/user2/100/100",
    content: "L'interface est d'un premium rare. On sent que chaque détail a été pensé pour le confort de l'utilisateur.",
    rating: 5,
  },
  {
    id: 3,
    name: "Yassine B.",
    role: "Partenaire Agence",
    avatar: "https://picsum.photos/seed/user3/100/100",
    content: "En tant qu'agence locale, VAHANAR nous apporte une visibilité internationale sans précédent.",
    rating: 5,
  }
];

const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-[#F8F9FA] px-6">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16 reveal opacity-0 translate-y-8 transition-all duration-700">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ce que disent nos premiers utilisateurs</h2>
          <p className="text-[#6B7280]">Déjà une communauté qui nous fait confiance avant le lancement officiel.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <div 
              key={t.id} 
              className="bg-white p-8 rounded-3xl shadow-sm border border-[#F3F4F6] reveal opacity-0 translate-y-8 transition-all duration-700"
              style={{ transitionDelay: `${idx * 150}ms` }}
            >
              <div className="flex gap-1 mb-6">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <StarIcon key={i} />
                ))}
              </div>
              <p className="text-[#0A1520] mb-8 italic leading-relaxed">
                "{t.content}"
              </p>
              <div className="flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="w-12 h-12 rounded-full border border-[#F3F4F6]" />
                <div>
                  <p className="font-bold text-[#0A1520]">{t.name}</p>
                  <p className="text-[#6B7280] text-sm">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
