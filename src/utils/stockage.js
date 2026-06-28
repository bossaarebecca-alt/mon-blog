// src/utils/stockage.js
// Gestion des likes et commentaires via localStorage (pas de backend pour l'instant)

const CLE_LIKES = 'blog_likes'
const CLE_COMMENTAIRES = 'blog_commentaires'

/**
 * Récupère le nombre de likes d'un article
 */
export function obtenirLikes(articleId) {
  const tousLesLikes = JSON.parse(localStorage.getItem(CLE_LIKES) || '{}')
  return tousLesLikes[articleId] || 0
}

/**
 * Vérifie si CE navigateur a déjà liké cet article (pour éviter les doubles likes)
 */
export function aDejaLike(articleId) {
  const dejaLikes = JSON.parse(localStorage.getItem('blog_likes_utilisateur') || '[]')
  return dejaLikes.includes(articleId)
}

/**
 * Ajoute ou retire un like pour un article (toggle)
 * Retourne le nouveau nombre de likes
 */
export function basculerLike(articleId) {
  const tousLesLikes = JSON.parse(localStorage.getItem(CLE_LIKES) || '{}')
  const dejaLikes = JSON.parse(localStorage.getItem('blog_likes_utilisateur') || '[]')

  const aDeja = dejaLikes.includes(articleId)

  if (aDeja) {
    tousLesLikes[articleId] = Math.max(0, (tousLesLikes[articleId] || 1) - 1)
    const nouveauxDejaLikes = dejaLikes.filter(id => id !== articleId)
    localStorage.setItem('blog_likes_utilisateur', JSON.stringify(nouveauxDejaLikes))
  } else {
    tousLesLikes[articleId] = (tousLesLikes[articleId] || 0) + 1
    dejaLikes.push(articleId)
    localStorage.setItem('blog_likes_utilisateur', JSON.stringify(dejaLikes))
  }

  localStorage.setItem(CLE_LIKES, JSON.stringify(tousLesLikes))
  return tousLesLikes[articleId]
}

/**
 * Récupère tous les commentaires d'un article
 */
export function obtenirCommentaires(articleId) {
  const tousLesCommentaires = JSON.parse(localStorage.getItem(CLE_COMMENTAIRES) || '{}')
  return tousLesCommentaires[articleId] || []
}

/**
 * Ajoute un commentaire à un article
 */
export function ajouterCommentaire(articleId, nom, message) {
  const tousLesCommentaires = JSON.parse(localStorage.getItem(CLE_COMMENTAIRES) || '{}')
  const commentairesArticle = tousLesCommentaires[articleId] || []

  const nouveauCommentaire = {
    id: Date.now(),
    nom: nom.trim(),
    message: message.trim(),
    date: new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
  }

  commentairesArticle.push(nouveauCommentaire)
  tousLesCommentaires[articleId] = commentairesArticle
  localStorage.setItem(CLE_COMMENTAIRES, JSON.stringify(tousLesCommentaires))

  return commentairesArticle
}

/**
 * Calcule le temps de lecture estimé d'un texte (environ 200 mots/minute)
 */
export function calculerTempsLecture(texte) {
  const nombreMots = texte.trim().split(/\s+/).length
  const minutes = Math.max(1, Math.ceil(nombreMots / 200))
  return minutes
}
