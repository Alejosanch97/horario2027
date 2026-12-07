import { useState } from 'react'
import { DOCENTES, GRADOS, ESCUELA, GRUPOS, SECCIONES, RECURSOS } from '../data/horario.js'
import {
  resumenDocente, grupoDe, rango, franjaDe, usoRecurso, FRANJA, GRADO, SECCION, sesionesDeGrado,
} from '../lib/horario.js'
import { HorarioGrado, HorarioDocente, HorarioRecurso } from './Tablas.jsx'
import { LeyendaGrado, Sabana, docentesDeSeccion } from './Vistas.jsx'
import Escudo from './Escudo.jsx'
import { NOTAS } from '../data/materiales.js'

function Hoja({ seccion, titulo, sub, color, etiqueta, datos, children, pie }) {
  return (
    <article className="hoja" style={{ '--dc': color || 'var(--ink)' }}>
      <header className="hoja-head">
        <Escudo className="hoja-escudo" />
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
      </footer>
    </article>
  )
}

export function HojaGrado({ id }) {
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
      pie={
        <>
          {NOTAS[GRADO[id].seccion] && <p className="hoja-notamat"><strong>Nota:</strong> {NOTAS[GRADO[id].seccion]}</p>}
          <LeyendaGrado gradoId={id} compacta />
        </>
      }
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

/* ── Hojas pequeñas: media carta (2 por hoja) y cuarto de carta (4 por hoja) ── */
export function Mini({ item }) {
  let etq, titulo, sub, color, tabla
  if (item.k === 'grado') {
    const g = grupoDe(item.id)
    etq = `${SECCION[GRADO[item.id].seccion].nombre} · Grado`
    titulo = GRADO[item.id].nombre
    sub = `Descanso ${rango(FRANJA[g.descanso])} · Almuerzo ${rango(FRANJA[g.almuerzo])} · Salida ${franjaDe(g, 'f10').fin}`
    tabla = <HorarioGrado gradoId={item.id} />
  } else if (item.k === 'doc') {
    const r = resumenDocente(item.id)
    etq = 'Docente'
    titulo = DOCENTES[item.id].nombre
    color = DOCENTES[item.id].color
    sub = `${r.titular} lecciones · Break ${r.breaks} · Disponibles ${r.disponibles}`
    tabla = <HorarioDocente docenteId={item.id} />
  } else {
    const r = RECURSOS[item.id]
    etq = 'Espacio'
    titulo = r.nombre
    color = r.color
    sub = r.area
    tabla = <HorarioRecurso recursoId={item.id} />
  }
  return (
    <article className={`mini mini-${item.k}`} style={{ '--dc': color || 'var(--ink)' }}>
      <header className="mini-head">
        <Escudo className="mini-escudo" />
        <div className="mini-tit">
          <span className="mini-escuela">{ESCUELA.nombre} · {ESCUELA.anio}</span>
          <h4><small>{etq}</small> {titulo}</h4>
        </div>
        <span className="mini-sub">{sub}</span>
      </header>
      <div className="mini-tabla">{tabla}</div>
    </article>
  )
}

const TAMANOS = [
  { id: 'carta', label: 'Carta completa', desc: '1 horario por hoja, con leyenda', porHoja: 1 },
  { id: 'media', label: 'Media carta', desc: '2 por hoja · para recortar', porHoja: 2 },
  { id: 'cuarto', label: 'Cuarto de carta', desc: '4 por hoja · para tener a la vista', porHoja: 4 },
]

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
  const [tamano, setTamano] = useState('carta')
  const porHoja = TAMANOS.find((t) => t.id === tamano).porHoja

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

  // Lista de horarios a imprimir (las sábanas solo salen en carta completa)
  const items = []
  if ((tipo === 'sabana' || tipo === 'todo') && porHoja === 1) secciones.forEach((x) => items.push({ k: 'sab', id: x }))
  if (tipo === 'grados' || tipo === 'todo') grados.forEach((x) => items.push({ k: 'grado', id: x }))
  if (tipo === 'docentes' || tipo === 'todo') docentes.forEach((x) => items.push({ k: 'doc', id: x }))
  if ((tipo === 'espacios' || tipo === 'todo') && !esSeccion) recursos.forEach((x) => items.push({ k: 'rec', id: x }))

  let hojas = []
  if (porHoja === 1) {
    hojas = items.map((it) =>
      it.k === 'sab' ? <HojaSabana key={`sab-${it.id}`} sec={it.id} />
      : it.k === 'grado' ? <HojaGrado key={it.id} id={it.id} />
      : it.k === 'doc' ? <HojaDocente key={it.id} id={it.id} />
      : <HojaRecurso key={`rec-${it.id}`} id={it.id} />,
    )
  } else {
    for (let i = 0; i < items.length; i += porHoja) {
      const grupo = items.slice(i, i + porHoja)
      hojas.push(
        <section key={i} className={`pliego pliego-${tamano}`}>
          {grupo.map((it) => <Mini key={`${it.k}-${it.id}`} item={it} />)}
          {Array.from({ length: porHoja - grupo.length }, (_, j) => <div key={`v${j}`} className="mini mini-vacia" />)}
        </section>,
      )
    }
  }
  const sinSabanas = porHoja > 1 && (tipo === 'sabana' || tipo === 'todo')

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

        <div className="pp-bloque">
          <p className="kicker">Tamaño</p>
          <div className="pp-tipos">
            {TAMANOS.map((t) => (
              <button key={t.id} className={`pp-tipo pp-tam${tamano === t.id ? ' on' : ''}`} onClick={() => setTamano(t.id)}>
                <span className={`pp-ico ico-${t.id}`} aria-hidden="true"><i /><i /><i /><i /></span>
                <strong>{t.label}</strong>
                <span>{t.desc}</span>
              </button>
            ))}
          </div>
          {sinSabanas && <p className="pp-ayuda">Las sábanas generales solo se imprimen en carta completa (no caben en tamaño pequeño).</p>}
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
            {porHoja > 1 && <small> · {items.length} horarios</small>}
          </button>
        </div>
        <p className="pp-ayuda">
          {tamano === 'media' ? 'Hoja carta vertical con 2 horarios.' : tamano === 'cuarto' ? 'Hoja carta horizontal con 4 horarios.' : 'Hoja carta horizontal.'}{' '}
          En el cuadro de impresión activa “Gráficos de fondo”, desactiva “Encabezados y pies de página” y deja márgenes “Predeterminados”.
          {porHoja > 1 && ' Recorta por las líneas punteadas.'}
        </p>
      </div>

      <div className={`hojas tinta-${tintaModo} hojas-${tamano}`}>{hojas}</div>
    </section>
  )
}
