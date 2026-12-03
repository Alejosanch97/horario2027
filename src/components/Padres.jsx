import { useEffect, useState } from 'react'
import { GRADOS, SECCIONES } from '../data/horario.js'
import { grupoDe, rango, franjaDe, gradosDeSeccion, FRANJA, GRADO, SECCION } from '../lib/horario.js'
import { HorarioGrado } from './Tablas.jsx'
import { LeyendaGrado } from './Vistas.jsx'
import { HojaGrado, Mini } from './Imprimir.jsx'

const gradoDeHash = () => {
  const h = decodeURIComponent(window.location.hash.replace('#', ''))
  return GRADOS.some((g) => g.id === h) ? h : null
}

const TAMANOS = [
  { id: 'carta', label: 'Carta completa', desc: '1 horario por hoja, con la lista de materias' },
  { id: 'media', label: 'Media carta', desc: '2 por hoja, para recortar' },
]

/* Vista para familias: solo horarios por grado e impresión. */
export default function VistaPadres() {
  const [g, setG] = useState(() => gradoDeHash() || GRADOS[0].id)
  const [hermanos, setHermanos] = useState([])
  const [tamano, setTamano] = useState('carta')
  const [tinta, setTinta] = useState('color')
  const [agregando, setAgregando] = useState(false)

  useEffect(() => {
    const f = () => { const x = gradoDeHash(); if (x) setG(x) }
    window.addEventListener('hashchange', f)
    return () => window.removeEventListener('hashchange', f)
  }, [])

  const elegir = (id) => {
    setG(id)
    setHermanos((h) => h.filter((x) => x !== id))
    window.history.replaceState(null, '', `#${id}`)
  }

  const aImprimir = [g, ...hermanos]
  const grupo = grupoDe(g)

  // Media carta: 2 por hoja. Con un solo horario salen 2 copias.
  let hojas
  if (tamano === 'carta') {
    hojas = aImprimir.map((id) => <HojaGrado key={id} id={id} />)
  } else {
    const lista = aImprimir.length === 1 ? [g, g] : aImprimir
    hojas = []
    for (let i = 0; i < lista.length; i += 2) {
      const par = lista.slice(i, i + 2)
      hojas.push(
        <section key={i} className="pliego pliego-media">
          {par.map((id, j) => <Mini key={`${id}-${j}`} item={{ k: 'grado', id }} />)}
          {par.length < 2 && <div className="mini mini-vacia" />}
        </section>,
      )
    }
  }

  return (
    <section className="vista vista-padres">
      <div className="no-print">
        <div className="selector-secciones">
          {SECCIONES.map((sec) => (
            <div key={sec.id} className="selector-sec">
              <span className="selector-t">{sec.nombre}</span>
              <div className="selector" role="tablist" aria-label={sec.nombre}>
                {gradosDeSeccion(sec.id).map((x) => (
                  <button
                    key={x.id}
                    role="tab"
                    aria-selected={g === x.id}
                    className={`chip-grado${g === x.id ? ' on' : ''}`}
                    onClick={() => elegir(x.id)}
                  >
                    <b>{x.corto}</b>
                    <span>{x.nombre}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <header className="vista-head">
          <div>
            <p className="kicker">{SECCION[GRADO[g].seccion].nombre} · horario de grado</p>
            <h2>{GRADO[g].nombre}</h2>
          </div>
          <dl className="datos">
            <div><dt>Descanso</dt><dd>{rango(FRANJA[grupo.descanso])}</dd></div>
            <div><dt>Almuerzo</dt><dd>{rango(FRANJA[grupo.almuerzo])}</dd></div>
            <div><dt>Salida</dt><dd>{franjaDe(grupo, 'f10').fin}</dd></div>
          </dl>
        </header>

        {/* Panel de impresión para familias */}
        <div className="panel-padres">
          <div className="pp-bloque">
            <p className="kicker">Horarios a imprimir</p>
            <div className="pp-chips">
              <span className="pp-chip on">{GRADO[g].nombre}</span>
              {hermanos.map((id) => (
                <button key={id} className="pp-chip on quitar" onClick={() => setHermanos((h) => h.filter((x) => x !== id))} title="Quitar">
                  {GRADO[id].nombre} <span aria-hidden="true">×</span>
                </button>
              ))}
              {!agregando ? (
                <button className="pp-chip" onClick={() => setAgregando(true)}>+ Agregar hermano(a)</button>
              ) : (
                <select
                  className="pp-select"
                  autoFocus
                  defaultValue=""
                  onChange={(e) => { if (e.target.value) setHermanos((h) => [...h, e.target.value]); setAgregando(false) }}
                  onBlur={() => setAgregando(false)}
                >
                  <option value="" disabled>Elige el grado…</option>
                  {GRADOS.filter((x) => x.id !== g && !hermanos.includes(x.id)).map((x) => (
                    <option key={x.id} value={x.id}>{x.nombre}</option>
                  ))}
                </select>
              )}
            </div>
          </div>

          <div className="pp-bloque">
            <p className="kicker">Tamaño</p>
            <div className="pp-chips">
              {TAMANOS.map((t) => (
                <button key={t.id} className={`pp-chip${tamano === t.id ? ' on' : ''}`} onClick={() => setTamano(t.id)} title={t.desc}>
                  {t.label}
                </button>
              ))}
              <span className="pp-sep" />
              <button className={`pp-chip${tinta === 'color' ? ' on' : ''}`} onClick={() => setTinta('color')}>A color</button>
              <button className={`pp-chip${tinta === 'ahorro' ? ' on' : ''}`} onClick={() => setTinta('ahorro')}>Ahorro de tinta</button>
            </div>
          </div>

          <button className="btn-imprimir" onClick={() => window.print()}>
            Imprimir {hojas.length} {hojas.length === 1 ? 'hoja' : 'hojas'}
          </button>
          <p className="pp-ayuda">
            {tamano === 'carta'
              ? 'Hoja carta horizontal.'
              : aImprimir.length === 1 ? 'Hoja carta vertical con 2 copias del horario para recortar.' : 'Hoja carta vertical con 2 horarios para recortar.'}{' '}
            Al imprimir activa “Gráficos de fondo” y desactiva “Encabezados y pies de página”.
          </p>
        </div>

        <div className="tabla-wrap"><HorarioGrado gradoId={g} /></div>
        <LeyendaGrado gradoId={g} />
      </div>

      {/* Solo aparece al imprimir */}
      <div className={`solo-impresion hojas tinta-${tinta} hojas-${tamano}`}>{hojas}</div>
    </section>
  )
}
