import './App.css'
import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Livres from './components/Livres'
import Boutique from './components/Boutique'
import Footer from './components/Footer'

// Fonction utilitaire pour déterminer la couleur du texte basée sur la luminosité du fond
export function getContrastText(hexColor: string): string {
  // Convertir hex en RGB
  const hex = hexColor.replace('#', '');
  const r = parseInt(hex.substr(0, 2), 16);
  const g = parseInt(hex.substr(2, 2), 16);
  const b = parseInt(hex.substr(4, 2), 16);
  
  // Calculer la luminosité WCAG
  const luminosity = (r * 0.299 + g * 0.587 + b * 0.114) / 255;
  
  // Si la luminosité est élevée (couleur claire), utiliser du texte sombre, sinon blanc
  return luminosity > 0.5 ? '#000000' : '#ffffff';
}

function App() {
  const [seasonActive, setSeasonActive] = useState<'tous' | 'printemps' | 'ete' | 'automne' | 'hiver'>('tous');
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Couleurs des accents selon la saison
  const seasonColors = {
    tous: '#D86BA7', // rose par défaut
    printemps: '#FFB6D9',
    ete: '#FFE5B4',
    automne: '#FFB366',
    hiver: '#B4D9FF'
  };

  // Dégradés de fond selon la saison - MODE SOMBRE
  const seasonBackgroundsDark = {
    tous: 'linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 100%)',
    printemps: 'linear-gradient(135deg, #0f0f0f 0%, #2d1a2a 50%, #1a1a1a 100%)',
    ete: 'linear-gradient(135deg, #0f0f0f 0%, #2a2415 50%, #1a1a1a 100%)',
    automne: 'linear-gradient(135deg, #0f0f0f 0%, #2a1a0a 50%, #1a1a1a 100%)',
    hiver: 'linear-gradient(135deg, #0f0f0f 0%, #1a2a2f 50%, #1a1a1a 100%)'
  };

  // Dégradés de fond selon la saison - MODE CLAIR
  const seasonBackgroundsLight = {
    tous: 'linear-gradient(135deg, #ffffff 0%, #fafaf8 100%)',
    printemps: 'linear-gradient(135deg, #ffffff 0%, #fffbf9 50%, #fafaf8 100%)',
    ete: 'linear-gradient(135deg, #ffffff 0%, #fffcf5 50%, #fafaf8 100%)',
    automne: 'linear-gradient(135deg, #ffffff 0%, #fffaf5 50%, #fafaf8 100%)',
    hiver: 'linear-gradient(135deg, #ffffff 0%, #f8fbff 50%, #fafaf8 100%)'
  };

  const accentColor = seasonColors[seasonActive];
  const backgroundGradient = isDarkMode 
    ? seasonBackgroundsDark[seasonActive]
    : seasonBackgroundsLight[seasonActive];

  return (
    <div 
      className="flex flex-col min-h-screen transition-all duration-700" 
      style={{ 
        background: backgroundGradient,
        color: isDarkMode ? '#e8e8e8' : '#1a1a1a'
      }}
    >
      {/* Élément de décoration animée en arrière-plan */}
      <div 
        className="fixed inset-0 pointer-events-none opacity-20"
        style={{
          background: `radial-gradient(circle at 20% 50%, ${accentColor}20, transparent 50%), radial-gradient(circle at 80% 80%, ${accentColor}20, transparent 50%)`,
          transition: 'all 0.7s ease'
        }}
      ></div>

      <Header accentColor={accentColor} isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} />
      
      <main className="flex-1 relative z-10">
        <Hero accentColor={accentColor} seasonActive={seasonActive} isDarkMode={isDarkMode} />
        <Livres accentColor={accentColor} seasonActive={seasonActive} isDarkMode={isDarkMode} />
        <Boutique accentColor={accentColor} seasonActive={seasonActive} onSeasonChange={setSeasonActive} isDarkMode={isDarkMode} />
      </main>

      <Footer accentColor={accentColor} isDarkMode={isDarkMode} seasonActive={seasonActive} />
    </div>
  )
}

export default App
