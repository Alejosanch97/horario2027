import { DIAS, MATERIAS, DOCENTES, RECURSOS } from '../data/horario.js'
import {
  filasDeGrado, filasDeDocente, filasDeRecurso, sesionesDeGrado, sesionesDeDocente, vacioDocente,
  usoRecurso, desplazadas, materialesDe, indexar, bloques, tinta, espacioPatio, GRADO,
} from '../lib/horario.js'

const PatioIcono = () => (
  <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
    <rect x="1.5" y="3" width="13" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <line x1="8" y1="3" x2="8" y2="13" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="8" cy="8" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
)

function Hora({ fila }) {
  const f = fila.franja
  return (
    <th scope="row" className="hora">
      {fila.leccion ? <span className="hora-n">{fila.leccion}</span> : null}
      <span className="hora-t">{f.inicio}</span>
      <span className="hora-f">{f.fin}</span>
      {fila.nota && <span className="hora-nota">{fila.nota}</span>}
    </th>
  )
}

function Cabecera() {
  return (
    <thead>
      <tr>
        <th className="esquina" />
        {DIAS.map((d) => (
          <th key={d.id} scope="col">
            <span className="dia-l">{d.nombre}</span>
            <span className="dia-s">{d.corto}</span>
          </th>
        ))}
      </tr>
    </thead>
  )
}

function FilaPausa({ fila, texto, sub }) {
  return (
    <tr className={`pausa pausa-${fila.tipo}`}>
      <Hora fila={fila} />
      <td colSpan={DIAS.length}>
        <span className="pausa-t">{texto}</span>
        {sub && <span className="pausa-s">{sub}</span>}
      </td>
    </tr>
  )
}

const Tag = ({ fid }) => (
  <span className="clase-tag"><PatioIcono /> {espacioPatio(fid)}</span>
)

/** Cuaderno · libro · plataforma debajo de la materia (vista de grado) */
export function Materiales({ codigo, gradoId }) {
  const lista = materialesDe(codigo, gradoId)
  if (!lista.length) return null
  return (
    <span className="clase-mat">
      {lista.map((m, i) => (
        <span key={i} className={`mat mat-${m.tipo}`}>{m.texto}</span>
      ))}
    </span>
  )
}

const TagSalon = () => (
  <span className="clase-tag tag-salon">En el salón</span>
)

/* ── Horario de un grado ─────────────────────────────────────── */
export function HorarioGrado({ gradoId }) {
  const filas = filasDeGrado(gradoId)
  const idx = indexar(sesionesDeGrado(gradoId))
  const spans = Object.fromEntries(
    DIAS.map((d) => [d.id, bloques(filas, (f) => idx[d.id]?.[f.franja.id]?.[0], (s) => s.materia + (desplazadas().has(s.id) ? '|salon' : ''))]),
  )

  return (
    <table className="horario">
      <Cabecera />
      <tbody>
        {filas.map((fila, i) => {
          if (fila.tipo === 'descanso')
            return <FilaPausa key={i} fila={fila} texto="Descanso" sub="Patio principal" />
          if (fila.tipo === 'almuerzo') return <FilaPausa key={i} fila={fila} texto="Almuerzo" />
          return (
            <tr key={i} className={fila.nota ? 'otro-descansa' : ''}>
              <Hora fila={fila} />
              {DIAS.map((d) => {
                const sp = spans[d.id][i]
                if (sp.skip) return null
                const s = idx[d.id]?.[fila.franja.id]?.[0]
                if (!s) return <td key={d.id} className="vacia" />
                const m = MATERIAS[s.materia]
                return (
                  <td key={d.id} rowSpan={sp.span}>
                    <div className="clase" style={{ '--c': m.color, '--t': tinta(m.color) }}>
                      <span className="clase-m">{m.corto}</span>
                      <Materiales codigo={s.materia} gradoId={gradoId} />
                      {m.patio && <Tag fid={fila.franja.id} />}
                      {desplazadas().has(s.id) && <TagSalon />}
                      {sp.span > 1 && <span className="clase-x">×{sp.span}</span>}
                    </div>
                  </td>
                )
              })}
            </tr>
          )
        })}
      </tbody>
    </table>
  )
}

const VACIO = {
  break: { cls: 'break', txt: 'Break' },
  almuerzo: { cls: 'almuerzo-doc', txt: 'Almuerzo' },
  disponible: { cls: 'libre', txt: 'Hora disponible' },
}

/* ── Horario de un docente ──────────────────────────────────── */
export function HorarioDocente({ docenteId }) {
  const filas = filasDeDocente(docenteId)
  const idx = indexar(sesionesDeDocente(docenteId))
  const spans = Object.fromEntries(
    DIAS.map((d) => [
      d.id,
      bloques(filas, (f) => idx[d.id]?.[f.franja.id]?.[0], (s) => `${s.grado}|${s.materia}|${s.rol}|${desplazadas().has(s.id)}`),
    ]),
  )

  return (
    <table className="horario horario-docente" style={{ '--dc': DOCENTES[docenteId].color }}>
      <Cabecera />
      <tbody>
        {filas.map((fila, i) => (
          <tr key={i} className={fila.nota ? 'otro-descansa' : ''}>
            <Hora fila={fila} />
            {DIAS.map((d) => {
              const sp = spans[d.id][i]
              if (sp.skip) return null
              const s = idx[d.id]?.[fila.franja.id]?.[0]
              if (!s) {
                const v = VACIO[vacioDocente(docenteId, fila.franja.id, d.id)]
                return <td key={d.id} className={v.cls}><span>{v.txt}</span></td>
              }
              const titulares = (idx[d.id]?.[fila.franja.id] || []).filter((x) => x.rol === 'titular')
              if (titulares.length > 1)
                return (
                  <td key={d.id}>
                    <div className="clase cruce">
                      <span className="cruce-t">Cruce</span>
                      {titulares.map((x) => (
                        <span key={x.id} className="clase-d">{GRADO[x.grado].corto} {MATERIAS[x.materia].corto}</span>
                      ))}
                    </div>
                  </td>
                )
              const m = MATERIAS[s.materia]
              const apoyo = s.rol === 'apoyo'
              return (
                <td key={d.id} rowSpan={sp.span}>
                  <div
                    className={`clase clase-doc${apoyo ? ' es-apoyo' : ''}`}
                    style={{ '--c': m.color, '--t': tinta(m.color) }}
                  >
                    <span className="clase-g">{GRADO[s.grado].corto}</span>
                    <span className="clase-m">{m.corto}</span>
                    {apoyo && <span className="clase-d">Apoyo a {DOCENTES[s.titular].nombre}</span>}
                    {m.patio && <Tag fid={fila.franja.id} />}
                    {desplazadas().has(s.id) && <TagSalon />}
                    {sp.span > 1 && <span className="clase-x">×{sp.span}</span>}
                  </div>
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

/* ── Horario de un espacio (sala de sistemas, tablets) ───────── */
export function HorarioRecurso({ recursoId }) {
  const filas = filasDeRecurso()
  const { celdas } = usoRecurso(recursoId)
  const clave = (c) => (c ? c.en.map((x) => `${x.grado}|${x.materia}`).join(',') + '/' + c.fuera.length : null)
  const spans = Object.fromEntries(
    DIAS.map((d) => [
      d.id,
      bloques(filas, (f) => celdas[d.id]?.[f.franja.id], (c) => (c.fuera.length || c.choque ? c : clave(c))),
    ]),
  )

  return (
    <table className="horario horario-docente horario-recurso" style={{ '--dc': RECURSOS[recursoId].color }}>
      <Cabecera />
      <tbody>
        {filas.map((fila, i) => (
          <tr key={i} className={fila.nota ? 'otro-descansa' : ''}>
            <Hora fila={fila} />
            {DIAS.map((d) => {
              const sp = spans[d.id][i]
              if (sp.skip) return null
              const c = celdas[d.id]?.[fila.franja.id]
              if (!c) return <td key={d.id} className="libre"><span>Libre</span></td>
              const m = MATERIAS[c.en[0].materia]
              const estilo = c.choque ? {} : { '--c': m.color, '--t': tinta(m.color) }
              return (
                <td key={d.id} rowSpan={sp.span}>
                  <div className={`clase clase-doc${c.choque ? ' cruce' : ''}`} style={estilo}>
                    {c.choque && <span className="cruce-t">Choque</span>}
                    {c.en.map((x) => (
                      <span key={x.id} className="rec-linea">
                        <span className="clase-g">{GRADO[x.grado].corto}</span>{' '}
                        <span className="clase-m">{MATERIAS[x.materia].corto}</span>
                        <span className="clase-d"> · {DOCENTES[x.docente].nombre}</span>
                      </span>
                    ))}
                    {c.fuera.map((x) => (
                      <span key={x.id} className="rec-fuera">
                        ↳ {GRADO[x.grado].corto} {MATERIAS[x.materia].corto} en su salón
                      </span>
                    ))}
                    {sp.span > 1 && <span className="clase-x">×{sp.span}</span>}
                  </div>
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}
