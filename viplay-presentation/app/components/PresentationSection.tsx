"use client";

import { LocationIcon, HeartIcon } from "./Icons";

export default function PresentationSection() {
  return (
    <section className="min-h-screen bg-cream py-20 px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-navy mb-4">Présentation</h2>
          <div className="w-24 h-1 bg-gold mx-auto rounded-full"></div>
        </div>
        
        {/* Main content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <p className="text-lg text-navy/80 leading-relaxed">
              Bienvenue chez <span className="font-semibold text-navy">ViPlay</span>, où chaque jeu devient une expérience à partager et un lien à créer.
            </p>
            <p className="text-lg text-navy/80 leading-relaxed">
              Depuis <span className="font-semibold text-gold">cinq ans</span>, ViPlay s'est imposée comme une référence locale dans l'univers du jeu de société.
            </p>
            <p className="text-lg text-navy/80 leading-relaxed">
              Située en plein cœur du centre-ville, notre boutique offre un véritable espace de découverte pour tous les passionnés du jeu qu'ils soient novices, familles, ou collectionneurs aguerris.
            </p>
          </div>
          
          <div className="bg-white rounded-3xl p-8 shadow-lg border-2 border-gold/20">
            <div className="flex items-center justify-center mb-6 text-gold">
              <LocationIcon />
            </div>
            <h3 className="text-2xl font-semibold text-navy text-center mb-4">
              Au cœur de la ville
            </h3>
            <p className="text-navy/70 text-center">
              Un emplacement stratégique pour servir notre communauté locale
            </p>
          </div>
        </div>
        
        {/* Quote section */}
        <div className="bg-gradient-to-r from-navy to-[#2a2f4a] rounded-3xl p-12 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-10">
            <div className="absolute top-10 left-10 text-gold">
              <HeartIcon />
            </div>
            <div className="absolute bottom-10 right-10 text-gold">
              <HeartIcon />
            </div>
          </div>
          <div className="relative z-10">
            <div className="text-6xl text-gold mb-4">"</div>
            <p className="text-2xl text-cream font-light leading-relaxed max-w-4xl mx-auto">
              Le jeu est bien plus qu'un produit, c'est un moment d'échange, de rire et de créativité.
            </p>
            <div className="text-6xl text-gold mt-4">"</div>
          </div>
        </div>
        
        {/* Additional info */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-gold mb-2">5 ans</div>
            <p className="text-navy/70">d'expérience</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-gold mb-2">100%</div>
            <p className="text-navy/70">passion du jeu</p>
          </div>
          <div className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-xl transition-shadow">
            <div className="text-4xl font-bold text-gold mb-2">Local</div>
            <p className="text-navy/70">ancré dans la ville</p>
          </div>
        </div>
      </div>
    </section>
  );
}
