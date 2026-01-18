import { useState, useEffect } from 'react';

interface HeaderProps {
  accentColor: string;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
}

export default function Header({ accentColor, isDarkMode, onToggleDarkMode }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="shadow-lg sticky top-0 z-40 transition-all duration-500" style={{ 
      backgroundColor: isDarkMode ? 'rgba(26, 26, 26, 0.88)' : 'rgba(245, 245, 245, 0.88)',
      backdropFilter: 'blur(8px)', 
      borderBottom: `2px solid ${accentColor}40`, 
      padding: isScrolled ? '1rem 2rem' : '2rem 2rem',
      position: 'relative'
    }}>
      {/* Bouton Toggle Mode Sombre/Clair - Bouton classique */}
      <button 
        onClick={onToggleDarkMode}
        className="rounded-full transition-all duration-300 hover:scale-110 flex items-center justify-center"
        style={{
          width: '40px',
          height: '40px',
          backgroundColor: 'transparent',
          border: `2px solid ${isDarkMode ? '#d0d0d0' : '#1a1a1a'}`,
          cursor: 'pointer',
          position: 'absolute',
          right: '2rem',
          top: isScrolled ? '0.75rem' : '1.5rem'
        }}
        title={isDarkMode ? 'Mode clair' : 'Mode sombre'}
      >
        <span style={{ fontSize: '20px' }}>
          {isDarkMode ? '☀️' : '🌙'}
        </span>
      </button>

      <div className="w-full flex items-center justify-center gap-12">
        {/* Navigation - À gauche du logo */}
        <nav className="hidden md:flex gap-6 flex-shrink-0">
          <a href="#accueil" className="text-lg md:text-base lg:text-lg tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ 
            color: isDarkMode ? '#d0d0d0' : '#1a1a1a', 
            borderBottomColor: accentColor, 
            textShadow: isDarkMode ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none' 
          }}>
            Accueil
          </a>
          <a href="#livres" className="text-lg md:text-base lg:text-lg tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ 
            color: isDarkMode ? '#d0d0d0' : '#1a1a1a', 
            borderBottomColor: accentColor, 
            textShadow: isDarkMode ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none' 
          }}>
            Livres
          </a>
        </nav>

        {/* Logo - Au centre */}
        <div className="flex items-center gap-3 flex-shrink-0">
          <div className="text-5xl transition-all duration-500" style={{ fontSize: isScrolled ? '2.5rem' : '3rem' }}>🌸</div>
          <div>
            <h1 className="transition-all duration-500 font-light tracking-wide" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a', fontSize: isScrolled ? '1.5rem' : '2.25rem', whiteSpace: 'nowrap' }}>
              Fleur Phoenix
            </h1>
            <p className="text-sm md:text-base transition-all duration-500" style={{ color: isDarkMode ? '#a0a0a0' : '#666', display: isScrolled ? 'none' : 'block', whiteSpace: 'nowrap' }}>Créations artisanales</p>
          </div>
        </div>

        {/* Navigation - À droite du logo */}
        <nav className="hidden md:flex gap-6 flex-shrink-0">
          <a href="#boutique" className="text-lg md:text-base lg:text-lg tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ 
            color: isDarkMode ? '#d0d0d0' : '#1a1a1a', 
            borderBottomColor: accentColor, 
            textShadow: isDarkMode ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none' 
          }}>
            Boutique
          </a>
          <a href="#contact" className="text-lg md:text-base lg:text-lg tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ 
            color: isDarkMode ? '#d0d0d0' : '#1a1a1a', 
            borderBottomColor: accentColor, 
            textShadow: isDarkMode ? '0 2px 4px rgba(0, 0, 0, 0.3)' : 'none' 
          }}>
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden flex-shrink-0" style={{ color: isDarkMode ? '#d0d0d0' : '#1a1a1a' }}>
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
