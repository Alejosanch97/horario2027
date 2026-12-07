import {
  HORARIO, MATERIAS, DOCENTES, GRADOS, DIAS, FRANJAS, GRUPOS, ESPACIOS, SECCIONES, RECURSOS,
} from '../data/horario.js'
import { MATERIALES } from '../data/materiales.js'

export const FRANJA = Object.fromEntries(FRANJAS.map((f) => [f.id, f]))
export const GRADO = Object.fromEntries(GRADOS.map((g) => [g.id, g]))
export const SECCION = Object.fromEntries(SECCIONES.map((s) => [s.id, s]))
const ordenGrado = (id) => GRADOS.findIndex((g) => g.id === id)

export const gradosDeSeccion = (sec) => GRADOS.filter((g) => g.seccion === sec)

export const grupoDe = (gradoId) =>
  Object.values(GRUPOS).find((g) => g.grados.includes(gradoId))

/** Inicio y fin de una franja para un grupo (la última de bachillerato dura 60 min). */
export const franjaDe = (grupo, fid) => ({ ...FRANJA[fid], fin: grupo?.fin?.[fid] || FRANJA[fid].fin })

/** Número del grado (1 … 11). */
export const numeroGrado = (gradoId) => GRADOS.findIndex((g) => g.id === gradoId) + 1

/** Cuaderno, libro y plataforma de una materia en un grado. */
export const materialesDe = (codigo, gradoId) => MATERIALES[codigo]?.(numeroGrado(gradoId)) || []

export const rango = (f) => `${f.inicio} – ${f.fin}`

/** Grupos en descanso / almuerzo en una franja. */
export const gruposEnDescanso = (fid) => Object.values(GRUPOS).filter((g) => g.descanso === fid)
export const gruposEnAlmuerzo = (fid) => Object.values(GRUPOS).filter((g) => g.almuerzo === fid)

/** Dónde se dicta una clase de patio según la franja. */
export const espacioPatio = (fid) =>
  gruposEnDescanso(fid).length ? ESPACIOS.cancha : 'Patio / cancha'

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
          seccion: g.seccion,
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

/** Secciones en las que trabaja un docente. */
export const seccionesDeDocente = (docenteId) =>
  SECCIONES.map((s) => s.id).filter((sec) => sesionesDeDocente(docenteId).some((x) => x.seccion === sec))

/* ── Filas para las tablas ───────────────────────────────────── */

/** Filas de un grado: lecciones, su descanso y su almuerzo. */
export function filasDeGrado(gradoId) {
  const grupo = grupoDe(gradoId)
  return FRANJAS.map((f0) => {
    const f = franjaDe(grupo, f0.id)
    if (f.id === grupo.almuerzo) return { franja: f, tipo: 'almuerzo' }
    if (f.id === grupo.descanso) return { franja: f, tipo: 'descanso' }
    const otros = gruposEnDescanso(f.id).filter((g) => g.seccion === grupo.seccion && g !== grupo)
    return {
      franja: f,
      tipo: 'clase',
      leccion: grupo.lecciones.indexOf(f.id) + 1,
      nota: otros.length ? `${otros.map((g) => g.nombre).join(', ')} en descanso` : null,
    }
  })
}

/** Qué le toca a un docente en una franja vacía: break, almuerzo o disponible. */
const _breaks = {}
/**
 * El ÚNICO break del día de un docente: el primer descanso (de una sección
 * en la que trabaja) en que está libre. Ahí acompaña el patio.
 */
export function breakDelDia(docenteId, dia) {
  const k = `${docenteId}|${dia}`
  if (k in _breaks) return _breaks[k]
  const secs = seccionesDeDocente(docenteId)
  const occ = new Set(sesionesDeDocente(docenteId).filter((s) => s.dia === dia).map((s) => s.franja))
  const f = FRANJAS.find((x) => !occ.has(x.id) && gruposEnDescanso(x.id).some((g) => secs.includes(g.seccion)))
  return (_breaks[k] = f ? f.id : null)
}

export function vacioDocente(docenteId, fid, dia) {
  const secs = seccionesDeDocente(docenteId)
  if (gruposEnAlmuerzo(fid).some((g) => secs.includes(g.seccion))) return 'almuerzo'
  if (breakDelDia(docenteId, dia) === fid) return 'break'
  return 'disponible'
}

/** Filas de un docente: todas las franjas reales del día. */
export function filasDeDocente(docenteId) {
  const secs = seccionesDeDocente(docenteId)
  const bach = secs.includes('bachillerato')
  const prim = secs.includes('primaria')
  return FRANJAS.map((f0) => {
    let f = f0
    if (f.id === 'f10' && bach) f = { ...f0, fin: prim ? '14:45 / 15:00' : '15:00' }
    const notas = [
      ...gruposEnDescanso(f.id).filter((g) => secs.includes(g.seccion)).map((g) => `Descanso ${g.nombre}`),
      ...gruposEnAlmuerzo(f.id).filter((g) => secs.includes(g.seccion)).map((g) => `Almuerzo ${SECCION[g.seccion].nombre.toLowerCase()}`),
    ]
    return { franja: f, tipo: 'clase', nota: [...new Set(notas)].join(' · ') || null }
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
  const grados = [...new Set(ss.map((s) => s.grado))].sort((a, b) => ordenGrado(a) - ordenGrado(b))
  const ocupadas = new Set(ss.map((s) => `${s.dia}|${s.franja}`))
  const cuenta = { break: 0, disponible: 0, almuerzo: 0 }
  for (const d of DIAS) for (const f of FRANJAS) {
    if (ocupadas.has(`${d.id}|${f.id}`)) continue
    cuenta[vacioDocente(id, f.id, d.id)]++
  }
  const enSalon = titular.filter((x) => desplazadas().has(x.id)).length
  return {
    titular: titular.length, apoyo: apoyo.length, grados, enSalon,
    breaks: cuenta.break, disponibles: cuenta.disponible, secciones: seccionesDeDocente(id),
  }
}

/** Días en que un docente no tiene ninguna franja de almuerzo libre. */
export function sinAlmuerzo() {
  const out = []
  for (const id of Object.keys(DOCENTES)) {
    const occ = new Set(sesionesDeDocente(id).map((s) => `${s.dia}|${s.franja}`))
    for (const d of DIAS) {
      const ok = FRANJAS.some((f) => !occ.has(`${d.id}|${f.id}`) && vacioDocente(id, f.id, d.id) === 'almuerzo')
      if (!ok) out.push({ docente: id, dia: d.id })
    }
  }
  return out
}

/** Materias de un grado, con horas semanales. */
export function materiasDeGrado(gradoId) {
  const cuenta = {}
  for (const s of sesionesDeGrado(gradoId)) cuenta[s.materia] = (cuenta[s.materia] || 0) + 1
  return Object.entries(cuenta).map(([codigo, horas]) => ({ codigo, horas, ...MATERIAS[codigo] }))
}

/** Cruces: un docente titular en dos lugares a la vez (también entre secciones). */
export function cruces() {
  const mapa = {}
  for (const s of SESIONES.filter((x) => x.rol === 'titular')) {
    ;(mapa[`${s.docente}|${s.dia}|${s.franja}`] ??= []).push(s)
  }
  return Object.values(mapa).filter((l) => l.length > 1)
}

/* ── Espacios con horario (sala de sistemas, tablets) ───────── */

/**
 * Uso de un espacio: celda[dia][franja] = { en, fuera, choque }
 *  · en     → clases que usan el espacio
 *  · fuera  → clases que pierden el espacio por prioridad y se dictan en su salón
 *  · choque → dos o más clases con el mismo derecho al espacio
 */
export function usoRecurso(id) {
  const r = RECURSOS[id]
  const ss = SESIONES.filter((s) => s.rol === 'titular' && r.materias.includes(s.materia))
  const idx = {}
  for (const s of ss) {
    idx[s.dia] ??= {}
    ;(idx[s.dia][s.franja] ??= []).push(s)
  }
  const out = {}
  let usos = 0, desplazadas = 0, choques = 0
  for (const d of DIAS) {
    out[d.id] = {}
    for (const f of FRANJAS) {
      const lista = (idx[d.id]?.[f.id] || []).sort((a, b) => ordenGrado(a.grado) - ordenGrado(b.grado))
      if (!lista.length) continue
      const pri = lista.filter((s) => r.prioridad.includes(s.materia))
      const en = pri.length ? pri : lista
      const fuera = pri.length ? lista.filter((s) => !pri.includes(s)) : []
      const choque = en.length > 1
      out[d.id][f.id] = { en, fuera, choque }
      usos++
      desplazadas += fuera.length
      if (choque) choques++
    }
  }
  return { celdas: out, usos, desplazadas, choques, libres: DIAS.length * FRANJAS.length - usos }
}

let _desp = null
/** Clases que pierden su espacio (p. ej. la sala) y se dictan en el salón. */
export function desplazadas() {
  if (_desp) return _desp
  _desp = new Set()
  for (const id of Object.keys(RECURSOS)) {
    const u = usoRecurso(id)
    for (const dia of Object.values(u.celdas)) for (const c of Object.values(dia)) c.fuera.forEach((x) => _desp.add(x.id))
  }
  return _desp
}

/** Filas del horario de un espacio (todo el colegio). */
export function filasDeRecurso() {
  return FRANJAS.map((f0) => {
    const f = f0.id === 'f10' ? { ...f0, fin: '14:45 / 15:00' } : f0
    const notas = [
      ...gruposEnDescanso(f.id).map((g) => `Descanso ${g.nombre}`),
      ...gruposEnAlmuerzo(f.id).slice(0, 1).map((g) => `Almuerzo ${SECCION[g.seccion].nombre.toLowerCase()}`),
    ]
    return { franja: f, tipo: 'clase', nota: notas.join(' · ') || null }
  })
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

/** Uso de patios por día y franja (patio principal + cancha, todo el colegio). */
export function usoPatios() {
  const patio = SESIONES.filter((s) => s.rol === 'titular' && MATERIAS[s.materia].patio)
  const out = {}
  for (const d of DIAS) {
    out[d.id] = {}
    for (const f of FRANJAS) {
      const enDescanso = gruposEnDescanso(f.id)
      const clases = patio
        .filter((s) => s.dia === d.id && s.franja === f.id)
        .sort((a, b) => ordenGrado(a.grado) - ordenGrado(b.grado))
      const capacidad = enDescanso.length ? 1 : 2
      out[d.id][f.id] = { enDescanso, clases, capacidad, excedido: clases.length > capacidad }
    }
  }
  return out
}

/** Une lecciones seguidas de la misma materia (bloques dobles). */
export function bloques(filas, celdas, claveDe) {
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
