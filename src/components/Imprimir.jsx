import { useState } from 'react'
import { DOCENTES, GRADOS, ESCUELA, GRUPOS } from '../data/horario.js'
import { resumenDocente, grupoDe, rango, FRANJA, GRADO, sesionesDeGrado } from '../lib/horario.js'
import { HorarioGrado, HorarioDocente } from './Tablas.jsx'
import { LeyendaGrado, Sabana } from './Vistas.jsx'

const fecha = () =>
  new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })

function Hoja({ titulo, sub, color, etiqueta, datos, children, pie }) {
  return (
    <article className="hoja" style={{ '--dc': color || 'var(--ink)' }}>
      <header className="hoja-head">
        <div className="hoja-marca">
          <span className="hoja-escuela">{ESCUELA.nombre}</span>
          <span className="hoja-seccion">{ESCUELA.seccion} · Horario {ESCUELA.anio}</span>
        </div>
        <div className="hoja-titulo">
          <span className="hoja-etq">{etiqueta}</span>
          <h3>{titulo}</h3>
          {sub && <p>{sub}</p>}
        </div>
        {datos && (
          <dl className="hoja-datos">
            {datos.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        )}
      </header>
      <div className="hoja-cuerpo">{children}</div>
      <footer className="hoja-pie">
        <div className="hoja-pie-izq">{pie}</div>
        <span className="hoja-fecha">Actualizado {fecha()}</span>
      </footer>
    </article>
  )
}

function HojaGrado({ id }) {
  const grupo = grupoDe(id)
  return (
    <Hoja
      etiqueta="Grado"
      titulo={GRADO[id].nombre}
      datos={[
        ['Lecciones', sesionesDeGrado(id).length],
        ['Descanso', rango(FRANJA[grupo.descanso])],
        ['Almuerzo', rango(FRANJA.alm)],
      ]}
      pie={<LeyendaGrado gradoId={id} compacta />}
    >
      <HorarioGrado gradoId={id} />
    </Hoja>
  )
}

function HojaDocente({ id }) {
  const d = DOCENTES[id]
  const r = resumenDocente(id)
  return (
    <Hoja
      etiqueta="Docente"
      titulo={d.nombre}
      sub={d.area}
      color={d.color}
      datos={[
        ['Lecciones', r.titular + (r.apoyo ? ` + ${r.apoyo} apoyo` : '')],
        ['Break', r.breaks],
        ['Disponibles', r.disponibles],
        ['Grados', r.grados.map((x) => GRADO[x].corto).join(' ')],
      ]}
      pie={
        <p className="hoja-nota">
          Descansos: {GRUPOS.A.nombre} {rango(FRANJA[GRUPOS.A.descanso])} · {GRUPOS.B.nombre}{' '}
          {rango(FRANJA[GRUPOS.B.descanso])}. Break: acompañamiento del descanso. Hora disponible:
          planeación o reemplazos.
        </p>
      }
    >
      <HorarioDocente docenteId={id} />
    </Hoja>
  )
}

function HojaSabana() {
  return (
    <Hoja
      etiqueta="General"
      titulo="Sábana de primaria"
      datos={[
        [`Descanso ${GRUPOS.A.nombre}`, rango(FRANJA[GRUPOS.A.descanso])],
        [`Descanso ${GRUPOS.B.nombre}`, rango(FRANJA[GRUPOS.B.descanso])],
      ]}
      pie={
        <ul className="leyenda leyenda-c">
          {Object.entries(DOCENTES).map(([id, d]) => (
            <li key={id}><span className="punto" style={{ background: d.color }} /><strong>{d.nombre}</strong></li>
          ))}
        </ul>
      }
    >
      <Sabana impresion />
    </Hoja>
  )
}

const TIPOS = [
  { id: 'grados', label: 'Grados', desc: 'Una hoja por grado' },
  { id: 'docentes', label: 'Docentes', desc: 'Una hoja por docente' },
  { id: 'sabana', label: 'Sábana general', desc: 'Todos los grados en una hoja' },
  { id: 'todo', label: 'Paquete completo', desc: 'Sábana + grados + docentes' },
]

export default function Imprimir() {
  const [tipo, setTipo] = useState('grados')
  const [sel, setSel] = useState('todos')
  const [tintaModo, setTinta] = useState('color')

  const cambiarTipo = (t) => { setTipo(t); setSel('todos') }

  const grados = tipo === 'grados' && sel !== 'todos' ? [sel] : GRADOS.map((g) => g.id)
  const docentes = tipo === 'docentes' && sel !== 'todos' ? [sel] : Object.keys(DOCENTES)

  const hojas = []
  if (tipo === 'sabana' || tipo === 'todo') hojas.push(<HojaSabana key="sab" />)
  if (tipo === 'grados' || tipo === 'todo') grados.forEach((g) => hojas.push(<HojaGrado key={g} id={g} />))
  if (tipo === 'docentes' || tipo === 'todo') docentes.forEach((d) => hojas.push(<HojaDocente key={d} id={d} />))

  const opciones =
    tipo === 'grados' ? GRADOS.map((g) => [g.id, g.nombre])
    : tipo === 'docentes' ? Object.entries(DOCENTES).map(([id, d]) => [id, d.nombre])
    : null

  return (
    <section className="vista vista-print">
      <div className="panel-print no-print">
        <div className="pp-bloque">
          <p className="kicker">¿Qué imprimir?</p>
          <div className="pp-tipos">
            {TIPOS.map((t) => (
              <button key={t.id} className={`pp-tipo${tipo === t.id ? ' on' : ''}`} onClick={() => cambiarTipo(t.id)}>
                <strong>{t.label}</strong>
                <span>{t.desc}</span>
              </button>
            ))}
          </div>
        </div>

        {opciones && (
          <div className="pp-bloque">
            <p className="kicker">Selección</p>
            <div className="pp-chips">
              <button className={`pp-chip${sel === 'todos' ? ' on' : ''}`} onClick={() => setSel('todos')}>Todos</button>
              {opciones.map(([id, n]) => (
                <button key={id} className={`pp-chip${sel === id ? ' on' : ''}`} onClick={() => setSel(id)}>{n}</button>
              ))}
            </div>
          </div>
        )}

        <div className="pp-bloque pp-fila">
          <div>
            <p className="kicker">Tinta</p>
            <div className="pp-chips">
              <button className={`pp-chip${tintaModo === 'color' ? ' on' : ''}`} onClick={() => setTinta('color')}>A color</button>
              <button className={`pp-chip${tintaModo === 'ahorro' ? ' on' : ''}`} onClick={() => setTinta('ahorro')}>Ahorro de tinta</button>
            </div>
          </div>
          <button className="btn-imprimir" onClick={() => window.print()}>
            Imprimir {hojas.length} {hojas.length === 1 ? 'hoja' : 'hojas'}
          </button>
        </div>
        <p className="pp-ayuda">
          Hoja carta horizontal. En el cuadro de impresión activa “Gráficos de fondo” para que salgan los colores,
          o elige “Guardar como PDF” para compartirlo.
        </p>
      </div>

      <div className={`hojas tinta-${tintaModo}`}>{hojas}</div>
    </section>
  )
}
