import { getContrastText } from '../App';

interface FooterProps {
  accentColor: string;
  isDarkMode: boolean;
  seasonActive: 'tous' | 'printemps' | 'ete' | 'automne' | 'hiver';
}

export default function Footer({ accentColor, isDarkMode, seasonActive }: FooterProps) {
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
    <footer id="contact" className="py-12 transition-all duration-500" style={{ backgroundColor: isDarkMode ? 'rgba(26, 26, 26, 0.88)' : (seasonActive === 'printemps' ? 'rgba(255, 240, 245, 0.7)' : seasonActive === 'ete' ? 'rgba(255, 251, 240, 0.7)' : seasonActive === 'automne' ? 'rgba(255, 245, 235, 0.7)' : seasonActive === 'hiver' ? 'rgba(240, 248, 255, 0.7)' : 'rgba(255, 250, 240, 0.7)'), backdropFilter: 'blur(8px)', borderTop: `2px solid ${accentColor}40` }}>
      <div className="container mx-auto px-8">
        <h2 className="text-4xl md:text-5xl font-light tracking-wide text-center mb-16" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>
          Nous Contacter
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
          {/* Formulaire de contact */}
          <div>
            <h3 className="text-2xl font-light mb-8" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>Formulaire de contact</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="nom" className="block text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Nom</label>
                <input 
                  type="text" 
                  id="nom"
                  name="nom"
                  required
                  className="w-full px-4 py-3 rounded-lg text-lg"
                  style={{ backgroundColor: isDarkMode ? '#2f2f2f' : '#f5f5f5', color: isDarkMode ? '#e8e8e8' : '#1a1a1a', border: `1px solid ${accentColor}40` }}
                  placeholder="Votre nom"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Email</label>
                <input 
                  type="email" 
                  id="email"
                  name="email"
                  required
                  className="w-full px-4 py-3 rounded-lg text-lg"
                  style={{ backgroundColor: isDarkMode ? '#2f2f2f' : '#f5f5f5', color: isDarkMode ? '#e8e8e8' : '#1a1a1a', border: `1px solid ${accentColor}40` }}
                  placeholder="votre.email@example.com"
                />
              </div>

              <div>
                <label htmlFor="sujet" className="block text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Sujet</label>
                <input 
                  type="text" 
                  id="sujet"
                  name="sujet"
                  required
                  className="w-full px-4 py-3 rounded-lg text-lg"
                  style={{ backgroundColor: isDarkMode ? '#2f2f2f' : '#f5f5f5', color: isDarkMode ? '#e8e8e8' : '#1a1a1a', border: `1px solid ${accentColor}40` }}
                  placeholder="Sujet de votre message"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Message</label>
                <textarea 
                  id="message"
                  name="message"
                  required
                  rows={5}
                  className="w-full px-4 py-3 rounded-lg text-lg resize-none"
                  style={{ backgroundColor: isDarkMode ? '#2f2f2f' : '#f5f5f5', color: isDarkMode ? '#e8e8e8' : '#1a1a1a', border: `1px solid ${accentColor}40` }}
                  placeholder="Votre message..."
                />
              </div>

              <button 
                type="submit"
                className="w-full px-8 py-3 text-lg font-medium rounded-lg transition-all hover:scale-105 duration-300"
                style={{ backgroundColor: accentColor, color: getContrastText(accentColor), boxShadow: `0 4px 6px ${accentColor}40` }}
              >
                Envoyer
              </button>
            </form>
          </div>

          {/* Informations de contact */}
          <div>
            <h3 className="text-2xl font-light mb-8" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>Informations</h3>
            <div className="space-y-8">
              <div>
                <p className="text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Email</p>
                <a 
                  href="mailto:contact@fleurphoenix.com"
                  className="text-xl transition-colors hover:text-amber-200"
                  style={{ color: accentColor }}
                >
                  contact@fleurphoenix.com
                </a>
              </div>

              <div>
                <p className="text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Téléphone</p>
                <a 
                  href="tel:+33123456789"
                  className="text-xl transition-colors hover:text-amber-200"
                  style={{ color: accentColor }}
                >
                  +33 1 23 45 67 89
                </a>
              </div>

              <div>
                <p className="text-lg font-light mb-2" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Adresse</p>
                <p className="text-lg" style={{ color: isDarkMode ? '#c0c0c0' : '#555' }}>
                  123 Rue des Fleurs<br/>
                  75000 Paris<br/>
                  France
                </p>
              </div>

              <div>
                <p className="text-lg font-light mb-4" style={{ color: isDarkMode ? '#d0d0d0' : '#333' }}>Suivez-nous</p>
                <div className="flex gap-4">
                  <a href="#" className="text-2xl transition-colors hover:text-amber-200" style={{ color: accentColor }}>📘</a>
                  <a href="#" className="text-2xl transition-colors hover:text-amber-200" style={{ color: accentColor }}>📷</a>
                  <a href="#" className="text-2xl transition-colors hover:text-amber-200" style={{ color: accentColor }}>🐦</a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 text-center" style={{ borderColor: isDarkMode ? '#333333' : '#ddd' }}>
          <p className="text-sm" style={{ color: isDarkMode ? '#a0a0a0' : '#999' }}>&copy; 2026 Fleur Phoenix. Tous droits réservés.</p>
          <p className="text-sm mt-2" style={{ color: isDarkMode ? '#808080' : '#aaa' }}>Site créé par <span style={{ color: accentColor }}>SKdev</span></p>
        </div>
      </div>
    </footer>
  )
}
