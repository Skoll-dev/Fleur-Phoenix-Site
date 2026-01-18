import './App.css'
import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Livres from './components/Livres'
import Boutique from './components/Boutique'
import Footer from './components/Footer'

function App() {
  const [seasonActive, setSeasonActive] = useState<'tous' | 'printemps' | 'ete' | 'automne' | 'hiver'>('tous');

  // Couleurs des accents selon la saison
  const seasonColors = {
    tous: '#D86BA7', // rose par défaut
    printemps: '#FFB6D9',
    ete: '#FFE5B4',
    automne: '#FFB366',
    hiver: '#B4D9FF'
  };

  const accentColor = seasonColors[seasonActive];

  return (
    <div 
      className="flex flex-col min-h-screen transition-all duration-500" 
      style={{ 
        backgroundColor: '#0f0f0f',
        color: '#e8e8e8'
      }}
    >
      <Header accentColor={accentColor} />
      
      <main className="flex-1">
        <Hero accentColor={accentColor} seasonActive={seasonActive} />
        <Livres accentColor={accentColor} seasonActive={seasonActive} />
        <Boutique accentColor={accentColor} seasonActive={seasonActive} onSeasonChange={setSeasonActive} />
      </main>

      <Footer accentColor={accentColor} />
    </div>
  )
}

export default App
