// src/components/BoutonLike.jsx
import { useState, useEffect } from 'react'
import { obtenirLikes, aDejaLike, basculerLike } from '../utils/stockage'

function BoutonLike({ articleId }) {
  const [nombreLikes, setNombreLikes] = useState(0)
  const [aLike, setALike] = useState(false)

  useEffect(() => {
    setNombreLikes(obtenirLikes(articleId))
    setALike(aDejaLike(articleId))
  }, [articleId])

  const gererClic = () => {
    const nouveauNombre = basculerLike(articleId)
    setNombreLikes(nouveauNombre)
    setALike(!aLike)
  }

  return (
    <button
      onClick={gererClic}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        padding: '8px 18px',
        borderRadius: '20px',
        border: aLike ? '1.5px solid #E91E8C' : '1.5px solid #e0e0e0',
        background: aLike ? '#fdf0f7' : 'white',
        color: aLike ? '#E91E8C' : '#666',
        cursor: 'pointer',
        fontSize: '0.9rem',
        fontWeight: aLike ? 'bold' : 'normal',
        transition: 'all 0.15s ease'
      }}
    >
      <span style={{ fontSize: '1.1rem' }}>{aLike ? '❤️' : '🤍'}</span>
      {nombreLikes} {nombreLikes === 1 ? 'like' : 'likes'}
    </button>
  )
}

export default BoutonLike
