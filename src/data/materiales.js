// ─────────────────────────────────────────────────────────────
//  MATERIALES POR MATERIA (cuaderno, libro, plataforma)
//  Sale debajo de cada materia en el horario de grado y en la
//  hoja impresa para las familias.
//
//  Cada material es { tipo, texto }:
//    tipo: 'cuaderno' | 'libro' | 'plataforma' | 'otro'
//  La función recibe n = número del grado (1 … 11).
// ─────────────────────────────────────────────────────────────

const cuaderno = (texto) => ({ tipo: 'cuaderno', texto })
const libro = (texto) => ({ tipo: 'libro', texto })
const plataforma = (texto) => ({ tipo: 'plataforma', texto })
const otro = (texto) => ({ tipo: 'otro', texto })

// Fly Higher 2.0 de bachillerato según el grado
const FLY_SEC = { 6: 'A1+', 7: 'A2', 8: 'B1', 9: 'B1+', 10: 'B2', 11: 'C1' }

export const MATERIALES = {
  // ── Primaria ──
  MATH: (n) => [cuaderno('Cuaderno cuadriculado de 100 hojas'), libro(`Prime Math ${n + 1}`)],
  MATEMATICAS: (n) => [cuaderno('Mismo cuaderno de Math'), libro(`Prime Math ${n + 1}`)],
  GEOMET: (n) => [cuaderno('Cuaderno cuadriculado de 50 hojas'), libro(`Prime Math ${n + 1}`)],
  STATS: (n) => [cuaderno('Cuaderno cuadriculado de 50 hojas'), libro(`Prime Math ${n + 1}`)],
  LENGUA: (n) => [cuaderno('Cuaderno rayado de 100 hojas'), libro(`Lenguaje ${n} UNOi`)],
  PE: () => [cuaderno('Mismo cuaderno de Lengua Castellana')],
  COMPRE: () => [plataforma('Plataforma Progrentis')],
  SCIENCE: (n) => [cuaderno('Cuaderno rayado de 100 hojas'), libro(`Science Adventure ${n}`)],
  S: () => [cuaderno('Cuaderno rayado de 50 hojas')],
  S_HEALTH: () => [cuaderno('Mismo cuaderno de Neurobilingual Learning')],
  FISICO: (n) => [cuaderno('Cuaderno cuadriculado de 50 hojas'), libro(`Science Adventure ${n}`)],
  ENGLISH_C: (n) => [cuaderno('Cuaderno rayado de 100 hojas'), libro(`Fly Higher Primary SB ${n}`), plataforma('plataforma')],
  WRITING_C: () => [cuaderno('Mismo cuaderno de English')],
  WRITING_G: () => [cuaderno('Mismo cuaderno de English')],
  ENGLISH_G: (n) => [cuaderno('Cuaderno rayado de 100 hojas'), libro(`Fly Higher Primary SB ${n}`), plataforma('plataforma')],
  HEALTH: () => [cuaderno('Cuaderno rayado de 50 hojas')],
  R_C: () => [plataforma('Plataforma de English (Richmond)')],
  R_G: () => [plataforma('Plataforma de English (Richmond)')],
  TEC: (n) => [libro(`Bitácora ${n}`), plataforma('plataforma')],
  MUSICA: () => [otro('Una flauta dulce')],
  YOGA: () => [otro('Actividad física')],
  EDUFISI: () => [otro('Actividad física')],
  CN: () => [cuaderno('Cuaderno cuadriculado de 100 hojas')],
  EAR: () => [cuaderno('Cuaderno rayado de 100 hojas (mitad Religión)')],
  SOCIAL: (n) => [cuaderno('Cuaderno rayado de 100 hojas'), libro(`Go Social ${n}`)],
  H_D: () => [libro('Cartilla Garden'), cuaderno('Cuaderno cuadriculado de 50 hojas (el del año pasado)')],
  H_M: () => [libro('Cartilla Garden'), cuaderno('Cuaderno cuadriculado de 50 hojas (el del año pasado)')],

  // ── Bachillerato ──
  B_SOC: () => [cuaderno('Cuaderno rayado de 100 hojas')],
  B_CPOL: () => [cuaderno('Mismo cuaderno de Sociales')],
  B_MAT: () => [cuaderno('Cuaderno cuadriculado de 100 hojas')],
  B_GEOM: () => [cuaderno('Cuaderno cuadriculado de 50 hojas')],
  B_ESTAD: () => [cuaderno('Cuaderno cuadriculado de 50 hojas')],
  B_LENG: () => [cuaderno('Cuaderno rayado de 100 hojas')],
  B_PE: () => [cuaderno('Mismo cuaderno de Lengua Castellana')],
  B_FILO: () => [cuaderno('Cuaderno rayado de 100 hojas')],
  B_PROG: () => [plataforma('Plataforma Progrentis')],
  B_QUIM: () => [cuaderno('Cuaderno cuadriculado de 100 hojas')],
  B_FIS: () => [cuaderno('Cuaderno cuadriculado de 100 hojas')],
  B_BIO: () => [cuaderno('Cuaderno cuadriculado de 100 hojas')],
  B_SCI: (n) => (n === 11 ? [] : [cuaderno('Cuaderno cuadriculado de 50 hojas')]),
  B_ROB: () => [plataforma('Santillana Robotics Program')],
  B_DH: (n) => [
    ...(n === 11 ? [cuaderno('Cuaderno cuadriculado de 100 hojas')] : []),
    plataforma('Programa Digital House Santillana'),
  ],
  B_ING_M: (n) => [
    cuaderno(n === 10 ? 'Cuaderno cuadriculado de 100 hojas' : 'Cuaderno rayado de 100 hojas'),
    libro(`Fly Higher 2.0 ${FLY_SEC[n]} Secondary SB`),
    plataforma('And I Read (plan lector)'),
  ],
  B_ING_G: (n) => [
    cuaderno('Cuaderno rayado de 100 hojas'),
    libro(`Fly Higher 2.0 ${FLY_SEC[n]} Secondary SB`),
    plataforma('And I Read (plan lector)'),
  ],
  // Exam Preparation usa lo mismo de English
  B_EP: (n) => MATERIALES.B_ING_M(n),
  B_WRIT_M: () => [cuaderno('Mismo cuaderno de English')],
  B_WRIT_G: () => [cuaderno('Mismo cuaderno de English')],
  B_R_M: () => [plataforma('Plataforma de English (Richmond)')],
  B_R_LA: () => [plataforma('Plataforma de English (Richmond)')],
  B_FIN: () => [plataforma('Plataforma FinFluent')],
  B_MUS: () => [cuaderno('Cuaderno rayado de 50 hojas (el del año pasado)')],
  B_SS: (n) => [
    cuaderno(n === 10 ? 'Cuaderno cuadriculado de 100 hojas' : n === 11 ? 'Cuaderno rayado de 100 hojas' : 'Cuaderno cuadriculado de 50 hojas'),
  ],
  B_GARDEN: (n) => [
    libro('Cartilla Garden'),
    cuaderno(n >= 10 ? 'Cuaderno cuadriculado de 100 hojas (el del año pasado)' : 'Cuaderno cuadriculado de 50 hojas (el del año pasado)'),
  ],
  B_DANZ: () => [],
  B_EF: () => [otro('Actividad física')],
}

// Notas al pie de la hoja impresa, por sección
export const NOTAS = {
  primaria: 'Las asignaturas de Math y Matemáticas comparten el mismo cuaderno (mitad y mitad).',
  bachillerato: '',
}
