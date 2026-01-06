
import React from 'react';

const cities = [
  "Casablanca", "Marrakech", "Rabat", "Agadir", "Fès", "Tanger", "Essaouira"
];

const Cities: React.FC = () => {
  return (
    <section className="py-24 bg-white px-6">
      <div className="container mx-auto">
        <div className="text-center mb-16 reveal opacity-0 translate-y-8 transition-all duration-700">
          <h2 className="text-3xl font-bold mb-4">Disponible dans tout le Royaume</h2>
          <p className="text-[#6B7280]">Nous couvrons les principales destinations touristiques et d'affaires.</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4 reveal opacity-0 translate-y-8 transition-all duration-700">
          {cities.map((city, idx) => (
            <div 
              key={city} 
              className="px-8 py-4 rounded-full border border-[#F3F4F6] font-semibold text-[#0A1520] hover:border-[#D4873B] hover:text-[#D4873B] transition-all cursor-default shadow-sm hover:shadow-md"
              style={{ transitionDelay: `${idx * 50}ms` }}
            >
              {city}
            </div>
          ))}
          <div className="px-8 py-4 rounded-full bg-[#F3F4F6] text-[#6B7280] font-medium italic">
            + Bientôt plus
          </div>
        </div>
      </div>
    </section>
  );
};

export default Cities;
