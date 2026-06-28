// src/utils/theme.js
// Constantes de design partagées pour garder une cohérence visuelle

export const POLICE_TITRE = "'Poppins', sans-serif"
export const POLICE_TEXTE = "'Inter', Arial, sans-serif"

export const DEGRADE_PRINCIPAL = 'linear-gradient(135deg, #E91E8C, #6C3FC5)'

// Image de fond (code à l'écran), libre de droits — Pexels
export const IMAGE_FOND_PAGE = 'https://images.pexels.com/photos/3888151/pexels-photo-3888151.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1280&dpr=1'

// Style de fond réutilisable : image fixe + voile sombre/coloré pour garder la lisibilité
export const STYLE_FOND_PAGE = {
  backgroundImage: `linear-gradient(180deg, rgba(20,16,38,0.93) 0%, rgba(35,20,48,0.90) 100%), url('${IMAGE_FOND_PAGE}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundAttachment: 'fixed',
  backgroundRepeat: 'no-repeat',
  minHeight: '100vh'
}

// Style du hero : même image, mais voile rose/violet (couleur de marque) plutôt que sombre neutre
export const STYLE_HERO_IMAGE = {
  backgroundImage: `linear-gradient(135deg, rgba(233,30,140,0.88), rgba(108,63,197,0.88)), url('${IMAGE_FOND_PAGE}')`,
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  backgroundRepeat: 'no-repeat'
}

// Couleur distinctive par catégorie — utilisée pour la bordure des cartes,
// les badges et les accents, afin que chaque thématique soit identifiable
// d'un coup d'œil avant même de lire le texte.
export const COULEURS_CATEGORIE = {
  'Git': { fond: '#FCE8E8', texte: '#D64545', bordure: '#D64545' },
  'HTML/CSS': { fond: '#FFF3D6', texte: '#C8862A', bordure: '#C8862A' },
  'JavaScript': { fond: '#FFF9D6', texte: '#9C8500', bordure: '#E6C200' },
  'React': { fond: '#E3F3FF', texte: '#1888C8', bordure: '#1888C8' },
  'Déploiement': { fond: '#E8F8EE', texte: '#27875A', bordure: '#27875A' },
}

export function couleurCategorie(categorie) {
  return COULEURS_CATEGORIE[categorie] || { fond: '#FCE8F3', texte: '#E91E8C', bordure: '#E91E8C' }
}
