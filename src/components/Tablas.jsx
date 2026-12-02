import { DIAS, MATERIAS, DOCENTES, GRUPOS } from '../data/horario.js'
import {
  filasDeGrado, filasDeDocente, sesionesDeGrado, sesionesDeDocente,
  indexar, bloques, tinta, grupoDe, grupoEnDescanso, espacioPatio, GRADO,
} from '../lib/horario.js'

const PatioIcono = () => (
  <svg viewBox="0 0 16 16" width="11" height="11" aria-hidden="true">
    <rect x="1.5" y="3" width="13" height="10" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
    <line x1="8" y1="3" x2="8" y2="13" stroke="currentColor" strokeWidth="1.2" />
    <circle cx="8" cy="8" r="2" fill="none" stroke="currentColor" strokeWidth="1.2" />
  </svg>
)

function Hora({ fila, extra }) {
  const f = fila.franja
  return (
    <th scope="row" className="hora">
      {fila.leccion ? <span className="hora-n">{fila.leccion}</span> : null}
      <span className="hora-t">{f.inicio}</span>
      <span className="hora-f">{f.fin}</span>
      {extra}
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

/* ── Horario de un grado ─────────────────────────────────────── */
export function HorarioGrado({ gradoId }) {
  const filas = filasDeGrado(gradoId)
  const idx = indexar(sesionesDeGrado(gradoId))
  const grupo = grupoDe(gradoId)
  const otro = Object.values(GRUPOS).find((g) => g !== grupo)
  const spans = Object.fromEntries(
    DIAS.map((d) => [
      d.id,
      bloques(filas, (f) => idx[d.id]?.[f.franja.id]?.[0], (s) => s.materia),
    ]),
  )

  return (
    <table className="horario">
      <Cabecera />
      <tbody>
        {filas.map((fila, i) => {
          if (fila.tipo === 'descanso')
            return <FilaPausa key={i} fila={fila} texto="Descanso" sub="Patio principal" />
          if (fila.tipo === 'almuerzo')
            return <FilaPausa key={i} fila={fila} texto="Almuerzo" />
          const descansaOtro = grupoEnDescanso(fila.franja.id) === otro
          return (
            <tr key={i} className={descansaOtro ? 'otro-descansa' : ''}>
              <Hora
                fila={fila}
                extra={descansaOtro ? <span className="hora-nota">{otro.nombre} en descanso</span> : null}
              />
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
                      {m.patio && (
                        <span className="clase-tag">
                          <PatioIcono /> {espacioPatio(fila.franja.id)}
                        </span>
                      )}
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

/* ── Horario de un docente ──────────────────────────────────── */
export function HorarioDocente({ docenteId }) {
  const filas = filasDeDocente()
  const idx = indexar(sesionesDeDocente(docenteId))
  const color = DOCENTES[docenteId].color
  const spans = Object.fromEntries(
    DIAS.map((d) => [
      d.id,
      bloques(filas, (f) => idx[d.id]?.[f.franja.id]?.[0], (s) => `${s.grado}|${s.materia}|${s.rol}`),
    ]),
  )

  return (
    <table className="horario horario-docente" style={{ '--dc': color }}>
      <Cabecera />
      <tbody>
        {filas.map((fila, i) => {
          if (fila.tipo === 'almuerzo') return <FilaPausa key={i} fila={fila} texto="Almuerzo" />
          return (
            <tr key={i} className={fila.nota ? 'otro-descansa' : ''}>
              <Hora fila={fila} extra={fila.nota ? <span className="hora-nota">{fila.nota}</span> : null} />
              {DIAS.map((d) => {
                const sp = spans[d.id][i]
                if (sp.skip) return null
                const s = idx[d.id]?.[fila.franja.id]?.[0]
                if (!s)
                  return fila.nota ? (
                    <td key={d.id} className="break"><span>Break</span></td>
                  ) : (
                    <td key={d.id} className="libre"><span>Hora disponible</span></td>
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
                      {m.patio && (
                        <span className="clase-tag">
                          <PatioIcono /> {espacioPatio(fila.franja.id)}
                        </span>
                      )}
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
