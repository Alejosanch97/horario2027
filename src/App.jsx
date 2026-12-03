import { useEffect, useState } from 'react'
import { ESCUELA } from './data/horario.js'
import { VistaGrados, VistaDocentes, VistaPatios, VistaGeneral } from './components/Vistas.jsx'
import Imprimir from './components/Imprimir.jsx'
import Escudo from './components/Escudo.jsx'

const TABS = [
  { id: 'grados', label: 'Por grado', C: VistaGrados },
  { id: 'docentes', label: 'Por docente', C: VistaDocentes },
  { id: 'general', label: 'General', C: VistaGeneral },
  { id: 'patios', label: 'Patios', C: VistaPatios },
  { id: 'imprimir', label: 'Imprimir', C: Imprimir },
]

const desdeHash = () => {
  const h = window.location.hash.replace('#', '')
  return TABS.some((t) => t.id === h) ? h : 'grados'
}

export default function App() {
  const [tab, setTab] = useState(desdeHash)
  useEffect(() => {
    const f = () => setTab(desdeHash())
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  const ir = (id) => { window.location.hash = id; setTab(id) }
  const Actual = TABS.find((t) => t.id === tab).C

  return (
    <div className="app">
      <header className="top no-print">
        <div className="marca">
          <Escudo className="marca-escudo" />
          <div>
            <p className="marca-k">{ESCUELA.nombre}</p>
            <h1>Horario escolar <span>{ESCUELA.anio}</span></h1>
          </div>
        </div>
        <nav className="tabs" aria-label="Secciones">
          {TABS.map((t) => (
            <button key={t.id} className={`tab${tab === t.id ? ' on' : ''}`} onClick={() => ir(t.id)}>
              {t.label}
            </button>
          ))}
        </nav>
      </header>
      <main className="contenido"><Actual /></main>
    </div>
  )
}
