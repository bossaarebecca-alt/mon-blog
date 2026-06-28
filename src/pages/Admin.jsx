// src/pages/Admin.jsx
import { useState } from 'react'
import articles from '../data/articles'

function Admin() {
  const [titre, setTitre] = useState('')
  const [categorie, setCategorie] = useState('Git')
  const [resume, setResume] = useState('')
  const [contenu, setContenu] = useState('')
  const [emoji, setEmoji] = useState('📝')
  const [codeGenere, setCodeGenere] = useState('')
  const [copie, setCopie] = useState(false)

  const categories = ['Git', 'HTML/CSS', 'JavaScript', 'React', 'Déploiement']

  const genererLeCode = (e) => {
    e.preventDefault()

    if (!titre.trim() || !resume.trim() || !contenu.trim()) {
      alert('Merci de remplir au moins le titre, le résumé et le contenu.')
      return
    }

    const prochainId = Math.max(...articles.map(a => a.id), 0) + 1
    const dateAujourdhui = new Date().toLocaleDateString('fr-FR', {
      day: 'numeric', month: 'long', year: 'numeric'
    })

    // Échappe les guillemets doubles dans le texte pour ne pas casser le code généré
    const echapper = (texte) => texte.replace(/"/g, '\\"')

    const bloc = `  {
    id: ${prochainId},
    titre: "${echapper(titre)}",
    categorie: "${categorie}",
    date: "${dateAujourdhui}",
    resume: "${echapper(resume)}",
    contenu: "${echapper(contenu)}",
    emoji: "${emoji}"
  },`

    setCodeGenere(bloc)
    setCopie(false)
  }

  const copierLeCode = () => {
    navigator.clipboard.writeText(codeGenere).then(() => {
      setCopie(true)
      setTimeout(() => setCopie(false), 2500)
    })
  }

  return (
    <div style={{ background: '#f0f4f8', minHeight: '100vh' }}>
      <div style={{
        background: 'linear-gradient(135deg, #E91E8C, #6C3FC5)',
        padding: '3rem 2rem',
        textAlign: 'center',
        color: 'white'
      }}>
        <h1 style={{ fontSize: '1.8rem', margin: 0 }}>🛠️ Espace Admin</h1>
        <p style={{ opacity: 0.85, marginTop: '0.5rem', fontSize: '0.95rem' }}>
          Génère le code d'un nouvel article à coller dans <code>src/data/articles.js</code>
        </p>
      </div>

      <div style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem 1.5rem' }}>

        <form onSubmit={genererLeCode} style={{
          background: 'white',
          borderRadius: '12px',
          padding: '2rem',
          boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
          marginBottom: '2rem'
        }}>
          <div style={{ marginBottom: '16px' }}>
            <label style={styleLabel}>Titre de l'article</label>
            <input
              type="text"
              value={titre}
              onChange={e => setTitre(e.target.value)}
              style={styleInput}
              placeholder="Ex: Comprendre les Hooks React"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px', marginBottom: '16px' }}>
            <div>
              <label style={styleLabel}>Catégorie</label>
              <select value={categorie} onChange={e => setCategorie(e.target.value)} style={styleInput}>
                {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
              </select>
            </div>
            <div>
              <label style={styleLabel}>Emoji</label>
              <input
                type="text"
                value={emoji}
                onChange={e => setEmoji(e.target.value)}
                style={styleInput}
                placeholder="📝"
                maxLength={2}
              />
            </div>
          </div>

          <div style={{ marginBottom: '16px' }}>
            <label style={styleLabel}>Résumé court (affiché sur la carte)</label>
            <textarea
              value={resume}
              onChange={e => setResume(e.target.value)}
              rows={2}
              style={{ ...styleInput, resize: 'vertical', fontFamily: 'inherit' }}
              placeholder="Une ou deux phrases qui résument l'article..."
            />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={styleLabel}>Contenu complet de l'article</label>
            <textarea
              value={contenu}
              onChange={e => setContenu(e.target.value)}
              rows={6}
              style={{ ...styleInput, resize: 'vertical', fontFamily: 'inherit' }}
              placeholder="Le texte complet de l'article..."
            />
          </div>

          <button type="submit" style={styleBoutonPrincipal}>
            Générer le code
          </button>
        </form>

        {codeGenere && (
          <div style={{
            background: '#1e1e2e',
            borderRadius: '12px',
            padding: '1.5rem',
            marginBottom: '2rem'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '12px' }}>
              <span style={{ color: '#fff', fontSize: '0.9rem', fontWeight: 'bold' }}>Code généré</span>
              <button
                onClick={copierLeCode}
                style={{
                  background: copie ? '#27AE60' : '#E91E8C',
                  color: 'white',
                  border: 'none',
                  padding: '6px 16px',
                  borderRadius: '6px',
                  cursor: 'pointer',
                  fontSize: '0.82rem',
                  fontWeight: 'bold'
                }}
              >
                {copie ? '✓ Copié !' : 'Copier'}
              </button>
            </div>
            <pre style={{
              color: '#a6e3a1',
              fontSize: '0.82rem',
              overflowX: 'auto',
              margin: 0,
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }}>
              {codeGenere}
            </pre>
            <p style={{ color: '#999', fontSize: '0.8rem', marginTop: '14px', marginBottom: 0 }}>
              📋 Colle ce bloc à l'intérieur du tableau <code style={{ color: '#fab387' }}>articles</code>,
              juste avant le <code style={{ color: '#fab387' }}>{']'}</code> final, dans le fichier <code style={{ color: '#fab387' }}>src/data/articles.js</code>.
            </p>
          </div>
        )}

        <div style={{
          background: '#fff3cd',
          border: '1px solid #ffe69c',
          borderRadius: '10px',
          padding: '1rem 1.2rem',
          fontSize: '0.85rem',
          color: '#664d03'
        }}>
          ⚠️ Cette page ne sauvegarde rien automatiquement — c'est un générateur de code à copier-coller toi-même dans le fichier source, puis à publier (commit + push) pour que l'article apparaisse en ligne.
        </div>
      </div>
    </div>
  )
}

const styleLabel = {
  display: 'block',
  fontSize: '0.85rem',
  fontWeight: 'bold',
  color: '#555',
  marginBottom: '6px'
}

const styleInput = {
  width: '100%',
  padding: '10px 14px',
  borderRadius: '8px',
  border: '1px solid #e0e0e0',
  fontSize: '0.9rem',
  boxSizing: 'border-box'
}

const styleBoutonPrincipal = {
  background: 'linear-gradient(135deg, #E91E8C, #6C3FC5)',
  color: 'white',
  border: 'none',
  padding: '12px 28px',
  borderRadius: '8px',
  fontWeight: 'bold',
  cursor: 'pointer',
  fontSize: '0.95rem',
  width: '100%'
}

export default Admin
