// ─────────────────────────────────────────────────────────────
//  DATOS DEL HORARIO DE PRIMARIA 2027
//  Todo lo que se edita a mano vive en este archivo.
// ─────────────────────────────────────────────────────────────

export const ESCUELA = {
  nombre: 'Colegio Bilingüe Integral CREAR',
  seccion: 'Primaria',
  anio: 2027,
}

export const DIAS = [
  { id: 'lunes', nombre: 'Lunes', corto: 'Lun' },
  { id: 'martes', nombre: 'Martes', corto: 'Mar' },
  { id: 'miercoles', nombre: 'Miércoles', corto: 'Mié' },
  { id: 'jueves', nombre: 'Jueves', corto: 'Jue' },
  { id: 'viernes', nombre: 'Viernes', corto: 'Vie' },
]

export const GRADOS = [
  { id: 'primero', nombre: 'Primero', corto: '1°' },
  { id: 'segundo', nombre: 'Segundo', corto: '2°' },
  { id: 'tercero', nombre: 'Tercero', corto: '3°' },
  { id: 'cuarto', nombre: 'Cuarto', corto: '4°' },
  { id: 'quinto', nombre: 'Quinto', corto: '5°' },
]

// Franjas reales del día (las mismas del timbre en aSc).
export const FRANJAS = [
  { id: 't1', inicio: '7:15', fin: '8:00' },
  { id: 't2', inicio: '8:00', fin: '8:45' },
  { id: 't3', inicio: '8:45', fin: '9:30' },
  { id: 't4', inicio: '9:30', fin: '10:15' },
  { id: 't5', inicio: '10:15', fin: '11:00' },
  { id: 't6', inicio: '11:00', fin: '11:45' },
  { id: 'alm', inicio: '11:45', fin: '12:30', almuerzo: true },
  { id: 't7', inicio: '12:30', fin: '13:15' },
  { id: 't8', inicio: '13:15', fin: '14:00' },
  { id: 't9', inicio: '14:00', fin: '14:45' },
]

// Dos grupos de descanso:
//  · 1° a 3° descansan de 8:00 a 8:45  → su 2ª hora pasa a 8:45
//  · 4° y 5° descansan de 8:45 a 9:30  → su 2ª hora es 8:00
// "lecciones" dice en qué franja cae la lección 1, 2, 3 … 8 de cada grupo.
export const GRUPOS = {
  A: {
    id: 'A',
    nombre: '1° a 3°',
    grados: ['primero', 'segundo', 'tercero'],
    descanso: 't2',
    lecciones: ['t1', 't3', 't4', 't5', 't6', 't7', 't8', 't9'],
  },
  B: {
    id: 'B',
    nombre: '4° y 5°',
    grados: ['cuarto', 'quinto'],
    descanso: 't3',
    lecciones: ['t1', 't2', 't4', 't5', 't6', 't7', 't8', 't9'],
  },
}

// Mientras un grupo descansa en el PATIO PRINCIPAL, las clases que
// necesitan patio (patio: true) se van a la CANCHA.
export const ESPACIOS = {
  principal: 'Patio principal',
  cancha: 'Cancha',
}

export const DOCENTES = {
  lina: { nombre: 'Lina', area: 'Math · Matemáticas · Geometría · Statistics', color: '#D9443A' },
  stefany: { nombre: 'Stefany', area: 'Lengua Castellana · Producción Escrita · Progrentis', color: '#1F8378' },
  danna: { nombre: 'Danna', area: 'Science · Skills', color: '#2F55C4' },
  juanpablo: { nombre: 'Juan Pablo', area: 'Physical Chemistry', color: '#8C82D9' },
  carolina: { nombre: 'Carolina', area: 'English 1°–3° · Health and Nutrition · Richmond Platform', color: '#EC8B33' },
  arnold: { nombre: 'Arnold', area: 'Tecnología', color: '#3E8B3E' },
  victor: { nombre: 'Víctor', area: 'Danzas · Artes', color: '#55B9E6' },
  andres: { nombre: 'Andrés', area: 'Música · apoyo en Artes', color: '#A8C63B' },
  diego: { nombre: 'Diego', area: 'Educación Física · Disciplina Físico Mental', color: '#F2A7C3' },
  greise: { nombre: 'Greise', area: 'English 4°–5° · Richmond Platform', color: '#C8378F' },
  mayra: { nombre: 'Mayra', area: 'Ciencias Naturales', color: '#E9C53A' },
  duvan: { nombre: 'Duván', area: 'Social Studies · Ethics and Religion · Garden', color: '#64368F' },
  mariana: { nombre: 'Mariana', area: 'Garden (4° y 5°)', color: '#8C5A3C' },
}

// corto  = lo que se ve en la celda
// color  = lo toma del docente (cada docente tiene un color único)
// patio  = necesita patio (Ed. Física, Disciplina Físico Mental, Danzas)
// fisica = no pueden quedar seguidas el mismo día (Ed. Física y Disciplina Físico Mental)
// apoyo  = docente que acompaña cuando está libre
export const MATERIAS = {
  MATH: { corto: 'Math', docente: 'lina' },
  MATEMATICAS: { corto: 'Matemáticas', docente: 'lina' },
  GEOMET: { corto: 'Geometría', docente: 'lina' },
  STATS: { corto: 'Statistics', docente: 'lina' },

  LENGUA: { corto: 'Lengua Castellana', docente: 'stefany' },
  PE: { corto: 'Producción Escrita', docente: 'stefany' },
  COMPRE: { corto: 'Progrentis', docente: 'stefany' },

  SCIENCE: { corto: 'Science', docente: 'danna' },
  S: { corto: 'Skills', docente: 'danna' },

  FISICO: { corto: 'Physical Chemistry', docente: 'juanpablo' },

  ENGLISH_C: { corto: 'English', docente: 'carolina' },
  HEALTH: { corto: 'Health and Nutrition', docente: 'carolina' },
  R_C: { corto: 'Richmond Platform', docente: 'carolina' },

  TEC: { corto: 'Tecnología', docente: 'arnold' },

  DANZAS: { corto: 'Danzas', docente: 'victor', patio: true },
  ARTES: { corto: 'Artes', docente: 'victor', apoyo: 'andres' },

  MUSICA: { corto: 'Música', docente: 'andres' },

  EDUFISI: { corto: 'Educación Física', docente: 'diego', patio: true, fisica: true },
  YOGA: { corto: 'Disciplina Físico Mental', docente: 'diego', patio: true, fisica: true },

  ENGLISH_G: { corto: 'English', docente: 'greise' },
  R_G: { corto: 'Richmond Platform', docente: 'greise' },

  CN: { corto: 'Ciencias Naturales', docente: 'mayra' },

  EAR: { corto: 'Ethics and Religion', docente: 'duvan' },
  SOCIAL: { corto: 'Social Studies', docente: 'duvan' },
  H_D: { corto: 'Garden', docente: 'duvan' },

  H_M: { corto: 'Garden', docente: 'mariana' },
}

// 8 lecciones por día, en orden (lección 1 … 8), igual que en aSc.
// Cada materia hereda el color de su docente.
for (const m of Object.values(MATERIAS)) m.color = DOCENTES[m.docente].color

export const HORARIO = {
  primero: {
    lunes:     ['CN', 'YOGA', 'TEC', 'MATH', 'ENGLISH_C', 'SCIENCE', 'SCIENCE', 'EDUFISI'],
    martes:    ['CN', 'CN', 'FISICO', 'COMPRE', 'R_C', 'STATS', 'LENGUA', 'LENGUA'],
    miercoles: ['S', 'S', 'MATEMATICAS', 'MATEMATICAS', 'ARTES', 'MUSICA', 'MATH', 'MATH'],
    jueves:    ['SOCIAL', 'SOCIAL', 'TEC', 'TEC', 'H_D', 'ENGLISH_C', 'ENGLISH_C', 'DANZAS'],
    viernes:   ['EAR', 'GEOMET', 'ENGLISH_C', 'ENGLISH_C', 'HEALTH', 'PE', 'LENGUA', 'LENGUA'],
  },
  segundo: {
    lunes:     ['LENGUA', 'LENGUA', 'PE', 'R_C', 'CN', 'MATH', 'ENGLISH_C', 'ENGLISH_C'],
    martes:    ['FISICO', 'COMPRE', 'CN', 'CN', 'EDUFISI', 'S', 'S', 'YOGA'],
    miercoles: ['LENGUA', 'LENGUA', 'SCIENCE', 'SCIENCE', 'MUSICA', 'SOCIAL', 'SOCIAL', 'ARTES'],
    jueves:    ['TEC', 'DANZAS', 'MATH', 'MATH', 'ENGLISH_C', 'STATS', 'MATEMATICAS', 'MATEMATICAS'],
    viernes:   ['GEOMET', 'H_D', 'TEC', 'TEC', 'EAR', 'HEALTH', 'ENGLISH_C', 'ENGLISH_C'],
  },
  tercero: {
    lunes:     ['MATH', 'MATH', 'SCIENCE', 'SCIENCE', 'STATS', 'ENGLISH_C', 'CN', 'CN'],
    martes:    ['PE', 'EDUFISI', 'COMPRE', 'YOGA', 'CN', 'FISICO', 'ENGLISH_C', 'ENGLISH_C'],
    miercoles: ['MATEMATICAS', 'MATEMATICAS', 'MUSICA', 'R_C', 'HEALTH', 'ARTES', 'ENGLISH_C', 'ENGLISH_C'],
    jueves:    ['S', 'S', 'EAR', 'DANZAS', 'GEOMET', 'TEC', 'LENGUA', 'LENGUA'],
    viernes:   ['LENGUA', 'LENGUA', 'SOCIAL', 'SOCIAL', 'MATH', 'TEC', 'TEC', 'H_D'],
  },
  cuarto: {
    lunes:     ['YOGA', 'CN', 'STATS', 'EDUFISI', 'COMPRE', 'LENGUA', 'LENGUA', 'ENGLISH_G'],
    martes:    ['TEC', 'TEC', 'S', 'S', 'MATH', 'CN', 'CN', 'FISICO'],
    miercoles: ['ARTES', 'H_M', 'EAR', 'MUSICA', 'MATEMATICAS', 'GEOMET', 'TEC', 'TEC'],
    jueves:    ['ENGLISH_G', 'ENGLISH_G', 'SCIENCE', 'SCIENCE', 'DANZAS', 'PE', 'SOCIAL', 'SOCIAL'],
    viernes:   ['ENGLISH_G', 'ENGLISH_G', 'PE', 'LENGUA', 'LENGUA', 'MATH', 'MATH', 'R_G'],
  },
  quinto: {
    lunes:     ['ENGLISH_G', 'ENGLISH_G', 'CN', 'CN', 'EDUFISI', 'TEC', 'TEC', 'MATEMATICAS'],
    martes:    ['S', 'S', 'MATH', 'MATH', 'FISICO', 'COMPRE', 'YOGA', 'CN'],
    miercoles: ['H_M', 'MUSICA', 'ARTES', 'LENGUA', 'LENGUA', 'SCIENCE', 'SCIENCE', 'PE'],
    jueves:    ['DANZAS', 'MATH', 'LENGUA', 'LENGUA', 'PE', 'EAR', 'R_G', 'ENGLISH_G'],
    viernes:   ['TEC', 'TEC', 'STATS', 'ENGLISH_G', 'ENGLISH_G', 'SOCIAL', 'SOCIAL', 'GEOMET'],
  },
}
