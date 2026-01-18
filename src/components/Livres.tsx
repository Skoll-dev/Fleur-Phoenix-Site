import { getContrastText } from '../App';

interface LivresProps {
  accentColor: string;
  seasonActive: 'tous' | 'printemps' | 'ete' | 'automne' | 'hiver';
  isDarkMode: boolean;
}

export default function Livres({ accentColor, seasonActive, isDarkMode }: LivresProps) {
  const borderWidth = seasonActive !== 'tous' ? '4px' : '3px';
  const livres = [
    {
      id: 1,
      titre: "Tome 1 - Les Origines",
      description: "Découvrez le début d'une histoire captivante où tout commence. Une aventure riche en émotions et en rebondissements.",
      image: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=300&h=450&fit=crop",
      lien: "#"
    },
    {
      id: 2,
      titre: "Tome 2 - L'Ascension",
      description: "Poursuivez votre voyage dans cette deuxième partie palpitante. Les enjeux montent et les secrets se révèlent.",
      image: "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?w=300&h=450&fit=crop",
      lien: "#"
    },
    {
      id: 3,
      titre: "Tome 3 - L'Apothéose",
      description: "Le point culminant de la trilogie. Tous les mystères seront élucidés dans cette conclusion épique et mémorable.",
      image: "https://images.unsplash.com/photo-1586348943529-beaae6c28db9?w=300&h=450&fit=crop",
      lien: "#"
    }
  ];

  return (
    <section id="livres" className="py-20 transition-all duration-500" style={{ backgroundColor: isDarkMode ? 'rgba(31, 31, 31, 0.5)' : (seasonActive === 'printemps' ? 'rgba(255, 240, 245, 0.7)' : seasonActive === 'ete' ? 'rgba(255, 251, 240, 0.7)' : seasonActive === 'automne' ? 'rgba(255, 245, 235, 0.7)' : seasonActive === 'hiver' ? 'rgba(240, 248, 255, 0.7)' : 'rgba(255, 250, 240, 0.7)'), backdropFilter: 'blur(4px)', margin: '20px', borderRadius: '10px', border: `${borderWidth} solid ${accentColor}30`, boxShadow: `inset 0 1px 0 ${accentColor}10` }}>
      <div className="container mx-auto px-8">
        <h2 className="text-4xl md:text-5xl font-light tracking-wide text-center mb-4" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>Nos Livres</h2>
        <p className="text-center text-lg mb-16" style={{ color: isDarkMode ? '#a0a0a0' : '#666' }}>
          Découvrez la trilogie complète de Fleur Phoenix
        </p>

        {/* VERSION 1: 3 Colonnes avec cartes */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {livres.map((livre) => (
            <div key={livre.id} className="flex flex-col items-center">
              {/* Image du livre */}
              <img 
                src={livre.image} 
                alt={livre.titre}
                className="w-full max-w-xs h-96 object-cover rounded-lg shadow-lg mb-6"
              />
              
              {/* Texte et bouton */}
              <div className="text-center">
                <h3 className="text-2xl font-light mb-3" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>
                  {livre.titre}
                </h3>
                <p className="text-base leading-relaxed mb-6" style={{ color: isDarkMode ? '#c0c0c0' : '#555' }}>
                  {livre.description}
                </p>
                <a 
                  href={livre.lien}
                  className="inline-block px-8 py-2 text-lg font-medium rounded-lg transition-all hover:scale-105 duration-300"
                  style={{ backgroundColor: accentColor, color: getContrastText(accentColor), boxShadow: `0 4px 6px ${accentColor}40` }}
                >
                  Acheter
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
