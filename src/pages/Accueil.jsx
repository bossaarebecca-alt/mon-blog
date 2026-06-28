// src/pages/Accueil.jsx
import { useState } from 'react'
import CarteArticle from '../components/CarteArticle'
import articles from '../data/articles'
import { DEGRADE_PRINCIPAL, POLICE_TITRE, STYLE_FOND_PAGE, STYLE_HERO_IMAGE } from '../utils/theme'

function Accueil() {
  const [recherche, setRecherche] = useState('')
  const [categorieActive, setCategorieActive] = useState('Tous')

  const categories = ['Tous', 'Git', 'HTML/CSS', 'JavaScript', 'React', 'Déploiement']

  const articlesFiltres = articles.filter(article => {
    const correspondRecherche = article.titre.toLowerCase().includes(recherche.toLowerCase()) ||
      article.resume.toLowerCase().includes(recherche.toLowerCase())
    const correspondCategorie = categorieActive === 'Tous' || article.categorie === categorieActive
    return correspondRecherche && correspondCategorie
  })

  return (
    <div style={STYLE_FOND_PAGE}>

      {/* Hero */}
      <div style={{
        ...STYLE_HERO_IMAGE,
        padding: '4.5rem 2rem',
        textAlign: 'center',
        color: 'white',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <span style={{
          display: 'inline-block',
          fontSize: '0.78rem',
          fontWeight: 600,
          letterSpacing: '1.2px',
          textTransform: 'uppercase',
          color: 'rgba(255,255,255,0.75)',
          marginBottom: '0.9rem'
        }}>
          Journal de bord d'une développeuse
        </span>
        <h1 style={{
          fontFamily: POLICE_TITRE,
          fontSize: '2.6rem',
          fontWeight: 800,
          margin: '0 0 0.8rem',
          letterSpacing: '-0.5px'
        }}>
          Mon Blog Dev
        </h1>
        <p style={{ fontSize: '1.05rem', opacity: 0.9, margin: '0 0 2.2rem' }}>
          Mon parcours d'apprentissage en développement web
        </p>
        <input
          type="text"
          placeholder="Rechercher un article..."
          value={recherche}
          onChange={e => setRecherche(e.target.value)}
          style={{
            padding: '13px 22px',
            borderRadius: '25px',
            border: 'none',
            width: '100%',
            maxWidth: '420px',
            fontSize: '0.95rem',
            outline: 'none',
            boxShadow: '0 8px 24px rgba(0,0,0,0.15)'
          }}
        />
      </div>

      <div style={{ maxWidth: '920px', margin: '0 auto', padding: '2.2rem 1.5rem' }}>

        {/* Filtres categories */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '2rem' }}>
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setCategorieActive(cat)}
              style={{
                padding: '8px 19px',
                borderRadius: '20px',
                border: 'none',
                background: categorieActive === cat ? '#1a1a2e' : 'white',
                color: categorieActive === cat ? 'white' : '#666677',
                cursor: 'pointer',
                fontSize: '0.88rem',
                fontWeight: categorieActive === cat ? 700 : 500,
                boxShadow: '0 1px 4px rgba(0,0,0,0.07)',
                transition: 'all 0.18s ease'
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Compteur */}
        <p style={{ color: 'rgba(255,255,255,0.65)', fontSize: '0.88rem', marginBottom: '1.6rem', fontWeight: 500 }}>
          {articlesFiltres.length} article{articlesFiltres.length > 1 ? 's' : ''} trouvé{articlesFiltres.length > 1 ? 's' : ''}
        </p>

        {/* Grille articles */}
        {articlesFiltres.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '3rem', color: 'rgba(255,255,255,0.7)' }}>
            <p style={{ fontSize: '2rem', margin: '0 0 0.5rem' }}>😕</p>
            <p>Aucun article trouvé pour cette recherche.</p>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))',
            gap: '1.4rem'
          }}>
            {articlesFiltres.map(article => (
              <CarteArticle key={article.id} article={article} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default Accueil
