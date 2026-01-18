import { useState, useEffect } from 'react';
import { getContrastText } from '../App';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  accentColor: string;
}

export default function AddProductModal({ isOpen, onClose, accentColor }: AddProductModalProps) {
  const [formData, setFormData] = useState({
    titre: '',
    description: '',
    prix: '',
    categorie: 'livres',
    saison: 'tous',
    image: ''
  });

  // Désactiver le scroll du body quand le modal est ouvert
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const saisons = [
    { id: 'tous', label: 'Toutes saisons' },
    { id: 'printemps', label: 'Printemps' },
    { id: 'ete', label: 'Été' },
    { id: 'automne', label: 'Automne' },
    { id: 'hiver', label: 'Hiver' }
  ];

  const categories = [
    { id: 'livres', label: 'Livres' },
    { id: 'accessoires', label: 'Accessoires' },
    { id: 'decor', label: 'Décor' }
  ];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Produit à ajouter:', formData);
    // TODO: Intégrer avec système d'authentification et API pour sauvegarder
    setFormData({
      titre: '',
      description: '',
      prix: '',
      categorie: 'livres',
      saison: 'tous',
      image: ''
    });
    onClose();
  };

  if (!isOpen) return null;

  const handleBackdropClick = (e: React.MouseEvent) => {
    // Fermer uniquement si on clique sur le backdrop, pas sur le modal
    if (e.currentTarget === e.target) {
      onClose();
    }
  };

  return (
    <div 
      className="fixed inset-0 flex items-center justify-center z-50 p-4 min-h-screen"
      style={{ 
        backgroundColor: 'rgba(0, 0, 0, 0.3)',
        backdropFilter: 'blur(4px)'
      }}
      onClick={handleBackdropClick}
    >
      <div 
        className="bg-zinc-900 rounded-lg w-full max-w-3xl max-h-[90vh] overflow-y-auto flex flex-col"
        style={{
          border: `2px solid ${accentColor}30`,
          boxShadow: `0 20px 40px rgba(0, 0, 0, 0.5), inset 0 1px 0 ${accentColor}10`,
          backdropFilter: 'blur(8px)'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* En-tête du modal */}
        <div 
          className="sticky top-0 px-6 py-4 border-b flex justify-between items-center"
          style={{ borderBottomColor: `${accentColor}40` }}
        >
          <h2 className="text-2xl font-bold text-white">Ajouter un produit</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-colors"
            aria-label="Fermer"
          >
            ✕
          </button>
        </div>

        {/* Contenu du formulaire */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Titre */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Titre du produit
            </label>
            <input
              type="text"
              name="titre"
              value={formData.titre}
              onChange={handleChange}
              placeholder="Ex: Les Fleurs de Printemps"
              required
              className="w-full px-4 py-2 bg-zinc-800 text-white rounded border transition-colors focus:outline-none"
              style={{ 
                borderColor: `${accentColor}40`,
                borderWidth: '1px',
                focusBorderColor: accentColor
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = accentColor}
              onBlur={(e) => e.currentTarget.style.borderColor = `${accentColor}40`}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Décrivez votre produit..."
              rows={3}
              className="w-full px-4 py-2 bg-zinc-800 text-white rounded border transition-colors focus:outline-none resize-none"
              style={{ 
                borderColor: `${accentColor}40`,
                borderWidth: '1px'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = accentColor}
              onBlur={(e) => e.currentTarget.style.borderColor = `${accentColor}40`}
            />
          </div>

          {/* Prix */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Prix (€)
            </label>
            <input
              type="number"
              name="prix"
              value={formData.prix}
              onChange={handleChange}
              placeholder="0.00"
              step="0.01"
              min="0"
              required
              className="w-full px-4 py-2 bg-zinc-800 text-white rounded border transition-colors focus:outline-none"
              style={{ 
                borderColor: `${accentColor}40`,
                borderWidth: '1px'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = accentColor}
              onBlur={(e) => e.currentTarget.style.borderColor = `${accentColor}40`}
            />
          </div>

          {/* Catégorie */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Catégorie
            </label>
            <select
              name="categorie"
              value={formData.categorie}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-800 text-white rounded border transition-colors focus:outline-none"
              style={{ 
                borderColor: `${accentColor}40`,
                borderWidth: '1px'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = accentColor}
              onBlur={(e) => e.currentTarget.style.borderColor = `${accentColor}40`}
            >
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.label}</option>
              ))}
            </select>
          </div>

          {/* Saison */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              Saison
            </label>
            <select
              name="saison"
              value={formData.saison}
              onChange={handleChange}
              className="w-full px-4 py-2 bg-zinc-800 text-white rounded border transition-colors focus:outline-none"
              style={{ 
                borderColor: `${accentColor}40`,
                borderWidth: '1px'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = accentColor}
              onBlur={(e) => e.currentTarget.style.borderColor = `${accentColor}40`}
            >
              {saisons.map(saison => (
                <option key={saison.id} value={saison.id}>{saison.label}</option>
              ))}
            </select>
          </div>

          {/* URL Image */}
          <div>
            <label className="block text-sm font-medium text-white mb-2">
              URL de l'image
            </label>
            <input
              type="url"
              name="image"
              value={formData.image}
              onChange={handleChange}
              placeholder="https://..."
              className="w-full px-4 py-2 bg-zinc-800 text-white rounded border transition-colors focus:outline-none"
              style={{ 
                borderColor: `${accentColor}40`,
                borderWidth: '1px'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = accentColor}
              onBlur={(e) => e.currentTarget.style.borderColor = `${accentColor}40`}
            />
          </div>

          {/* Boutons d'action */}
          <div className="flex gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 bg-zinc-800 text-white rounded border transition-all duration-300 hover:scale-105"
              style={{ borderColor: `${accentColor}40` }}
            >
              Annuler
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2 rounded transition-all duration-300 hover:scale-105"
              style={{
                backgroundColor: accentColor,
                color: getContrastText(accentColor),
                boxShadow: `0 4px 6px ${accentColor}40`
              }}
            >
              Ajouter le produit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
