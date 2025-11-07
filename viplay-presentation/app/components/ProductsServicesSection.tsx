"use client";

import { GameIcon, ShareIcon, StarIcon } from "./Icons";

export default function ProductsServicesSection() {
  const offerings = [
    {
      icon: <GameIcon />,
      title: "Large sélection de jeux",
      items: [
        "Jeux de société pour tous les âges",
        "Nouveautés et classiques incontournables",
        "Jeux pour familles, experts et collectionneurs",
        "Éditions limitées et exclusivités"
      ]
    },
    {
      icon: <ShareIcon />,
      title: "Conseil personnalisé",
      items: [
        "Recommandations adaptées à vos goûts",
        "Explications des règles et mécaniques",
        "Démonstrations en boutique",
        "Aide au choix selon l'occasion"
      ]
    },
    {
      icon: <StarIcon />,
      title: "Expériences ludiques",
      items: [
        "Espace de découverte en boutique",
        "Événements et soirées jeux",
        "Animations communautaires",
        "Partenariats locaux"
      ]
    }
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-cream py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-navy mb-4">Nos Produits & Services</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy/70 max-w-3xl mx-auto">
            Une offre complète pour tous les passionnés de jeux
          </p>
        </div>
        
        {/* Offerings */}
        <div className="space-y-8 mb-16">
          {offerings.map((offering, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-gold/30"
            >
              <div className="flex flex-col md:flex-row items-start md:items-center space-y-6 md:space-y-0 md:space-x-8">
                <div className="text-gold flex-shrink-0">
                  {offering.icon}
                </div>
                <div className="flex-grow">
                  <h3 className="text-2xl font-semibold text-navy mb-4">
                    {offering.title}
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {offering.items.map((item, idx) => (
                      <div key={idx} className="flex items-start space-x-2">
                        <div className="w-1.5 h-1.5 bg-gold rounded-full mt-2 flex-shrink-0"></div>
                        <span className="text-navy/70">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Call to action */}
        <div className="bg-gradient-to-r from-navy via-[#2a2f4a] to-navy rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5">
            <div className="absolute top-10 left-10 w-20 h-20 border-4 border-gold rounded-full"></div>
            <div className="absolute bottom-10 right-10 w-32 h-32 border-4 border-gold rounded-lg rotate-45"></div>
            <div className="absolute top-1/2 right-1/4 w-16 h-16 border-4 border-gold rounded-full"></div>
          </div>
          <div className="relative z-10">
            <h3 className="text-3xl font-bold text-cream mb-4">
              Venez découvrir notre univers
            </h3>
            <p className="text-xl text-cream/80 max-w-2xl mx-auto leading-relaxed">
              Notre boutique vous attend au cœur du centre-ville pour partager avec vous notre passion du jeu et vous faire vivre des expériences ludiques inoubliables.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
