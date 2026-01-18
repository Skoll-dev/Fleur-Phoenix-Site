interface HeaderProps {
  accentColor: string;
}

export default function Header({ accentColor }: HeaderProps) {
  return (
    <header className="shadow-lg sticky top-0 z-40 transition-all duration-500" style={{ backgroundColor: 'rgba(26, 26, 26, 0.88)', backdropFilter: 'blur(8px)', borderBottom: `2px solid ${accentColor}40` }}>
      <div className="container mx-auto px-8 py-8 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <div className="text-5xl" style={{ color: '#D4AF85' }}>🌸</div>
          <div>
            <h1 className="text-3xl md:text-4xl font-light tracking-wide" style={{ color: '#e8e8e8' }}>
              Fleur Phoenix
            </h1>
            <p className="text-sm md:text-base" style={{ color: '#a0a0a0' }}>Créations artisanales</p>
          </div>
        </div>

        {/* Navigation Desktop */}
        <nav className="hidden md:flex gap-12">
          <a href="#accueil" className="text-lg md:text-xl lg:text-2xl tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ color: '#d0d0d0', borderBottomColor: accentColor, textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>
            Accueil
          </a>
          <a href="#livres" className="text-lg md:text-xl lg:text-2xl tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ color: '#d0d0d0', borderBottomColor: accentColor, textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>
            Livres
          </a>
          <a href="#boutique" className="text-lg md:text-xl lg:text-2xl tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ color: '#d0d0d0', borderBottomColor: accentColor, textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>
            Boutique
          </a>
          <a href="#contact" className="text-lg md:text-xl lg:text-2xl tracking-wide transition-colors hover:text-amber-200 font-medium pb-1 border-b-2" style={{ color: '#d0d0d0', borderBottomColor: accentColor, textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}>
            Contact
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden" style={{ color: '#d0d0d0' }}>
          <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
    </header>
  )
}
