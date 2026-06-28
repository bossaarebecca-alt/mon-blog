// src/components/SectionCommentaires.jsx
import { useState, useEffect } from 'react'
import { obtenirCommentaires, ajouterCommentaire } from '../utils/stockage'

function SectionCommentaires({ articleId }) {
  const [commentaires, setCommentaires] = useState([])
  const [nom, setNom] = useState('')
  const [message, setMessage] = useState('')
  const [erreur, setErreur] = useState('')

  useEffect(() => {
    setCommentaires(obtenirCommentaires(articleId))
  }, [articleId])

  const envoyerCommentaire = (e) => {
    e.preventDefault()

    if (!nom.trim() || !message.trim()) {
      setErreur('Merci de remplir ton nom et ton message.')
      return
    }

    const nouvelleListe = ajouterCommentaire(articleId, nom, message)
    setCommentaires(nouvelleListe)
    setNom('')
    setMessage('')
    setErreur('')
  }

  return (
    <div style={{
      background: 'white',
      borderRadius: '12px',
      padding: '2rem',
      boxShadow: '0 2px 10px rgba(0,0,0,0.08)',
      marginBottom: '2rem'
    }}>
      <h3 style={{ margin: '0 0 1.2rem', color: '#333', fontSize: '1.15rem' }}>
        💬 Commentaires {commentaires.length > 0 && `(${commentaires.length})`}
      </h3>

      {/* Liste des commentaires */}
      {commentaires.length === 0 ? (
        <p style={{ color: '#999', fontSize: '0.9rem', marginBottom: '1.5rem' }}>
          Aucun commentaire pour le moment. Sois le premier à réagir !
        </p>
      ) : (
        <div style={{ marginBottom: '1.5rem' }}>
          {commentaires.map(c => (
            <div key={c.id} style={{
              padding: '12px 0',
              borderBottom: '1px solid #f0f0f0'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                <strong style={{ color: '#E91E8C', fontSize: '0.9rem' }}>{c.nom}</strong>
                <span style={{ color: '#aaa', fontSize: '0.78rem' }}>{c.date}</span>
              </div>
              <p style={{ margin: 0, color: '#555', fontSize: '0.92rem', lineHeight: '1.5' }}>{c.message}</p>
            </div>
          ))}
        </div>
      )}

      {/* Formulaire d'ajout */}
      <form onSubmit={envoyerCommentaire}>
        {erreur && (
          <p style={{ color: '#c0392b', fontSize: '0.85rem', marginBottom: '10px' }}>{erreur}</p>
        )}
        <input
          type="text"
          placeholder="Ton nom"
          value={nom}
          onChange={e => setNom(e.target.value)}
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '8px',
            border: '1px solid #e0e0e0',
            marginBottom: '10px',
            fontSize: '0.9rem',
            boxSizing: 'border-box'
          }}
        />
        <textarea
          placeholder="Écris ton commentaire..."
          value={message}
          onChange={e => setMessage(e.target.value)}
          rows={3}
          style={{
            width: '100%',
            padding: '10px 14px',
            borderRadius: '8px',
            border: '1px solid #e0e0e0',
            marginBottom: '12px',
            fontSize: '0.9rem',
            fontFamily: 'inherit',
            resize: 'vertical',
            boxSizing: 'border-box'
          }}
        />
        <button
          type="submit"
          style={{
            background: '#E91E8C',
            color: 'white',
            border: 'none',
            padding: '10px 24px',
            borderRadius: '8px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '0.9rem'
          }}
        >
          Publier le commentaire
        </button>
      </form>
    </div>
  )
}

export default SectionCommentaires
