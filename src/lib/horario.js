import {
  HORARIO, MATERIAS, DOCENTES, GRADOS, DIAS, FRANJAS, GRUPOS, ESPACIOS,
} from '../data/horario.js'

export const FRANJA = Object.fromEntries(FRANJAS.map((f) => [f.id, f]))
export const GRADO = Object.fromEntries(GRADOS.map((g) => [g.id, g]))

export const grupoDe = (gradoId) =>
  GRUPOS.A.grados.includes(gradoId) ? GRUPOS.A : GRUPOS.B

/** ¿Qué grupo está en descanso en esta franja? */
export const grupoEnDescanso = (franjaId) =>
  Object.values(GRUPOS).find((g) => g.descanso === franjaId) || null

/** Dónde se dicta una clase de patio según la franja. */
export const espacioPatio = (franjaId) =>
  grupoEnDescanso(franjaId) ? ESPACIOS.cancha : 'Patio / cancha'

/* ── Sesiones: una fila por (grado, día, lección) ────────────── */
function construirSesiones() {
  const base = []
  for (const g of GRADOS) {
    const grupo = grupoDe(g.id)
    for (const d of DIAS) {
      const lista = HORARIO[g.id]?.[d.id] || []
      lista.forEach((codigo, i) => {
        const m = MATERIAS[codigo]
        if (!m) throw new Error(`Materia desconocida "${codigo}" en ${g.id}/${d.id}`)
        base.push({
          id: `${g.id}-${d.id}-${i + 1}`,
          grado: g.id,
          dia: d.id,
          leccion: i + 1,
          franja: grupo.lecciones[i],
          materia: codigo,
          docente: m.docente,
          rol: 'titular',
          apoyo: null,
        })
      })
    }
  }

  // Docentes de apoyo: entran solo si están libres en esa franja.
  const ocupado = new Set(base.map((s) => `${s.docente}|${s.dia}|${s.franja}`))
  const apoyos = []
  for (const s of base) {
    const quien = MATERIAS[s.materia].apoyo
    if (!quien) continue
    const clave = `${quien}|${s.dia}|${s.franja}`
    if (ocupado.has(clave)) continue
    s.apoyo = quien
    ocupado.add(clave)
    apoyos.push({ ...s, id: `${s.id}-apoyo`, docente: quien, rol: 'apoyo', titular: s.docente })
  }
  return [...base, ...apoyos]
}

export const SESIONES = construirSesiones()

export const sesionesDeGrado = (gradoId) =>
  SESIONES.filter((s) => s.grado === gradoId && s.rol === 'titular')

export const sesionesDeDocente = (docenteId) =>
  SESIONES.filter((s) => s.docente === docenteId)

/* ── Filas para las tablas ───────────────────────────────────── */

/** Filas de un grado: lecciones, su descanso y el almuerzo. */
export function filasDeGrado(gradoId) {
  const grupo = grupoDe(gradoId)
  return FRANJAS.map((f) => {
    if (f.almuerzo) return { franja: f, tipo: 'almuerzo' }
    if (f.id === grupo.descanso) return { franja: f, tipo: 'descanso' }
    return { franja: f, tipo: 'clase', leccion: grupo.lecciones.indexOf(f.id) + 1 }
  })
}

/** Filas de un docente: todas las franjas reales del día. */
export function filasDeDocente() {
  return FRANJAS.map((f) => {
    if (f.almuerzo) return { franja: f, tipo: 'almuerzo' }
    const g = grupoEnDescanso(f.id)
    return { franja: f, tipo: 'clase', nota: g ? `Descanso ${g.nombre}` : null }
  })
}

/** Índice rápido: celda[dia][franja] → sesiones */
export function indexar(sesiones) {
  const idx = {}
  for (const s of sesiones) {
    idx[s.dia] ??= {}
    ;(idx[s.dia][s.franja] ??= []).push(s)
  }
  return idx
}

/* ── Resúmenes ──────────────────────────────────────────────── */

export function resumenDocente(id) {
  const ss = sesionesDeDocente(id)
  const titular = ss.filter((s) => s.rol === 'titular')
  const apoyo = ss.filter((s) => s.rol === 'apoyo')
  const grados = [...new Set(ss.map((s) => s.grado))].sort(
    (a, b) => GRADOS.findIndex((g) => g.id === a) - GRADOS.findIndex((g) => g.id === b),
  )
  const ocupadas = new Set(ss.map((s) => `${s.dia}|${s.franja}`))
  let breaks = 0
  let disponibles = 0
  for (const d of DIAS) for (const f of FRANJAS) {
    if (f.almuerzo || ocupadas.has(`${d.id}|${f.id}`)) continue
    if (grupoEnDescanso(f.id)) breaks++
    else disponibles++
  }
  return { titular: titular.length, apoyo: apoyo.length, grados, breaks, disponibles }
}

/** Materias y docentes de un grado, con horas semanales. */
export function materiasDeGrado(gradoId) {
  const cuenta = {}
  for (const s of sesionesDeGrado(gradoId)) cuenta[s.materia] = (cuenta[s.materia] || 0) + 1
  return Object.entries(cuenta)
    .map(([codigo, horas]) => ({ codigo, horas, ...MATERIAS[codigo] }))
    .sort((a, b) => DOCENTES[a.docente].nombre.localeCompare(DOCENTES[b.docente].nombre) || b.horas - a.horas)
}

/** Cruces: un docente titular en dos lugares a la vez. */
export function cruces() {
  const mapa = {}
  for (const s of SESIONES.filter((x) => x.rol === 'titular')) {
    ;(mapa[`${s.docente}|${s.dia}|${s.franja}`] ??= []).push(s)
  }
  return Object.values(mapa).filter((l) => l.length > 1)
}

/** Clases físicas seguidas (Ed. Física + Disciplina Físico Mental) el mismo día. */
export function fisicasSeguidas() {
  const out = []
  for (const g of GRADOS) for (const d of DIAS) {
    const l = HORARIO[g.id][d.id]
    for (let i = 1; i < l.length; i++) {
      if (MATERIAS[l[i]].fisica && MATERIAS[l[i - 1]].fisica)
        out.push({ grado: g.id, dia: d.id, lecciones: [i, i + 1], materias: [l[i - 1], l[i]] })
    }
  }
  return out
}

/** Uso de patios por día y franja. */
export function usoPatios() {
  const patio = SESIONES.filter((s) => s.rol === 'titular' && MATERIAS[s.materia].patio)
  const out = {}
  for (const d of DIAS) {
    out[d.id] = {}
    for (const f of FRANJAS) {
      if (f.almuerzo) continue
      const enDescanso = grupoEnDescanso(f.id)
      const clases = patio.filter((s) => s.dia === d.id && s.franja === f.id)
      const capacidad = enDescanso ? 1 : 2
      out[d.id][f.id] = { enDescanso, clases, capacidad, excedido: clases.length > capacidad }
    }
  }
  return out
}

/** Une lecciones seguidas de la misma materia (bloques dobles). */
export function bloques(filas, celdas, claveDe) {
  // celdas: (fila) => sesión | null ; devuelve [{span, skip}]
  const res = filas.map(() => ({ span: 1, skip: false }))
  for (let i = 0; i < filas.length; i++) {
    if (res[i].skip || filas[i].tipo !== 'clase') continue
    const a = celdas(filas[i])
    if (!a) continue
    let j = i + 1
    while (j < filas.length && filas[j].tipo === 'clase') {
      const b = celdas(filas[j])
      if (!b || claveDe(b) !== claveDe(a)) break
      res[j].skip = true
      j++
    }
    res[i].span = j - i
  }
  return res
}

/** Color de texto legible sobre un fondo. */
export function tinta(hex) {
  const n = parseInt(hex.slice(1), 16)
  const [r, g, b] = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  })
  const L = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return L > 0.36 ? '#1B1F2A' : '#FFFDF8'
}

export const rango = (f) => `${f.inicio} – ${f.fin}`
