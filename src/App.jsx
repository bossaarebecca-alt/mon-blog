import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Accueil from './pages/Accueil'
import Article from './pages/Article'
import Admin from './pages/Admin'
import { POLICE_TEXTE } from './utils/theme'

function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: POLICE_TEXTE }}>
        <Navbar />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/article/:id" element={<Article />} />
          <Route path="/admin" element={<Admin />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
