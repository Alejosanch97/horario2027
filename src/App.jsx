import { useEffect, useState } from 'react'
import { ESCUELA } from './data/horario.js'
import { VistaGrados, VistaDocentes, VistaPatios, VistaGeneral } from './components/Vistas.jsx'
import Imprimir from './components/Imprimir.jsx'
import VistaPadres from './components/Padres.jsx'
import Escudo from './components/Escudo.jsx'

const TABS = [
  { id: 'grados', label: 'Por grado', C: VistaGrados },
  { id: 'docentes', label: 'Por docente', C: VistaDocentes },
  { id: 'general', label: 'General', C: VistaGeneral },
  { id: 'patios', label: 'Patios', C: VistaPatios },
  { id: 'imprimir', label: 'Imprimir', C: Imprimir },
]

const CLAVE = ESCUELA.claveCoordinacion

// #coordinacion-crear27/docentes → vista completa · cualquier otra cosa → familias
const leerRuta = () => {
  const h = decodeURIComponent(window.location.hash.replace('#', ''))
  const [clave, tab] = h.split('/')
  if (clave !== CLAVE) return { admin: false, tab: null }
  return { admin: true, tab: TABS.some((t) => t.id === tab) ? tab : 'grados' }
}

export default function App() {
  const [ruta, setRuta] = useState(leerRuta)
  useEffect(() => {
    const f = () => setRuta(leerRuta())
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])
  const ir = (id) => { window.location.hash = `${CLAVE}/${id}` }
  const Actual = ruta.admin ? TABS.find((t) => t.id === ruta.tab).C : VistaPadres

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
        {ruta.admin ? (
          <nav className="tabs" aria-label="Secciones">
            {TABS.map((t) => (
              <button key={t.id} className={`tab${ruta.tab === t.id ? ' on' : ''}`} onClick={() => ir(t.id)}>
                {t.label}
              </button>
            ))}
          </nav>
        ) : (
          <p className="top-familias">Consulta e impresión para familias</p>
        )}
      </header>
      <main className="contenido"><Actual /></main>
    </div>
  )
}
