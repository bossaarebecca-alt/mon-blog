// src/components/PartageArticle.jsx
import { useState } from 'react'

function PartageArticle({ titre }) {
  const [copie, setCopie] = useState(false)
  const urlActuelle = window.location.href
  const texteIntro = `Découvrez cet article : ${titre}`

  const liens = {
    whatsapp: `https://wa.me/?text=${encodeURIComponent(texteIntro + ' ' + urlActuelle)}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(urlActuelle)}`,
    twitter: `https://twitter.com/intent/tweet?text=${encodeURIComponent(texteIntro)}&url=${encodeURIComponent(urlActuelle)}`
  }

  const copierLeLien = () => {
    navigator.clipboard.writeText(urlActuelle).then(() => {
      setCopie(true)
      setTimeout(() => setCopie(false), 2000)
    })
  }

  const styleBoutonPartage = {
    width: '40px',
    height: '40px',
    borderRadius: '50%',
    border: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    cursor: 'pointer',
    fontSize: '1.1rem',
    textDecoration: 'none',
    transition: 'transform 0.15s ease'
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <span style={{ fontSize: '0.85rem', color: '#888', marginRight: '4px' }}>Partager :</span>

      <a
        href={liens.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...styleBoutonPartage, background: '#25D366' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        aria-label="Partager sur WhatsApp"
      >
        💬
      </a>

      <a
        href={liens.facebook}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...styleBoutonPartage, background: '#1877F2', color: 'white', fontWeight: 'bold' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        aria-label="Partager sur Facebook"
      >
        f
      </a>

      <a
        href={liens.twitter}
        target="_blank"
        rel="noopener noreferrer"
        style={{ ...styleBoutonPartage, background: '#000', color: 'white', fontWeight: 'bold', fontSize: '1rem' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        aria-label="Partager sur X"
      >
        𝕏
      </a>

      <button
        onClick={copierLeLien}
        style={{ ...styleBoutonPartage, background: copie ? '#27AE60' : '#eee', color: copie ? 'white' : '#555' }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        aria-label="Copier le lien"
        title={copie ? 'Lien copié !' : 'Copier le lien'}
      >
        {copie ? '✓' : '🔗'}
      </button>
    </div>
  )
}

export default PartageArticle
