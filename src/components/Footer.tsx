interface FooterProps {
  accentColor: string;
}

export default function Footer({ accentColor }: FooterProps) {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Pour le moment, simple mailto
    const form = e.currentTarget;
    const nom = (form.elements.namedItem('nom') as HTMLInputElement).value;
    const email = (form.elements.namedItem('email') as HTMLInputElement).value;
    const sujet = (form.elements.namedItem('sujet') as HTMLInputElement).value;
    const message = (form.elements.namedItem('message') as HTMLTextAreaElement).value;
    
    const mailtoLink = `mailto:contact@fleurphoenix.com?subject=${encodeURIComponent(sujet)}&body=${encodeURIComponent(`Nom: ${nom}\nEmail: ${email}\n\n${message}`)}`;
    window.location.href = mailtoLink;
  };

  return (
    <footer id="contact" className="py-12 transition-all duration-500" style={{ backgroundColor: 'rgba(26, 26, 26, 0.88)', backdropFilter: 'blur(8px)', borderTop: `2px solid ${accentColor}40`, color: '#e8e8e8' }}>
      <div className="container mx-auto px-8">
        <h2 className="text-4xl md:text-5xl font-light tracking-wide text-center mb-16" style={{ color: '#e8e8e8' }}>
          Nous Contacter
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
          {/* Formulaire de contact */}
          <div>
            <h3 className="text-2xl font-light mb-8" style={{ color: '#e8e8e8' }}>Formulaire de contact</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nom" className="block text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Nom</label>
                <input 
                  type="text" 
                  id="nom"
                  name="nom"
                  required
                  className="w-full px-4 py-3 rounded-lg text-lg"
                  style={{ backgroundColor: '#2f2f2f', color: '#e8e8e8', border: `1px solid ${accentColor}40` }}
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg text-lg"
                  style={{ backgroundColor: '#2f2f2f', color: '#e8e8e8', border: `1px solid ${accentColor}40` }}
                  placeholder="votre.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="sujet" className="block text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Sujet</label>
                <input 
                  type="text" 
                  id="sujet"
                  name="sujet"
                  required
                  className="w-full px-4 py-3 rounded-lg text-lg"
                  style={{ backgroundColor: '#2f2f2f', color: '#e8e8e8', border: `1px solid ${accentColor}40` }}
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Message</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg text-lg resize-none"
                  style={{ backgroundColor: '#2f2f2f', color: '#e8e8e8', border: `1px solid ${accentColor}40` }}
                  placeholder="Votre message..."
                />
              </div>

              <button 
                type="submit"
                className="w-full px-8 py-3 text-lg font-medium rounded-lg transition-all hover:scale-105 duration-300"
                style={{ backgroundColor: accentColor, color: '#fff', boxShadow: `0 4px 6px ${accentColor}40` }}
              >
                Envoyer
              </button>
            </form>
          </div>

          {/* Informations de contact */}
          <div>
            <h3 className="text-2xl font-light mb-8" style={{ color: '#e8e8e8' }}>Informations</h3>
            <div className="space-y-8">
              <div>
                <p className="text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Email</p>
                <a 
                  href="mailto:contact@fleurphoenix.com"
                  className="text-xl transition-colors hover:text-amber-200"
                  style={{ color: '#D86BA7' }}
                >
                  contact@fleurphoenix.com
                </a>
              </div>

              <div>
                <p className="text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Téléphone</p>
                <a 
                  href="tel:+33123456789"
                  className="text-xl transition-colors hover:text-amber-200"
                  style={{ color: '#D86BA7' }}
                >
                  +33 1 23 45 67 89
                </a>
              </div>

              <div>
                <p className="text-lg font-light mb-2" style={{ color: '#d0d0d0' }}>Adresse</p>
                <p className="text-lg" style={{ color: '#c0c0c0' }}>
                  123 Rue des Fleurs<br/>
                  75000 Paris<br/>
                  France
                </p>
              </div>

              <div>
                <p className="text-lg font-light mb-4" style={{ color: '#d0d0d0' }}>Suivez-nous</p>
                <div className="flex gap-4">
                  <a href="#" className="text-2xl transition-colors hover:text-amber-200" style={{ color: '#D86BA7' }}>📘</a>
                  <a href="#" className="text-2xl transition-colors hover:text-amber-200" style={{ color: '#D86BA7' }}>📷</a>
                  <a href="#" className="text-2xl transition-colors hover:text-amber-200" style={{ color: '#D86BA7' }}>🐦</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 pt-8 text-center">
          <p className="text-sm" style={{ color: '#a0a0a0' }}>&copy; 2026 Fleur Phoenix. Tous droits réservés.</p>
          <p className="text-sm mt-2" style={{ color: '#808080' }}>Site créé par <span style={{ color: '#D86BA7' }}>SKdev</span></p>
        </div>
      </div>
    </footer>
  )
}
