"use client";

import { GameIcon } from "./Icons";

export default function CoverPage() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-navy via-navy to-[#2a2f4a] text-cream flex flex-col items-center justify-center p-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-32 h-32 border-4 border-gold/20 rounded-full"></div>
      <div className="absolute bottom-20 right-20 w-40 h-40 border-4 border-gold/20 rounded-lg rotate-45"></div>
      <div className="absolute top-1/2 left-10 w-24 h-24 border-4 border-gold/10 rounded-full"></div>
      
      {/* Logo placeholder */}
      <div className="mb-8 text-gold">
        <GameIcon />
      </div>
      
      {/* Company name */}
      <h1 className="text-7xl font-bold mb-6 text-center tracking-tight">
        Vi<span className="text-gold">Play</span>
      </h1>
      
      {/* Slogan */}
      <div className="max-w-3xl text-center">
        <p className="text-2xl md:text-3xl font-light leading-relaxed mb-4">
          Chaque jeu devient une expérience à partager
        </p>
        <p className="text-2xl md:text-3xl font-light leading-relaxed">
          et un lien à créer
        </p>
      </div>
      
      {/* Decorative line */}
      <div className="mt-12 w-32 h-1 bg-gold rounded-full"></div>
      
      {/* Subtitle */}
      <p className="mt-8 text-lg text-gold/80 font-light">
        Présentation de l'entreprise
      </p>
    </section>
  );
}
