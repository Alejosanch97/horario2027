import { useState } from 'react'
import { DOCENTES, GRADOS, ESCUELA, GRUPOS, SECCIONES, RECURSOS } from '../data/horario.js'
import {
  resumenDocente, grupoDe, rango, franjaDe, usoRecurso, FRANJA, GRADO, SECCION, sesionesDeGrado,
} from '../lib/horario.js'
import { HorarioGrado, HorarioDocente, HorarioRecurso } from './Tablas.jsx'
import { LeyendaGrado, Sabana, docentesDeSeccion } from './Vistas.jsx'

const fecha = () =>
  new Date().toLocaleDateString('es-CO', { day: 'numeric', month: 'long', year: 'numeric' })

function Hoja({ seccion, titulo, sub, color, etiqueta, datos, children, pie }) {
  return (
    <article className="hoja" style={{ '--dc': color || 'var(--ink)' }}>
      <header className="hoja-head">
        <div className="hoja-marca">
          <span className="hoja-escuela">{ESCUELA.nombre}</span>
          <span className="hoja-seccion">{seccion} · Horario {ESCUELA.anio}</span>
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
      seccion={SECCION[GRADO[id].seccion].nombre}
      etiqueta="Grado"
      titulo={GRADO[id].nombre}
      datos={[
        ['Lecciones', sesionesDeGrado(id).length],
        ['Descanso', rango(FRANJA[grupo.descanso])],
        ['Almuerzo', rango(FRANJA[grupo.almuerzo])],
        ['Salida', franjaDe(grupo, 'f10').fin],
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
      seccion={r.secciones.map((s) => SECCION[s].nombre).join(' y ')}
      etiqueta="Docente"
      titulo={d.nombre}
      sub={d.area}
      color={d.color}
      datos={[
        ['Lecciones', r.titular + (r.apoyo ? ` + ${r.apoyo} apoyo` : '')],
        ...(r.enSalon ? [['En el salón', r.enSalon]] : []),
        ['Break', r.breaks],
        ['Disponibles', r.disponibles],
      ]}
      pie={
        <p className="hoja-nota">
          Grados: {r.grados.map((x) => GRADO[x].corto).join(' ')}. Break: un descanso al día acompañando el patio.
          Hora disponible: planeación o reemplazos.
        </p>
      }
    >
      <HorarioDocente docenteId={id} />
    </Hoja>
  )
}

function HojaRecurso({ id }) {
  const r = RECURSOS[id]
  const u = usoRecurso(id)
  return (
    <Hoja
      seccion="Primaria y Bachillerato"
      etiqueta="Espacio"
      titulo={r.nombre}
      sub={r.area}
      color={r.color}
      datos={[
        ['Horas en uso', u.usos],
        ...(r.prioridad.length ? [['Pasan al salón', u.desplazadas]] : []),
        ['Libres', u.libres],
      ]}
      pie={
        <p className="hoja-nota">
          {r.prioridad.length ? 'Si coinciden, Richmond Platform tiene prioridad en la sala; la otra clase se dicta en su salón. ' : ''}
          Choque: dos grupos necesitan el espacio a la misma hora.
        </p>
      }
    >
      <HorarioRecurso recursoId={id} />
    </Hoja>
  )
}

function HojaSabana({ sec }) {
  const grupos = Object.values(GRUPOS).filter((g) => g.seccion === sec)
  return (
    <Hoja
      seccion={SECCION[sec].nombre}
      etiqueta="General"
      titulo={`Sábana de ${SECCION[sec].nombre.toLowerCase()}`}
      datos={grupos.map((g) => [`Descanso ${g.nombre}`, rango(FRANJA[g.descanso])])}
      pie={
        <ul className="leyenda leyenda-c">
          {docentesDeSeccion(sec).map((id) => (
            <li key={id}><span className="punto" style={{ background: DOCENTES[id].color }} /><strong>{DOCENTES[id].nombre}</strong></li>
          ))}
        </ul>
      }
    >
      <Sabana seccion={sec} impresion />
    </Hoja>
  )
}

const TIPOS = [
  { id: 'grados', label: 'Grados', desc: 'Una hoja por grado' },
  { id: 'docentes', label: 'Docentes', desc: 'Una hoja por docente' },
  { id: 'espacios', label: 'Espacios', desc: 'Sala de sistemas y tablets' },
  { id: 'sabana', label: 'Sábanas', desc: 'Una hoja por sección' },
  { id: 'todo', label: 'Paquete completo', desc: 'Sábanas + grados + docentes + espacios' },
]

const enSeccion = (sec) => (id) => docentesDeSeccion(sec).includes(id)

export default function Imprimir() {
  const [tipo, setTipo] = useState('grados')
  const [sel, setSel] = useState('todos')
  const [tintaModo, setTinta] = useState('color')

  const cambiarTipo = (t) => { setTipo(t); setSel('todos') }
  const esSeccion = SECCIONES.some((s) => s.id === sel)

  let grados = GRADOS.map((g) => g.id)
  let docentes = Object.keys(DOCENTES)
  let secciones = SECCIONES.map((s) => s.id)
  let recursos = Object.keys(RECURSOS)
  if (esSeccion) {
    grados = grados.filter((g) => GRADO[g].seccion === sel)
    docentes = docentes.filter(enSeccion(sel))
    secciones = [sel]
  } else if (sel !== 'todos') {
    if (tipo === 'grados') grados = [sel]
    if (tipo === 'docentes') docentes = [sel]
    if (tipo === 'espacios') recursos = [sel]
  }

  const hojas = []
  if (tipo === 'sabana' || tipo === 'todo') secciones.forEach((s) => hojas.push(<HojaSabana key={`sab-${s}`} sec={s} />))
  if (tipo === 'grados' || tipo === 'todo') grados.forEach((g) => hojas.push(<HojaGrado key={g} id={g} />))
  if (tipo === 'docentes' || tipo === 'todo') docentes.forEach((d) => hojas.push(<HojaDocente key={d} id={d} />))
  if ((tipo === 'espacios' || tipo === 'todo') && !esSeccion) recursos.forEach((r) => hojas.push(<HojaRecurso key={`rec-${r}`} id={r} />))

  const individuales =
    tipo === 'grados' ? GRADOS.map((g) => [g.id, g.corto])
    : tipo === 'docentes' ? Object.entries(DOCENTES).map(([id, d]) => [id, d.nombre])
    : tipo === 'espacios' ? Object.entries(RECURSOS).map(([id, r]) => [id, r.nombre])
    : []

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

        <div className="pp-bloque">
          <p className="kicker">Selección</p>
          <div className="pp-chips">
            <button className={`pp-chip${sel === 'todos' ? ' on' : ''}`} onClick={() => setSel('todos')}>Todo el colegio</button>
            {tipo !== 'espacios' && SECCIONES.map((s) => (
              <button key={s.id} className={`pp-chip${sel === s.id ? ' on' : ''}`} onClick={() => setSel(s.id)}>{s.nombre}</button>
            ))}
            {individuales.length > 0 && <span className="pp-sep" />}
            {individuales.map(([id, n]) => (
              <button key={id} className={`pp-chip${sel === id ? ' on' : ''}`} onClick={() => setSel(id)}>{n}</button>
            ))}
          </div>
        </div>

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
