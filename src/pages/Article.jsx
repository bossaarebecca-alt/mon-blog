// src/pages/Article.jsx
import { useParams, Link } from 'react-router-dom'
import articles from '../data/articles'
import BoutonLike from '../components/BoutonLike'
import PartageArticle from '../components/PartageArticle'
import SectionCommentaires from '../components/SectionCommentaires'
import { calculerTempsLecture } from '../utils/stockage'
import { DEGRADE_PRINCIPAL, POLICE_TITRE, STYLE_FOND_PAGE, STYLE_HERO_IMAGE } from '../utils/theme'

function Article() {
  const { id } = useParams()
  const articleId = parseInt(id)
  const article = articles.find(a => a.id === articleId)

  if (!article) {
    return (
      <div style={{ ...STYLE_FOND_PAGE, textAlign: 'center', padding: '4rem', color: 'white' }}>
        <p style={{ fontSize: '3rem' }}>😕</p>
        <h2>Article non trouvé</h2>
        <Link to="/" style={{ color: '#ffb3da' }}>Retour à l'accueil</Link>
      </div>
    )
  }

  const tempsLecture = calculerTempsLecture(article.contenu)

  const indexActuel = articles.findIndex(a => a.id === articleId)
  const articleSuivant = indexActuel < articles.length - 1 ? articles[indexActuel + 1] : null

  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Header article */}
      <div style={{
        ...STYLE_HERO_IMAGE,
        padding: '4rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <div style={{ fontSize: '3.5rem', marginBottom: '1rem' }}>{article.emoji}</div>
        <span style={{
          background: 'rgba(255,255,255,0.18)',
          padding: '5px 15px',
          borderRadius: '20px',
          fontSize: '0.82rem',
          fontWeight: 600,
          letterSpacing: '0.3px',
          textTransform: 'uppercase',
          marginBottom: '1.1rem',
          display: 'inline-block'
        }}>
          {article.categorie}
        </span>
        <h1 style={{
          fontFamily: POLICE_TITRE,
          fontSize: '2rem',
          fontWeight: 800,
          margin: '0.8rem 0',
          lineHeight: '1.3',
          letterSpacing: '-0.3px'
        }}>
          {article.titre}
        </h1>
        <p style={{ opacity: 0.85, fontSize: '0.9rem' }}>
          {article.date} · 📖 {tempsLecture} min de lecture
        </p>
      </div>

      {/* Contenu */}
      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1.5rem' }}>
        <div style={{
          background: 'white',
          borderRadius: '14px',
          padding: '2.2rem',
          boxShadow: '0 1px 3px rgba(0,0,0,0.05), 0 6px 18px rgba(0,0,0,0.05)',
          marginBottom: '1.2rem'
        }}>
          <p style={{
            fontSize: '1.05rem',
            lineHeight: '1.85',
            color: '#3a3a4a',
            margin: '0 0 1.6rem'
          }}>
            {article.contenu}
          </p>

          {/* Likes + Partage */}
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '14px',
            paddingTop: '1.3rem',
            borderTop: '1px solid #f2f2f6'
          }}>
            <BoutonLike articleId={article.id} />
            <PartageArticle titre={article.titre} />
          </div>
        </div>

        {/* Commentaires */}
        <SectionCommentaires articleId={article.id} />

        {/* Navigation entre articles */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Link to="/" style={{
            color: '#E91E8C',
            textDecoration: 'none',
            fontWeight: 700,
            fontSize: '0.95rem'
          }}>
            ← Retour aux articles
          </Link>

          {articleSuivant && (
            <Link to={`/article/${articleSuivant.id}`} style={{
              color: '#E91E8C',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: '0.95rem'
            }}>
              Article suivant →
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}

export default Article
