import { useState } from 'react'
import { DIAS, DOCENTES, GRADOS, GRUPOS, MATERIAS, HORARIO, FRANJAS } from '../data/horario.js'
import {
  materiasDeGrado, resumenDocente, grupoDe, usoPatios, cruces, fisicasSeguidas, tinta, rango,
  GRADO, FRANJA, sesionesDeGrado,
} from '../lib/horario.js'
import { HorarioGrado, HorarioDocente } from './Tablas.jsx'

/* ── Leyenda de un grado ─────────────────────────────────────── */
export function LeyendaGrado({ gradoId, compacta = false }) {
  const porNombre = {}
  for (const m of materiasDeGrado(gradoId)) {
    const x = (porNombre[m.corto] ??= { ...m, horas: 0 })
    x.horas += m.horas
  }
  const lista = Object.values(porNombre).sort((a, b) => b.horas - a.horas || a.corto.localeCompare(b.corto))
  return (
    <ul className={`leyenda${compacta ? ' leyenda-c' : ''}`}>
      {lista.map((m) => (
        <li key={m.corto}>
          <span className="punto" style={{ background: m.color }} />
          <strong>{m.corto}</strong>
          <span className="leyenda-m">{m.horas} {m.horas === 1 ? 'hora' : 'horas'}</span>
        </li>
      ))}
    </ul>
  )
}

/* ── Vista por grado ─────────────────────────────────────────── */
export function VistaGrados() {
  const [g, setG] = useState(GRADOS[0].id)
  const grupo = grupoDe(g)
  const total = sesionesDeGrado(g).length
  return (
    <section className="vista">
      <div className="selector" role="tablist" aria-label="Grado">
        {GRADOS.map((x) => (
          <button
            key={x.id}
            role="tab"
            aria-selected={g === x.id}
            className={`chip-grado${g === x.id ? ' on' : ''}`}
            onClick={() => setG(x.id)}
          >
            <b>{x.corto}</b>
            <span>{x.nombre}</span>
          </button>
        ))}
      </div>

      <header className="vista-head">
        <div>
          <p className="kicker">Horario de grado</p>
          <h2>{GRADO[g].nombre}</h2>
        </div>
        <dl className="datos">
          <div><dt>Lecciones</dt><dd>{total}</dd></div>
          <div><dt>Descanso</dt><dd>{rango(FRANJA[grupo.descanso])}</dd></div>
          <div><dt>Almuerzo</dt><dd>{rango(FRANJA.alm)}</dd></div>
        </dl>
      </header>

      <div className="tabla-wrap"><HorarioGrado gradoId={g} /></div>
      <LeyendaGrado gradoId={g} />
    </section>
  )
}

/* ── Vista por docente ───────────────────────────────────────── */
export function VistaDocentes() {
  const ids = Object.keys(DOCENTES)
  const [d, setD] = useState(ids[0])
  const r = resumenDocente(d)
  const doc = DOCENTES[d]
  return (
    <section className="vista vista-doc">
      <nav className="lista-doc" aria-label="Docentes">
        {ids.map((id) => {
          const x = resumenDocente(id)
          return (
            <button
              key={id}
              className={`doc-item${d === id ? ' on' : ''}`}
              style={{ '--dc': DOCENTES[id].color }}
              onClick={() => setD(id)}
            >
              <span className="doc-sw" />
              <span className="doc-n">{DOCENTES[id].nombre}</span>
              <span className="doc-h">{x.titular}h</span>
            </button>
          )
        })}
      </nav>

      <div className="doc-main">
        <header className="vista-head" style={{ '--dc': doc.color }}>
          <div>
            <p className="kicker">Horario docente</p>
            <h2 className="doc-titulo">{doc.nombre}</h2>
            <p className="area">{doc.area}</p>
          </div>
          <dl className="datos">
            <div><dt>Lecciones</dt><dd>{r.titular}</dd></div>
            {r.apoyo > 0 && <div><dt>Apoyo</dt><dd>{r.apoyo}</dd></div>}
            <div><dt>Break</dt><dd>{r.breaks}</dd></div>
            <div><dt>Disponibles</dt><dd>{r.disponibles}</dd></div>
            <div><dt>Grados</dt><dd>{r.grados.map((x) => GRADO[x].corto).join(' ')}</dd></div>
          </dl>
        </header>
        <div className="tabla-wrap"><HorarioDocente docenteId={d} /></div>
        <p className="nota-pie">
          1° a 3° descansan de 8:00 a 8:45 y 4° y 5° de 8:45 a 9:30. Si el docente no tiene clase en
          esas franjas le corresponde <strong>break</strong> (acompañamiento del descanso). Las{' '}
          <strong>horas disponibles</strong> son para adelantar planeación o cubrir a un docente ausente.
        </p>
      </div>
    </section>
  )
}

/* ── Vista de patios ─────────────────────────────────────────── */
export function VistaPatios() {
  const uso = usoPatios()
  const c = cruces()
  const fs = fisicasSeguidas()
  const enDescansos = []
  for (const dd of DIAS) for (const f of FRANJAS) {
    const u = uso[dd.id][f.id]
    if (u?.enDescanso) for (const s of u.clases) enDescansos.push({ ...s, u })
  }
  return (
    <section className="vista">
      <header className="vista-head">
        <div>
          <p className="kicker">Espacios</p>
          <h2>Patio principal y cancha</h2>
          <p className="area">
            Educación Física, Disciplina Físico Mental y Danzas usan patio. Si coinciden con el descanso de otro grupo,
            van a la cancha y el descanso queda en el patio principal.
          </p>
        </div>
        <dl className="datos">
          <div><dt>En cancha durante descanso</dt><dd>{enDescansos.length}</dd></div>
          <div><dt>Cruces de docentes</dt><dd className={c.length ? 'mal' : 'bien'}>{c.length || '0 ✓'}</dd></div>
          <div><dt>Ed. Física + D. Físico Mental seguidas</dt><dd className={fs.length ? 'mal' : 'bien'}>{fs.length || '0 ✓'}</dd></div>
        </dl>
      </header>

      <div className="cards-cancha">
        {enDescansos.map((s) => (
          <article key={s.id} className="card-cancha" style={{ '--c': MATERIAS[s.materia].color }}>
            <span className="cc-dia">{DIAS.find((x) => x.id === s.dia).nombre} · {rango(FRANJA[s.franja])}</span>
            <strong>{GRADO[s.grado].corto} {MATERIAS[s.materia].corto}</strong>
            <span>Cancha — {DOCENTES[s.docente].nombre}</span>
            <span className="cc-desc">Patio principal: descanso {s.u.enDescanso.nombre}</span>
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
              if (f.almuerzo)
                return (
                  <tr key={f.id} className="pausa pausa-almuerzo">
                    <th className="hora"><span className="hora-t">{f.inicio}</span><span className="hora-f">{f.fin}</span></th>
                    <td colSpan={5}><span className="pausa-t">Almuerzo</span></td>
                  </tr>
                )
              return (
                <tr key={f.id}>
                  <th className="hora"><span className="hora-t">{f.inicio}</span><span className="hora-f">{f.fin}</span></th>
                  {DIAS.map((d) => {
                    const u = uso[d.id][f.id]
                    return (
                      <td key={d.id} className={`celda-patio${u.excedido ? ' excedido' : ''}`}>
                        {u.enDescanso && <span className="desc-band">Descanso {u.enDescanso.nombre}</span>}
                        {u.clases.map((s) => (
                          <span key={s.id} className="pchip" style={{ '--c': MATERIAS[s.materia].color, '--t': tinta(MATERIAS[s.materia].color) }}>
                            {GRADO[s.grado].corto} {MATERIAS[s.materia].corto}
                            {u.enDescanso && <small> → cancha</small>}
                          </span>
                        ))}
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

/* ── Sábana general (como en aSc) ────────────────────────────── */
export function Sabana({ impresion = false }) {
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
        {GRADOS.map((g) => (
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

export function VistaGeneral() {
  return (
    <section className="vista">
      <header className="vista-head">
        <div>
          <p className="kicker">Vista general</p>
          <h2>Sábana de primaria</h2>
          <p className="area">Las 8 lecciones de cada día por grado, igual que en aSc.</p>
        </div>
      </header>
      <div className="tabla-wrap"><Sabana /></div>
      <ul className="leyenda">
        {Object.entries(DOCENTES).map(([id, d]) => (
          <li key={id}>
            <span className="punto" style={{ background: d.color }} />
            <strong>{d.nombre}</strong>
            <span className="leyenda-m">{d.area}</span>
          </li>
        ))}
      </ul>
      <p className="nota-pie">
        Grupo {GRUPOS.A.nombre}: descanso {rango(FRANJA[GRUPOS.A.descanso])}. Grupo {GRUPOS.B.nombre}:
        descanso {rango(FRANJA[GRUPOS.B.descanso])}.
      </p>
    </section>
  )
}
