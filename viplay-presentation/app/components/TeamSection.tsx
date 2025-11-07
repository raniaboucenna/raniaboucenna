"use client";

import { CommunityIcon } from "./Icons";

export default function TeamSection() {
  const teamValues = [
    "Expertise et passion du jeu",
    "Conseil personnalisé",
    "Écoute et bienveillance",
    "Découverte et innovation"
  ];

  return (
    <section className="min-h-screen bg-cream py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-navy mb-4">Notre Équipe</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full mb-6"></div>
          <p className="text-xl text-navy/70 max-w-3xl mx-auto">
            Des passionnés au service de votre expérience ludique
          </p>
        </div>
        
        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-12">
          <div className="order-2 md:order-1">
            <div className="bg-gradient-to-br from-navy to-[#2a2f4a] rounded-3xl p-10 text-cream">
              <h3 className="text-3xl font-semibold mb-6 text-gold">
                Plus que des vendeurs
              </h3>
              <p className="text-lg leading-relaxed mb-6">
                Nos vendeurs ne se contentent pas de vendre : ils <span className="font-semibold text-gold">guident, expliquent, conseillent</span>, et font découvrir de nouvelles expériences ludiques adaptées à chaque profil.
              </p>
              <p className="text-lg leading-relaxed">
                Chaque membre de notre équipe partage une <span className="font-semibold text-gold">passion authentique</span> pour l'univers du jeu et s'engage à créer des moments d'échange uniques.
              </p>
            </div>
          </div>
          
          <div className="order-1 md:order-2 flex justify-center">
            <div className="bg-white rounded-3xl p-12 shadow-xl border-2 border-gold/20">
              <div className="text-gold flex justify-center mb-6">
                <CommunityIcon />
              </div>
              <h3 className="text-2xl font-semibold text-navy text-center mb-8">
                Notre ADN
              </h3>
              <ul className="space-y-4">
                {teamValues.map((value, index) => (
                  <li key={index} className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-gold rounded-full flex-shrink-0"></div>
                    <span className="text-navy/80">{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        
        {/* Team qualities */}
        <div className="grid md:grid-cols-4 gap-6 mt-16">
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="text-3xl mb-3">🎯</div>
            <h4 className="font-semibold text-navy mb-2">Experts</h4>
            <p className="text-sm text-navy/70">Connaissance approfondie des jeux</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="text-3xl mb-3">💡</div>
            <h4 className="font-semibold text-navy mb-2">Conseillers</h4>
            <p className="text-sm text-navy/70">Recommandations personnalisées</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="text-3xl mb-3">🤝</div>
            <h4 className="font-semibold text-navy mb-2">À l'écoute</h4>
            <p className="text-sm text-navy/70">Attentifs à vos besoins</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-all hover:-translate-y-1">
            <div className="text-3xl mb-3">❤️</div>
            <h4 className="font-semibold text-navy mb-2">Passionnés</h4>
            <p className="text-sm text-navy/70">Amoureux du jeu</p>
          </div>
        </div>
      </div>
    </section>
  );
}
