// src/components/CarteArticle.jsx
import { Link } from 'react-router-dom'
import { calculerTempsLecture, obtenirLikes } from '../utils/stockage'
import { couleurCategorie, POLICE_TITRE } from '../utils/theme'

function CarteArticle({ article }) {
  const tempsLecture = calculerTempsLecture(article.contenu)
  const nombreLikes = obtenirLikes(article.id)
  const couleurs = couleurCategorie(article.categorie)

  return (
    <div style={{
      background: 'white',
      borderRadius: '14px',
      borderLeft: `4px solid ${couleurs.bordure}`,
      padding: '1.6rem',
      boxShadow: '0 1px 3px rgba(0,0,0,0.06), 0 4px 14px rgba(0,0,0,0.04)',
      transition: 'transform 0.2s ease, box-shadow 0.2s ease',
      cursor: 'pointer',
      display: 'flex',
      flexDirection: 'column'
    }}
    onMouseEnter={e => {
      e.currentTarget.style.transform = 'translateY(-4px)'
      e.currentTarget.style.boxShadow = '0 4px 8px rgba(0,0,0,0.06), 0 12px 28px rgba(0,0,0,0.10)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.transform = 'translateY(0)'
      e.currentTarget.style.boxShadow = '0 1px 3px rgba(0,0,0,0.06), 0 4px 14px rgba(0,0,0,0.04)'
    }}>
      <div style={{ fontSize: '2.4rem', marginBottom: '0.75rem' }}>{article.emoji}</div>
      <span style={{
        background: couleurs.fond,
        color: couleurs.texte,
        fontSize: '0.76rem',
        fontWeight: 700,
        letterSpacing: '0.3px',
        textTransform: 'uppercase',
        padding: '4px 11px',
        borderRadius: '20px',
        marginBottom: '0.85rem',
        display: 'inline-block',
        alignSelf: 'flex-start'
      }}>
        {article.categorie}
      </span>
      <h2 style={{
        fontFamily: POLICE_TITRE,
        fontSize: '1.12rem',
        fontWeight: 700,
        color: '#1a1a2e',
        margin: '0.4rem 0 0.6rem',
        lineHeight: '1.4'
      }}>
        {article.titre}
      </h2>
      <p style={{
        color: '#787888',
        fontSize: '0.9rem',
        lineHeight: '1.6',
        margin: '0 0 1.1rem',
        flex: 1
      }}>
        {article.resume}
      </p>

      {/* Méta-infos : date, temps de lecture, likes */}
      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginBottom: '0.9rem',
        fontSize: '0.78rem',
        color: '#aaaab8'
      }}>
        <span>{article.date}</span>
        <span>📖 {tempsLecture} min</span>
        {nombreLikes > 0 && <span>❤️ {nombreLikes}</span>}
      </div>

      <div style={{
        display: 'flex',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingTop: '0.85rem',
        borderTop: '1px solid #f2f2f6'
      }}>
        <Link to={`/article/${article.id}`} style={{
          color: '#E91E8C',
          textDecoration: 'none',
          fontSize: '0.9rem',
          fontWeight: 700
        }}>
          Lire la suite →
        </Link>
      </div>
    </div>
  )
}

export default CarteArticle
