"use client";

import { StarIcon, LightbulbIcon } from "./Icons";

export default function MissionVisionSection() {
  return (
    <section className="min-h-screen bg-navy py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-cream mb-4">Mission & Vision</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>
        
        {/* Content */}
        <div className="grid md:grid-cols-2 gap-12">
          {/* Mission */}
          <div className="bg-gradient-to-br from-[#2a2f4a] to-[#1a1f3a] rounded-3xl p-10 border-2 border-gold/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/5 rounded-full -mr-16 -mt-16"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="text-gold mr-4">
                  <StarIcon />
                </div>
                <h3 className="text-3xl font-bold text-gold">Notre Mission</h3>
              </div>
              <div className="space-y-4 text-cream/90 leading-relaxed">
                <p className="text-lg">
                  <span className="font-semibold text-cream">Guider et conseiller</span> nos clients dans leur découverte ludique
                </p>
                <p className="text-lg">
                  <span className="font-semibold text-cream">Proposer les meilleurs jeux</span> adaptés à chaque profil et chaque moment
                </p>
                <p className="text-lg">
                  <span className="font-semibold text-cream">Créer un espace de vie</span> où le jeu devient un vecteur de lien social
                </p>
                <p className="text-lg">
                  <span className="font-semibold text-cream">Contribuer activement</span> à la dynamique locale du quartier
                </p>
              </div>
            </div>
          </div>
          
          {/* Vision */}
          <div className="bg-gradient-to-br from-gold to-[#e6b82e] rounded-3xl p-10 relative overflow-hidden">
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-navy/10 rounded-full -ml-16 -mb-16"></div>
            <div className="relative z-10">
              <div className="flex items-center mb-6">
                <div className="text-navy mr-4">
                  <LightbulbIcon />
                </div>
                <h3 className="text-3xl font-bold text-navy">Notre Vision</h3>
              </div>
              <div className="space-y-4 text-navy/90 leading-relaxed">
                <p className="text-lg">
                  Faire de <span className="font-semibold text-navy">ViPlay bien plus qu'un magasin</span>
                </p>
                <p className="text-lg">
                  Un <span className="font-semibold text-navy">espace de vie, d'échange et de plaisir collectif</span>
                </p>
                <p className="text-lg">
                  Où le jeu devient un <span className="font-semibold text-navy">moyen de créer du lien</span>
                </p>
                <p className="text-lg">
                  Un lieu pour <span className="font-semibold text-navy">se rencontrer et s'évader</span> ensemble
                </p>
              </div>
            </div>
          </div>
        </div>
        
        {/* Bottom quote */}
        <div className="mt-16 text-center">
          <p className="text-xl text-cream/80 italic max-w-3xl mx-auto leading-relaxed">
            "Notre ambition est claire : transformer chaque visite en une expérience mémorable et chaque jeu en un moment de connexion humaine."
          </p>
        </div>
      </div>
    </section>
  );
}
