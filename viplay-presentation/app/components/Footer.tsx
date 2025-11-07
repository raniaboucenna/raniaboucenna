"use client";

export default function Footer() {
  return (
    <footer className="bg-navy text-cream py-12 px-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Company info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Vi<span className="text-gold">Play</span>
            </h3>
            <p className="text-cream/70 leading-relaxed">
              Votre référence locale dans l'univers du jeu de société depuis 5 ans.
            </p>
          </div>
          
          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Contact</h4>
            <div className="space-y-2 text-cream/70">
              <p>📍 Centre-ville</p>
              <p>📧 contact@viplay.fr</p>
              <p>📞 +33 (0)1 23 45 67 89</p>
            </div>
          </div>
          
          {/* Social */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gold">Suivez-nous</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 bg-gold/20 hover:bg-gold/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-gold">f</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gold/20 hover:bg-gold/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-gold">in</span>
              </a>
              <a href="#" className="w-10 h-10 bg-gold/20 hover:bg-gold/30 rounded-full flex items-center justify-center transition-colors">
                <span className="text-gold">ig</span>
              </a>
            </div>
          </div>
        </div>
        
        {/* Bottom bar */}
        <div className="border-t border-cream/20 pt-8 text-center">
          <p className="text-cream/60 text-sm">
            © 2024 ViPlay - Tous droits réservés | Chaque jeu devient une expérience à partager
          </p>
        </div>
      </div>
    </footer>
  );
}
