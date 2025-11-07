"use client";

import { CommunityIcon, ShareIcon, EcoIcon, HeartIcon } from "./Icons";

export default function ValuesSection() {
  const values = [
    {
      icon: <CommunityIcon />,
      title: "Communauté",
      description: "Nous entretenons des liens solides avec les acteurs du quartier et créons un espace de rencontre pour tous."
    },
    {
      icon: <ShareIcon />,
      title: "Partage",
      description: "Chaque jour, nous mettons notre expertise au service de nos clients pour leur proposer les meilleurs jeux du moment."
    },
    {
      icon: <HeartIcon />,
      title: "Passion",
      description: "Notre équipe partage une conviction commune : le jeu crée des moments d'échange, de rire et de créativité."
    },
    {
      icon: <EcoIcon />,
      title: "Écoresponsabilité",
      description: "Nous nous engageons pour un avenir durable en privilégiant des pratiques respectueuses de l'environnement."
    }
  ];

  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-cream py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-navy mb-4">Nos Valeurs</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy/70 max-w-3xl mx-auto">
            Les principes qui guident notre action au quotidien
          </p>
        </div>
        
        {/* Values grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {values.map((value, index) => (
            <div 
              key={index}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-transparent hover:border-gold/30 group"
            >
              <div className="flex items-start space-x-6">
                <div className="text-gold group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                  {value.icon}
                </div>
                <div>
                  <h3 className="text-2xl font-semibold text-navy mb-3">
                    {value.title}
                  </h3>
                  <p className="text-navy/70 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom decoration */}
        <div className="mt-16 flex justify-center">
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-gold rounded-full"></div>
            <div className="w-3 h-3 bg-gold/60 rounded-full"></div>
            <div className="w-3 h-3 bg-gold/30 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
