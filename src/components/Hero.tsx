export default function Hero() {
  return (
    <section id="accueil" className="py-12" style={{ backgroundColor: '#1f1f1f', margin: '20px', borderRadius: '10px', border: '2px solid #353535', color: '#e8e8e8' }}>
      <div className="container mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center gap-12" style={{ minHeight: 'calc(400px + 40px)' }}>
          {/* Image à gauche */}
          <div className="flex-1 flex justify-center md:justify-start">
            <img 
              src="https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=500&h=500&fit=crop" 
              alt="Fleur Phoenix" 
              className="rounded-lg shadow-lg object-cover"
              style={{ width: '400px', height: '400px' }}
            />
          </div>

          {/* Texte à droite */}
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-light tracking-wide mb-6" style={{ color: '#e8e8e8' }}>
              Bienvenue chez Fleur Phoenix
            </h2>
            <p className="text-lg md:text-xl leading-relaxed mb-4" style={{ color: '#c0c0c0' }}>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
            </p>
            <p className="text-lg md:text-xl leading-relaxed mb-8" style={{ color: '#c0c0c0' }}>
              Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
            </p>
            <button className="px-8 py-3 text-lg font-medium rounded-lg transition-all hover:scale-105" style={{ backgroundColor: '#D86BA7', color: '#fff', boxShadow: '0 4px 6px rgba(0, 0, 0, 0.2)' }}>
              Découvrir nos créations
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
