import { useState } from 'react';
import AddProductModal from './AddProductModal';
import { getContrastText } from '../App';

interface BoutiqueProps {
  accentColor: string;
  seasonActive: 'tous' | 'printemps' | 'ete' | 'automne' | 'hiver';
  onSeasonChange: (season: 'tous' | 'printemps' | 'ete' | 'automne' | 'hiver') => void;
  isDarkMode: boolean;
}

export default function Boutique({ accentColor, seasonActive, onSeasonChange, isDarkMode }: BoutiqueProps) {
  const borderWidth = seasonActive !== 'tous' ? '4px' : '3px';
  const [filtreCategorie, setFiltreCategorie] = useState('tous');
  const [filtreSaison, setFiltreSaison] = useState('tous');
  const [pageActuelle, setPageActuelle] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const PRODUITS_PAR_PAGE = 9;

  // Couleurs des saisons
  const couleursSeasons = {
    printemps: '#FFB6D9',
    ete: '#FFE5B4',
    automne: '#FFB366',
    hiver: '#B4D9FF'
  };

  const produits = [
    // Printemps
    { id: 1, titre: "Bouquet Printanier", categorie: "fleurs", saison: "printemps", prix: 29.99, image: "https://picsum.photos/300/300?random=1" },
    { id: 2, titre: "Livre Fleuri", categorie: "livres", saison: "printemps", prix: 24.99, image: "https://picsum.photos/300/300?random=2" },
    { id: 3, titre: "Bracelet Rose Pâle", categorie: "bijoux", saison: "printemps", prix: 39.99, image: "https://picsum.photos/300/300?random=3" },
    
    // Été
    { id: 4, titre: "Fleurs Tropicales", categorie: "fleurs", saison: "ete", prix: 34.99, image: "https://picsum.photos/300/300?random=4" },
    { id: 5, titre: "Guide Été", categorie: "livres", saison: "ete", prix: 19.99, image: "https://picsum.photos/300/300?random=5" },
    { id: 6, titre: "Parfum Citron", categorie: "cosmetiques", saison: "ete", prix: 49.99, image: "https://picsum.photos/300/300?random=6" },
    
    // Automne
    { id: 7, titre: "Feuillages d'Automne", categorie: "decoration", saison: "automne", prix: 44.99, image: "https://picsum.photos/300/300?random=7" },
    { id: 8, titre: "Contes d'Automne", categorie: "livres", saison: "automne", prix: 22.99, image: "https://picsum.photos/300/300?random=8" },
    { id: 9, titre: "Collier Doré Automne", categorie: "bijoux", saison: "automne", prix: 42.99, image: "https://picsum.photos/300/300?random=9" },
    
    // Hiver
    { id: 10, titre: "Fleurs Hivernales", categorie: "fleurs", saison: "hiver", prix: 32.99, image: "https://picsum.photos/300/300?random=10" },
    { id: 11, titre: "Contes de Neige", categorie: "livres", saison: "hiver", prix: 24.99, image: "https://picsum.photos/300/300?random=11" },
    { id: 12, titre: "Collier Cristal Hiver", categorie: "bijoux", saison: "hiver", prix: 55.00, image: "https://picsum.photos/300/300?random=12" }
  ];

  const categories = [
    { id: 'tous', label: 'Tous les produits' },
    { id: 'fleurs', label: 'Fleurs' },
    { id: 'livres', label: 'Livres' },
    { id: 'bijoux', label: 'Bijoux' },
    { id: 'cosmetiques', label: 'Cosmétiques' },
    { id: 'decoration', label: 'Décoration' }
  ];

  const saisons = [
    { id: 'tous', label: 'Toutes saisons', couleur: '#D86BA7' },
    { id: 'printemps', label: '🌸 Printemps', couleur: couleursSeasons.printemps },
    { id: 'ete', label: '☀️ Été', couleur: couleursSeasons.ete },
    { id: 'automne', label: '🍂 Automne', couleur: couleursSeasons.automne },
    { id: 'hiver', label: '❄️ Hiver', couleur: couleursSeasons.hiver }
  ];

  const produitsFiltres = produits.filter(p => {
    const matchCategorie = filtreCategorie === 'tous' || p.categorie === filtreCategorie;
    const matchSaison = filtreSaison === 'tous' || p.saison === filtreSaison;
    return matchCategorie && matchSaison;
  });

  // Pagination
  const totalPages = Math.ceil(produitsFiltres.length / PRODUITS_PAR_PAGE);
  const indexDebut = (pageActuelle - 1) * PRODUITS_PAR_PAGE;
  const indexFin = indexDebut + PRODUITS_PAR_PAGE;
  const produitsAffichés = produitsFiltres.slice(indexDebut, indexFin);

  const handleChangerPage = (nouvellePage: number) => {
    setPageActuelle(nouvellePage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section style={{ backgroundColor: isDarkMode ? 'rgba(31, 31, 31, 0.5)' : (seasonActive === 'printemps' ? 'rgba(255, 240, 245, 0.7)' : seasonActive === 'ete' ? 'rgba(255, 251, 240, 0.7)' : seasonActive === 'automne' ? 'rgba(255, 245, 235, 0.7)' : seasonActive === 'hiver' ? 'rgba(240, 248, 255, 0.7)' : 'rgba(255, 250, 240, 0.7)'), backdropFilter: 'blur(4px)', border: `${borderWidth} solid ${accentColor}30`, boxShadow: `inset 0 1px 0 ${accentColor}10`, borderRadius: '10px', margin: '20px' }} className="py-16 px-6 md:px-12 lg:px-20 transition-all duration-500">
      <div className="max-w-7xl mx-auto">
        {/* Titre et Bouton Ajouter */}
        <div className="flex justify-between items-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>Boutique</h2>
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-6 py-2 rounded transition-all duration-300 hover:scale-105 font-medium"
            style={{
              backgroundColor: accentColor,
              color: getContrastText(accentColor),
              boxShadow: `0 4px 6px ${accentColor}40`
            }}
          >
            + Ajouter un produit
          </button>
        </div>
        <div className="mb-8 space-y-4">
          {/* Filtre Catégories */}
          <div>
            <p className="mb-3" style={{ color: isDarkMode ? '#a0a0a0' : '#666' }}>Catégories:</p>
            <div className="flex flex-wrap gap-2">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setFiltreCategorie(cat.id);
                    setPageActuelle(1);
                  }}
                  style={{
                    backgroundColor: filtreCategorie === cat.id ? accentColor : (isDarkMode ? '#1a1a1a' : '#f0f0f0'),
                    color: filtreCategorie === cat.id ? getContrastText(accentColor) : (isDarkMode ? '#d0d0d0' : '#333'),
                    borderColor: accentColor,
                    borderWidth: '1px',
                    boxShadow: filtreCategorie === cat.id ? `0 0 8px ${accentColor}40` : 'none',
                    transition: 'all 0.3s ease'
                  }}
                  className="px-4 py-2 rounded transition-all duration-200 hover:scale-105"
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Filtre Saisons */}
          <div>
            <p className="mb-3" style={{ color: isDarkMode ? '#a0a0a0' : '#666' }}>Saisons:</p>
            <div className="flex flex-wrap gap-2">
              {saisons.map(saison => (
                <button
                  key={saison.id}
                  onClick={() => {
                    setFiltreSaison(saison.id);
                    setPageActuelle(1);
                    onSeasonChange(saison.id as 'tous' | 'printemps' | 'ete' | 'automne' | 'hiver');
                  }}
                  style={{
                    backgroundColor: filtreSaison === saison.id ? saison.couleur : (isDarkMode ? '#1a1a1a' : '#f0f0f0'),
                    color: filtreSaison === saison.id ? getContrastText(saison.couleur) : (isDarkMode ? '#d0d0d0' : '#333'),
                    borderColor: saison.couleur,
                    borderWidth: '1px',
                    boxShadow: filtreSaison === saison.id ? `0 0 12px ${saison.couleur}40` : 'none',
                    transition: 'all 0.3s ease'
                  }}
                  className="px-4 py-2 rounded transition-all duration-200 hover:scale-105"
                >
                  {saison.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Grille de produits */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {produitsAffichés.map((produit) => {
            const couleurSaison = saisons.find(s => s.id === produit.saison)?.couleur || '#D86BA7';
            const buttonColor = seasonActive === 'tous' ? accentColor : accentColor;
            const buttonTextColor = getContrastText(buttonColor);
            const priceColor = accentColor;
            
            // Couleur de fond de la carte selon la saison
            let cardBgColor = isDarkMode ? '#2f2f2f' : '#fafaf8';
            if (!isDarkMode) {
              if (produit.saison === 'printemps') cardBgColor = '#fff5fa';
              else if (produit.saison === 'ete') cardBgColor = '#fffbf5';
              else if (produit.saison === 'automne') cardBgColor = '#fffaf5';
              else if (produit.saison === 'hiver') cardBgColor = '#f5f9ff';
            }
            
            return (
              <div 
                key={produit.id} 
                className="flex flex-col rounded-lg overflow-hidden transition-all hover:scale-105"
                style={{ 
                  backgroundColor: cardBgColor, 
                  boxShadow: seasonActive === 'tous' ? '0 4px 8px rgba(0, 0, 0, 0.3)' : `0 4px 12px ${accentColor}50, 0 1px 3px rgba(0, 0, 0, 0.2)`,
                  transition: 'all 0.5s ease'
                }}
              >
                {/* Image du produit */}
                <img 
                  src={produit.image} 
                  alt={produit.titre}
                  className="w-full h-64 object-cover"
                />
                
                {/* Contenu du produit */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex gap-2 mb-3">
                    <p className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: isDarkMode ? '#353535' : '#e8e8e8', color: isDarkMode ? '#d0d0d0' : '#555' }}>
                      {categories.find(c => c.id === produit.categorie)?.label}
                    </p>
                    <p className="text-xs px-3 py-1 rounded-full" style={{ backgroundColor: couleurSaison, color: getContrastText(couleurSaison) }}>
                      {saisons.find(s => s.id === produit.saison)?.label}
                    </p>
                  </div>
                  
                  <h3 className="text-xl font-light mb-4" style={{ color: isDarkMode ? '#e8e8e8' : '#1a1a1a' }}>
                    {produit.titre}
                  </h3>
                  
                  <div className="flex items-center justify-between mt-auto">
                    <span className="text-2xl font-light transition-colors duration-500" style={{ color: priceColor }}>
                      {produit.prix.toFixed(2)}€
                    </span>
                    <button 
                      className="px-6 py-2 rounded-lg font-medium transition-all duration-500 hover:scale-105"
                      style={{ 
                        backgroundColor: buttonColor, 
                        color: buttonTextColor, 
                        boxShadow: `0 4px 6px ${accentColor}40`,
                        border: 'none'
                      }}
                    >
                      Acheter
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message si aucun produit */}
        {produitsFiltres.length === 0 && (
          <div className="text-center py-12">
            <p className="text-lg" style={{ color: '#a0a0a0' }}>Aucun produit ne correspond à votre sélection</p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-16">
            <button
              onClick={() => handleChangerPage(pageActuelle - 1)}
              disabled={pageActuelle === 1}
              className="px-6 py-2 rounded-lg font-light transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ 
                backgroundColor: pageActuelle === 1 ? '#353535' : accentColor, 
                color: pageActuelle === 1 ? '#d0d0d0' : getContrastText(accentColor)
              }}
            >
              ← Précédent
            </button>

            <div className="flex gap-2">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => handleChangerPage(page)}
                  className="w-10 h-10 rounded-lg font-light transition-all hover:scale-110"
                  style={{
                    backgroundColor: pageActuelle === page ? accentColor : (isDarkMode ? '#353535' : '#ddd'),
                    color: pageActuelle === page ? getContrastText(accentColor) : (isDarkMode ? '#d0d0d0' : '#333'),
                    border: pageActuelle === page ? `1px solid ${accentColor}` : `1px solid ${isDarkMode ? '#353535' : '#ddd'}`,
                    boxShadow: pageActuelle === page ? `0 0 8px ${accentColor}40` : 'none',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {page}
                </button>
              ))}
            </div>

            <button
              onClick={() => handleChangerPage(pageActuelle + 1)}
              disabled={pageActuelle === totalPages}
              className="px-6 py-2 rounded-lg font-light transition-all hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ 
                backgroundColor: pageActuelle === totalPages ? '#353535' : accentColor, 
                color: pageActuelle === totalPages ? '#d0d0d0' : getContrastText(accentColor)
              }}
            >
              Suivant →
            </button>
          </div>
        )}
      </div>

      {/* Modal Ajouter Produit */}
      <AddProductModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)}
        accentColor={accentColor}
      />
    </section>
  );
}
