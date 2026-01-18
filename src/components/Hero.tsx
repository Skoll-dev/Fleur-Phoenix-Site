import { useState, useEffect } from 'react';
import { getContrastText } from '../App';

interface HeroProps {
  accentColor: string;
  seasonActive: 'tous' | 'printemps' | 'ete' | 'automne' | 'hiver';
  isDarkMode: boolean;
}

export default function Hero({ accentColor, seasonActive, isDarkMode }: HeroProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const borderWidth = seasonActive !== 'tous' ? '4px' : '3px';

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 30,
        y: (e.clientY / window.innerHeight - 0.5) * 30
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="accueil" className="relative w-full transition-all duration-500 overflow-hidden" style={{ 
      height: '600px',
      backgroundImage: 'url("https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=1200&h=600&fit=crop")',
      backgroundSize: 'cover',
      backgroundPosition: 'center',
      backgroundAttachment: 'fixed'
    }}>
      {/* Overlay pour assombrir l'image */}
      <div className="absolute inset-0" style={{
        background: `linear-gradient(135deg, rgba(31, 31, 31, 0.6) 0%, rgba(31, 31, 31, 0.4) 100%), radial-gradient(circle at top right, ${accentColor}15, transparent 60%)`
      }}></div>

      {/* Contenu */}
      <div className="relative z-10 w-full h-full flex justify-center px-8">
        <div className="max-w-2xl ml-auto mr-12 w-full h-full">
          {/* Encart subtil pour le texte */}
          <div 
            className="p-12 backdrop-blur-sm transition-all duration-500 w-full h-full flex flex-col justify-center"
            style={{
              backgroundColor: 'rgba(31, 31, 31, 0.2)',
              boxShadow: `0 4px 12px rgba(0, 0, 0, 0.1)`
            }}
          >
            <div className="mb-4">
              <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: accentColor }}>
                Artisanat créatif
              </span>
            </div>
            
            <h2 className="text-5xl md:text-6xl font-semibold tracking-tight mb-8 leading-tight" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>
              Bienvenue chez <span style={{ color: accentColor }}>Fleur Phoenix</span>
            </h2>
            
            <div className="space-y-4 mb-10">
              <p className="text-lg md:text-xl leading-relaxed font-medium" style={{ color: isDarkMode ? '#b0b0b0' : '#333333' }}>
                Découvrez nos créations artisanales inspirées par les saisons. Chaque produit est pensé avec soin pour vous offrir beauté et authenticité.
              </p>
              <p className="text-lg md:text-xl leading-relaxed font-medium" style={{ color: isDarkMode ? '#b0b0b0' : '#333333' }}>
                De la fleur fraîche aux accessoires élégants, nous mettons la nature au cœur de chaque création.
              </p>
            </div>

            {/* Boutons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                className="px-8 py-3 text-lg font-medium rounded-xl transition-all duration-300 hover:scale-105 relative overflow-hidden"
                style={{ 
                  backgroundColor: accentColor, 
                  color: getContrastText(accentColor),
                  boxShadow: `0 8px 16px ${accentColor}40`
                }}
              >
                Découvrir nos créations
              </button>
              <button 
                className="px-8 py-3 text-lg font-medium rounded-xl transition-all duration-300 hover:scale-105 border-2"
                style={{ 
                  borderColor: accentColor,
                  color: accentColor,
                  backgroundColor: 'rgba(31, 31, 31, 0.5)',
                  boxShadow: `inset 0 0 12px ${accentColor}20`
                }}
              >
                En savoir plus
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
      `}</style>
    </section>
  )
}
