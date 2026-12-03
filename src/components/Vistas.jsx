import { useState } from 'react'
import { DIAS, DOCENTES, GRADOS, GRUPOS, MATERIAS, HORARIO, FRANJAS, SECCIONES, RECURSOS } from '../data/horario.js'
import {
  materiasDeGrado, resumenDocente, grupoDe, usoPatios, cruces, fisicasSeguidas, sinAlmuerzo, tinta, rango,
  franjaDe, gradosDeSeccion, usoRecurso, GRADO, FRANJA, SECCION, sesionesDeGrado,
} from '../lib/horario.js'
import { HorarioGrado, HorarioDocente, HorarioRecurso } from './Tablas.jsx'

const nombreDia = (id) => DIAS.find((x) => x.id === id).nombre
const gruposDeSeccion = (sec) => Object.values(GRUPOS).filter((g) => g.seccion === sec)

/* ── Leyenda de un grado: solo materias ─────────────────────── */
export function LeyendaGrado({ gradoId, compacta = false }) {
  const porNombre = {}
  for (const m of materiasDeGrado(gradoId)) {
    const k = `${m.corto}|${m.color}`
    const x = (porNombre[k] ??= { ...m, horas: 0 })
    x.horas += m.horas
  }
  const lista = Object.values(porNombre).sort((a, b) => a.corto.localeCompare(b.corto, 'es'))
  const filas = Math.ceil(lista.length / 4)
  return (
    <ul className={`leyenda leyenda-materias${compacta ? ' leyenda-c' : ''}`} style={{ '--filas': filas }}>
      {lista.map((m) => (
        <li key={m.corto + m.color}>
          <span className="punto" style={{ background: m.color }} />
          <strong>{m.corto}</strong>
          <span className="leyenda-m">{m.horas} {m.horas === 1 ? 'hora' : 'horas'}</span>
        </li>
      ))}
    </ul>
  )
}

/* ── Selector de grados por sección ─────────────────────────── */
function SelectorGrados({ valor, onChange }) {
  return (
    <div className="selector-secciones">
      {SECCIONES.map((sec) => (
        <div key={sec.id} className="selector-sec">
          <span className="selector-t">{sec.nombre}</span>
          <div className="selector" role="tablist" aria-label={sec.nombre}>
            {gradosDeSeccion(sec.id).map((x) => (
              <button
                key={x.id}
                role="tab"
                aria-selected={valor === x.id}
                className={`chip-grado${valor === x.id ? ' on' : ''}`}
                onClick={() => onChange(x.id)}
              >
                <b>{x.corto}</b>
                <span>{x.nombre}</span>
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

/* ── Vista por grado ─────────────────────────────────────────── */
export function VistaGrados() {
  const [g, setG] = useState(GRADOS[0].id)
  const grupo = grupoDe(g)
  return (
    <section className="vista">
      <SelectorGrados valor={g} onChange={setG} />
      <header className="vista-head">
        <div>
          <p className="kicker">{SECCION[GRADO[g].seccion].nombre} · horario de grado</p>
          <h2>{GRADO[g].nombre}</h2>
        </div>
        <dl className="datos">
          <div><dt>Lecciones</dt><dd>{sesionesDeGrado(g).length}</dd></div>
          <div><dt>Descanso</dt><dd>{rango(FRANJA[grupo.descanso])}</dd></div>
          <div><dt>Almuerzo</dt><dd>{rango(FRANJA[grupo.almuerzo])}</dd></div>
          <div><dt>Salida</dt><dd>{franjaDe(grupo, 'f10').fin}</dd></div>
        </dl>
      </header>
      <div className="tabla-wrap"><HorarioGrado gradoId={g} /></div>
      <LeyendaGrado gradoId={g} />
    </section>
  )
}

/* ── Vista por docente (y espacios) ─────────────────────────── */
function DetalleRecurso({ id }) {
  const r = RECURSOS[id]
  const u = usoRecurso(id)
  return (
    <>
      <header className="vista-head">
        <div>
          <p className="kicker">Horario de espacio · todo el colegio</p>
          <h2 className="doc-titulo" style={{ '--dc': r.color }}>{r.nombre}</h2>
          <p className="area">{r.area}</p>
        </div>
        <dl className="datos">
          <div><dt>Horas en uso</dt><dd>{u.usos}</dd></div>
          {r.prioridad.length > 0 && <div><dt>Pasan al salón</dt><dd>{u.desplazadas}</dd></div>}
          <div><dt>Choques</dt><dd className={u.choques ? 'mal' : 'bien'}>{u.choques || '0 ✓'}</dd></div>
          <div><dt>Libres</dt><dd>{u.libres}</dd></div>
        </dl>
      </header>
      <div className="tabla-wrap"><HorarioRecurso recursoId={id} /></div>
      <p className="nota-pie">
        {r.prioridad.length > 0
          ? <>Si dos clases caen a la vez, <strong>Richmond Platform</strong> se queda con la sala y la otra clase se dicta en su salón (aparece como “en su salón”). </>
          : null}
        Un <strong>choque</strong> es cuando dos grupos necesitan el espacio a la misma hora.
      </p>
    </>
  )
}

function DetalleDocente({ id }) {
  const r = resumenDocente(id)
  const doc = DOCENTES[id]
  return (
    <>
      <header className="vista-head">
        <div>
          <p className="kicker">Horario docente · {r.secciones.map((s) => SECCION[s].nombre).join(' y ')}</p>
          <h2 className="doc-titulo" style={{ '--dc': doc.color }}>{doc.nombre}</h2>
          <p className="area">{doc.area}</p>
        </div>
        <dl className="datos">
          <div><dt>Lecciones</dt><dd>{r.titular}</dd></div>
          {r.apoyo > 0 && <div><dt>Apoyo</dt><dd>{r.apoyo}</dd></div>}
          {r.enSalon > 0 && <div><dt>En el salón</dt><dd className="mal">{r.enSalon}</dd></div>}
          <div><dt>Break</dt><dd>{r.breaks}</dd></div>
          <div><dt>Disponibles</dt><dd>{r.disponibles}</dd></div>
          <div><dt>Grados</dt><dd>{r.grados.map((x) => GRADO[x].corto).join(' ')}</dd></div>
        </dl>
      </header>
      <div className="tabla-wrap"><HorarioDocente docenteId={id} /></div>
      <p className="nota-pie">
        Cada docente tiene <strong>un break al día</strong>: el primer descanso de su sección en que está
        libre, y ahí acompaña las zonas del patio. Las <strong>horas disponibles</strong> son para adelantar
        planeación o cubrir a un docente ausente.
        {r.enSalon > 0 && <> Las clases marcadas <strong>“En el salón”</strong> se dictan en el salón porque esa hora la sala de sistemas es para Richmond Platform.</>}
      </p>
    </>
  )
}

export function VistaDocentes() {
  const ids = Object.keys(DOCENTES)
  const [sel, setSel] = useState(ids[0])
  const esRec = sel.startsWith('rec:')
  return (
    <section className="vista vista-doc">
      <nav className="lista-doc" aria-label="Docentes y espacios">
        {ids.map((id) => {
          const x = resumenDocente(id)
          return (
            <button
              key={id}
              className={`doc-item${sel === id ? ' on' : ''}`}
              style={{ '--dc': DOCENTES[id].color }}
              onClick={() => setSel(id)}
            >
              <span className="doc-sw" />
              <span className="doc-n">
                {DOCENTES[id].nombre}
                <small>{x.secciones.map((s) => (s === 'primaria' ? 'P' : 'B')).join(' · ')}</small>
              </span>
              <span className="doc-h">{x.titular}h</span>
            </button>
          )
        })}
        <span className="doc-sep">Espacios</span>
        {Object.entries(RECURSOS).map(([id, r]) => (
          <button
            key={id}
            className={`doc-item rec${sel === `rec:${id}` ? ' on' : ''}`}
            style={{ '--dc': r.color }}
            onClick={() => setSel(`rec:${id}`)}
          >
            <span className="doc-sw" />
            <span className="doc-n">{r.nombre}</span>
            <span className="doc-h">{usoRecurso(id).usos}h</span>
          </button>
        ))}
      </nav>
      <div className="doc-main">
        {esRec ? <DetalleRecurso id={sel.slice(4)} /> : <DetalleDocente id={sel} />}
      </div>
    </section>
  )
}

/* ── Vista de patios ─────────────────────────────────────────── */
export function VistaPatios() {
  const uso = usoPatios()
  const c = cruces()
  const fs = fisicasSeguidas()
  const sa = sinAlmuerzo()
  const enDescansos = []
  let excedidos = 0
  for (const dd of DIAS) for (const f of FRANJAS) {
    const u = uso[dd.id][f.id]
    if (u.excedido) excedidos++
    if (u.enDescanso.length) for (const s of u.clases) enDescansos.push({ ...s, u })
  }
  return (
    <section className="vista">
      <header className="vista-head">
        <div>
          <p className="kicker">Espacios · todo el colegio</p>
          <h2>Patio principal y cancha</h2>
          <p className="area">
            Educación Física, Disciplina Físico Mental y Danzas usan patio. Si coinciden con el
            descanso de algún grupo, van a la cancha y el descanso queda en el patio principal.
          </p>
        </div>
        <dl className="datos">
          <div><dt>A cancha en descanso</dt><dd>{enDescansos.length}</dd></div>
          <div><dt>Patios saturados</dt><dd className={excedidos ? 'mal' : 'bien'}>{excedidos || '0 ✓'}</dd></div>
          <div><dt>Cruces de docentes</dt><dd className={c.length ? 'mal' : 'bien'}>{c.length || '0 ✓'}</dd></div>
          <div><dt>Docentes sin almuerzo</dt><dd className={sa.length ? 'mal' : 'bien'}>{sa.length || '0 ✓'}</dd></div>
          <div><dt>Ed. Física + D.F.M. seguidas</dt><dd className={fs.length ? 'mal' : 'bien'}>{fs.length || '0 ✓'}</dd></div>
        </dl>
      </header>

      {c.length > 0 && (
        <ul className="lista-cruces">
          {c.map((l) => (
            <li key={l[0].id}>
              <strong>Cruce · {DOCENTES[l[0].docente].nombre}</strong> — {nombreDia(l[0].dia)} {rango(FRANJA[l[0].franja])}:{' '}
              {l.map((x) => `${GRADO[x.grado].corto} ${MATERIAS[x.materia].corto} (lección ${x.leccion})`).join(' y ')}
            </li>
          ))}
        </ul>
      )}

      <div className="cards-cancha">
        {enDescansos.map((s) => (
          <article key={s.id} className="card-cancha" style={{ '--c': MATERIAS[s.materia].color }}>
            <span className="cc-dia">{nombreDia(s.dia)} · {rango(FRANJA[s.franja])}</span>
            <strong>{GRADO[s.grado].corto} {MATERIAS[s.materia].corto}</strong>
            <span>Cancha — {DOCENTES[s.docente].nombre}</span>
            <span className="cc-desc">Patio principal: descanso {s.u.enDescanso.map((g) => g.nombre).join(', ')}</span>
          </article>
        ))}
      </div>

      <div className="tabla-wrap">
        <table className="horario patios">
          <thead>
            <tr>
              <th className="esquina" />
              {DIAS.map((d) => <th key={d.id}><span className="dia-l">{d.nombre}</span><span className="dia-s">{d.corto}</span></th>)}
            </tr>
          </thead>
          <tbody>
            {FRANJAS.map((f) => {
              const alm = Object.values(GRUPOS).filter((g) => g.almuerzo === f.id)
              return (
                <tr key={f.id}>
                  <th className="hora">
                    <span className="hora-t">{f.inicio}</span>
                    <span className="hora-f">{f.fin}</span>
                    {alm.length > 0 && (
                      <span className="hora-nota">Almuerzo {SECCION[alm[0].seccion].nombre.toLowerCase()}</span>
                    )}
                  </th>
                  {DIAS.map((d) => {
                    const u = uso[d.id][f.id]
                    return (
                      <td key={d.id} className={`celda-patio${u.excedido ? ' excedido' : ''}`}>
                        {u.enDescanso.map((g) => <span key={g.id} className="desc-band">Descanso {g.nombre}</span>)}
                        {u.clases.map((s) => {
                          const m = MATERIAS[s.materia]
                          return (
                            <span key={s.id} className="pchip" style={{ '--c': m.color, '--t': tinta(m.color) }}>
                              {GRADO[s.grado].corto} {m.corto}
                              {u.enDescanso.length > 0 && <small> → cancha</small>}
                            </span>
                          )
                        })}
                      </td>
                    )
                  })}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </section>
  )
}

/* ── Sábana de una sección (como en aSc) ─────────────────────── */
export function Sabana({ seccion, impresion = false }) {
  return (
    <table className={`sabana${impresion ? ' sabana-print' : ''}`}>
      <thead>
        <tr>
          <th rowSpan={2} className="esquina" />
          {DIAS.map((d) => <th key={d.id} colSpan={8} className="sab-dia">{d.nombre}</th>)}
        </tr>
        <tr>
          {DIAS.map((d) => Array.from({ length: 8 }, (_, i) => (
            <th key={d.id + i} className={`sab-n${i === 0 ? ' ini' : ''}`}>{i + 1}</th>
          )))}
        </tr>
      </thead>
      <tbody>
        {gradosDeSeccion(seccion).map((g) => (
          <tr key={g.id}>
            <th className="sab-g">
              {g.nombre}
              <small>desc. {FRANJA[grupoDe(g.id).descanso].inicio}</small>
            </th>
            {DIAS.map((d) => {
              const lista = HORARIO[g.id][d.id]
              const out = []
              for (let i = 0; i < lista.length; ) {
                let j = i + 1
                while (j < lista.length && lista[j] === lista[i]) j++
                const m = MATERIAS[lista[i]]
                out.push(
                  <td
                    key={d.id + i}
                    colSpan={j - i}
                    className={`sab-c${i === 0 ? ' ini' : ''}`}
                    style={{ '--c': m.color, '--t': tinta(m.color) }}
                    title={`${m.corto} — ${DOCENTES[m.docente].nombre}`}
                  >
                    {m.corto}
                  </td>,
                )
                i = j
              }
              return out
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/** Docentes que aparecen en una sección (para la leyenda de la sábana). */
export const docentesDeSeccion = (sec) => {
  const ids = new Set()
  for (const g of gradosDeSeccion(sec)) for (const d of DIAS) for (const c of HORARIO[g.id][d.id]) ids.add(MATERIAS[c].docente)
  return Object.keys(DOCENTES).filter((id) => ids.has(id))
}

export function VistaGeneral() {
  const [sec, setSec] = useState('primaria')
  return (
    <section className="vista">
      <div className="selector">
        {SECCIONES.map((s) => (
          <button key={s.id} className={`chip-grado${sec === s.id ? ' on' : ''}`} onClick={() => setSec(s.id)}>
            <span>{s.nombre}</span>
          </button>
        ))}
      </div>
      <header className="vista-head">
        <div>
          <p className="kicker">Vista general</p>
          <h2>Sábana de {SECCION[sec].nombre.toLowerCase()}</h2>
          <p className="area">Las 8 lecciones de cada día por grado, igual que en aSc.</p>
        </div>
        <dl className="datos">
          {gruposDeSeccion(sec).map((g) => (
            <div key={g.id}><dt>Descanso {g.nombre}</dt><dd>{rango(FRANJA[g.descanso])}</dd></div>
          ))}
        </dl>
      </header>
      <div className="tabla-wrap"><Sabana seccion={sec} /></div>
      <ul className="leyenda">
        {docentesDeSeccion(sec).map((id) => (
          <li key={id}>
            <span className="punto" style={{ background: DOCENTES[id].color }} />
            <strong>{DOCENTES[id].nombre}</strong>
            <span className="leyenda-m">{DOCENTES[id].area}</span>
          </li>
        ))}
      </ul>
    </section>
  )
}
