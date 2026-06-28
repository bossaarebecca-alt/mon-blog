import { Link } from 'react-router-dom'
import { DEGRADE_PRINCIPAL, POLICE_TITRE } from '../utils/theme'

function Navbar() {
  return (
    <nav style={{
      background: DEGRADE_PRINCIPAL,
      padding: '1rem 2rem',
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 12px rgba(0,0,0,0.12)'
    }}>
      <Link to="/" style={{
        color: 'white',
        textDecoration: 'none',
        fontFamily: POLICE_TITRE,
        fontWeight: 700,
        fontSize: '1.3rem',
        letterSpacing: '-0.3px'
      }}>
        Rebecca Blog
      </Link>
      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
          Accueil
        </Link>
        <Link to="/article/1" style={{ color: 'white', textDecoration: 'none', fontSize: '0.95rem', fontWeight: 500 }}>
          Articles
        </Link>
        <Link to="/admin" style={{
          color: 'rgba(255,255,255,0.6)',
          textDecoration: 'none',
          fontSize: '0.8rem',
          border: '1px solid rgba(255,255,255,0.4)',
          padding: '4px 10px',
          borderRadius: '14px'
        }}>
          ⚙️ Admin
        </Link>
      </div>
    </nav>
  )
}

export default Navbar
