// ─────────────────────────────────────────────────────────────
//  DATOS DEL HORARIO 2027 · PRIMARIA Y BACHILLERATO
//  Todo lo que se edita a mano vive en este archivo.
// ─────────────────────────────────────────────────────────────

export const ESCUELA = {
  nombre: 'Colegio Bilingüe Integral CREAR',
  anio: 2027,
  // Clave de la vista completa (docentes, patios, espacios, imprimir todo).
  // La vista de coordinación se abre en: tu-sitio/#coordinacion-crear27
  // Cualquier otra dirección muestra la vista para familias.
  claveCoordinacion: 'coordinacion-crear27',
  // Respaldo en línea del escudo (el principal es src/assets/img/crear.png).
  escudoUrl: 'https://i.pinimg.com/736x/db/1e/03/db1e03964f0c50df7b69c3aa10bba738.jpg',
}

export const SECCIONES = [
  { id: 'primaria', nombre: 'Primaria' },
  { id: 'bachillerato', nombre: 'Bachillerato' },
]

export const DIAS = [
  { id: 'lunes', nombre: 'Lunes', corto: 'Lun' },
  { id: 'martes', nombre: 'Martes', corto: 'Mar' },
  { id: 'miercoles', nombre: 'Miércoles', corto: 'Mié' },
  { id: 'jueves', nombre: 'Jueves', corto: 'Jue' },
  { id: 'viernes', nombre: 'Viernes', corto: 'Vie' },
]

export const GRADOS = [
  { id: 'primero', nombre: 'Primero', corto: '1°', seccion: 'primaria' },
  { id: 'segundo', nombre: 'Segundo', corto: '2°', seccion: 'primaria' },
  { id: 'tercero', nombre: 'Tercero', corto: '3°', seccion: 'primaria' },
  { id: 'cuarto', nombre: 'Cuarto', corto: '4°', seccion: 'primaria' },
  { id: 'quinto', nombre: 'Quinto', corto: '5°', seccion: 'primaria' },
  { id: 'sexto', nombre: 'Sexto', corto: '6°', seccion: 'bachillerato' },
  { id: 'septimo', nombre: 'Séptimo', corto: '7°', seccion: 'bachillerato' },
  { id: 'octavo', nombre: 'Octavo', corto: '8°', seccion: 'bachillerato' },
  { id: 'noveno', nombre: 'Noveno', corto: '9°', seccion: 'bachillerato' },
  { id: 'decimo', nombre: 'Décimo', corto: '10°', seccion: 'bachillerato' },
  { id: 'once', nombre: 'Once', corto: '11°', seccion: 'bachillerato' },
]

// Franjas reales del día para todo el colegio (45 min).
// La última de bachillerato dura 60 min (14:00 – 15:00): ver "fin" en GRUPOS.
export const FRANJAS = [
  { id: 'f1', inicio: '7:15', fin: '8:00' },
  { id: 'f2', inicio: '8:00', fin: '8:45' },
  { id: 'f3', inicio: '8:45', fin: '9:30' },
  { id: 'f4', inicio: '9:30', fin: '10:15' },
  { id: 'f5', inicio: '10:15', fin: '11:00' },
  { id: 'f6', inicio: '11:00', fin: '11:45' },
  { id: 'f7', inicio: '11:45', fin: '12:30' },
  { id: 'f8', inicio: '12:30', fin: '13:15' },
  { id: 'f9', inicio: '13:15', fin: '14:00' },
  { id: 'f10', inicio: '14:00', fin: '14:45' },
]

// Grupos de descanso. "lecciones" dice en qué franja cae la lección 1 … 8.
//  · Primaria: 1°–3° descansan 8:00–8:45 · 4°–5° descansan 8:45–9:30 · almuerzo 11:45
//  · Bachillerato: dos descansos (9:30–10:15 y 10:15–11:00) · almuerzo 12:30
//    6° a 8° descansan 9:30–10:15 · 9° a 11° descansan 10:15–11:00
export const GRUPOS = {
  A: {
    id: 'A', nombre: '1° a 3°', seccion: 'primaria',
    grados: ['primero', 'segundo', 'tercero'],
    descanso: 'f2', almuerzo: 'f7',
    lecciones: ['f1', 'f3', 'f4', 'f5', 'f6', 'f8', 'f9', 'f10'],
  },
  B: {
    id: 'B', nombre: '4° y 5°', seccion: 'primaria',
    grados: ['cuarto', 'quinto'],
    descanso: 'f3', almuerzo: 'f7',
    lecciones: ['f1', 'f2', 'f4', 'f5', 'f6', 'f8', 'f9', 'f10'],
  },
  C: {
    id: 'C', nombre: '6° a 8°', seccion: 'bachillerato',
    grados: ['sexto', 'septimo', 'octavo'],
    descanso: 'f4', almuerzo: 'f8',
    lecciones: ['f1', 'f2', 'f3', 'f5', 'f6', 'f7', 'f9', 'f10'],
    fin: { f10: '15:00' },
  },
  D: {
    id: 'D', nombre: '9° a 11°', seccion: 'bachillerato',
    grados: ['noveno', 'decimo', 'once'],
    descanso: 'f5', almuerzo: 'f8',
    lecciones: ['f1', 'f2', 'f3', 'f4', 'f6', 'f7', 'f9', 'f10'],
    fin: { f10: '15:00' },
  },
}

// Mientras un grupo descansa en el PATIO PRINCIPAL, las clases que
// necesitan patio (patio: true) se van a la CANCHA.
export const ESPACIOS = {
  principal: 'Patio principal',
  cancha: 'Cancha',
}

// Un color único por docente: todas sus materias lo heredan.
export const DOCENTES = {
  lina: { nombre: 'Lina', area: 'Math · Matemáticas · Geometry · Statistics', color: '#D9443A' },
  stefany: { nombre: 'Stefany', area: 'Lengua Castellana · Producción Escrita · Progrentis', color: '#1F8378' },
  danna: { nombre: 'Danna', area: 'Science · Neurobilingual Learning · Health and Nutrition (4°–5°) · Social Studies', color: '#2F55C4' },
  juanpablo: { nombre: 'Juan Pablo', area: 'Physical Chemistry · Chemistry · Physics', color: '#8C82D9' },
  carolina: { nombre: 'Carolina', area: 'English · Writing Skills (1°–3°) · Health and Nutrition · Richmond Platform', color: '#EC8B33' },
  arnold: { nombre: 'Arnold', area: 'Robotics · Robótica · Digital House', color: '#3E8B3E' },
  victor: { nombre: 'Víctor', area: 'Danzas · Artes', color: '#55B9E6' },
  andres: { nombre: 'Andrés', area: 'Music · Music · apoyo en Artes', color: '#A8C63B' },
  diego: { nombre: 'Diego', area: 'Educación Física · Disciplina Físico Mental', color: '#F2A7C3' },
  greise: { nombre: 'Greise', area: 'English · Writing Skills · Richmond Platform · Science', color: '#C8378F' },
  mayra: { nombre: 'Mayra', area: 'Ciencias Naturales · Biología', color: '#E9C53A' },
  duvan: { nombre: 'Duván', area: 'Social Studies · Ethics and Religion · Emotional Skills · Sociales · Ciencias Políticas', color: '#64368F' },
  mariana: { nombre: 'Mariana', area: 'Emotional Skills', color: '#8C5A3C' },
  estefany: { nombre: 'Estefany Ospina', area: 'Matemáticas · Geometría · Estadística', color: '#7CCFAB' },
  catalina: { nombre: 'Catalina', area: 'Lengua Castellana · Producción Escrita · Filosofía · Progrentis', color: '#D7C09A' },
  miguel: { nombre: 'Miguel', area: 'English · Writing Skills · Exam Preparation · Richmond Platform', color: '#727B8C' },
  luisalejandro: { nombre: 'Luis Alejandro', area: 'Financial Education · Richmond Platform', color: '#9A2C49' },
}

// corto  = lo que se ve en la celda
// color  = lo toma del docente (cada docente tiene un color único)
// patio  = necesita patio (Ed. Física, Disciplina Físico Mental, Danzas)
// fisica = no pueden quedar seguidas el mismo día (Ed. Física y Disciplina Físico Mental)
// apoyo  = docente que acompaña cuando está libre
// diasNo = días en que esa materia no puede ir
export const MATERIAS = {
  // ── Primaria ──
  MATH: { corto: 'Math', docente: 'lina' },
  MATEMATICAS: { corto: 'Matemáticas', docente: 'lina' },
  GEOMET: { corto: 'Geometry', docente: 'lina' },
  STATS: { corto: 'Statistics', docente: 'lina' },
  LENGUA: { corto: 'Lengua Castellana', docente: 'stefany' },
  PE: { corto: 'Producción Escrita', docente: 'stefany' },
  COMPRE: { corto: 'Progrentis', docente: 'stefany' },
  SCIENCE: { corto: 'Science', docente: 'danna' },
  S: { corto: 'Neurobilingual Learning and Skills Development', docente: 'danna' },
  S_HEALTH: { corto: 'Health and Nutrition', docente: 'danna' },
  FISICO: { corto: 'Physical Chemistry', docente: 'juanpablo' },
  ENGLISH_C: { corto: 'English', docente: 'carolina' },
  WRITING_C: { corto: 'Writing Skills', docente: 'carolina' },
  HEALTH: { corto: 'Health and Nutrition', docente: 'carolina' },
  R_C: { corto: 'Richmond Platform', docente: 'carolina' },
  TEC: { corto: 'Robotics', docente: 'arnold' },
  DANZAS: { corto: 'Danzas', docente: 'victor', patio: true },
  ARTES: { corto: 'Artes', docente: 'victor', apoyo: 'andres' },
  MUSICA: { corto: 'Music', docente: 'andres' },
  EDUFISI: { corto: 'Educación Física', docente: 'diego', patio: true, fisica: true },
  YOGA: { corto: 'Disciplina Físico Mental', docente: 'diego', patio: true, fisica: true },
  ENGLISH_G: { corto: 'English', docente: 'greise' },
  WRITING_G: { corto: 'Writing Skills', docente: 'greise' },
  R_G: { corto: 'Richmond Platform', docente: 'greise' },
  CN: { corto: 'Ciencias Naturales', docente: 'mayra' },
  EAR: { corto: 'Ethics and Religion', docente: 'duvan' },
  SOCIAL: { corto: 'Social Studies', docente: 'duvan' },
  H_D: { corto: 'Emotional Skills', docente: 'duvan' },
  H_M: { corto: 'Emotional Skills', docente: 'mariana' },

  // ── Bachillerato ──
  B_SOC: { corto: 'Sociales', docente: 'duvan' },
  B_CPOL: { corto: 'Ciencias Políticas', docente: 'duvan' },
  B_MAT: { corto: 'Matemáticas', docente: 'estefany' },
  B_GEOM: { corto: 'Geometría', docente: 'estefany' },
  B_ESTAD: { corto: 'Estadística', docente: 'estefany' },
  B_LENG: { corto: 'Lengua Castellana', docente: 'catalina' },
  B_PE: { corto: 'Producción Escrita', docente: 'catalina' },
  B_FILO: { corto: 'Filosofía', docente: 'catalina' },
  B_PROG: { corto: 'Progrentis', docente: 'catalina' },
  B_QUIM: { corto: 'Chemistry', docente: 'juanpablo' },
  B_FIS: { corto: 'Physics', docente: 'juanpablo' },
  B_ROB: { corto: 'Robotics', docente: 'arnold' },
  B_DH: { corto: 'Digital House', docente: 'arnold', diasNo: ['lunes'] },
  B_ING_M: { corto: 'English', docente: 'miguel' },
  B_WRIT_M: { corto: 'Writing Skills', docente: 'miguel' },
  B_EP: { corto: 'Exam Preparation', docente: 'miguel' },
  B_R_M: { corto: 'Richmond Platform', docente: 'miguel' },
  B_DANZ: { corto: 'Danzas', docente: 'victor', patio: true },
  B_BIO: { corto: 'Biología', docente: 'mayra' },
  B_EF: { corto: 'Educación Física', docente: 'diego', patio: true, fisica: true },
  B_FIN: { corto: 'Financial Education', docente: 'luisalejandro' },
  B_R_LA: { corto: 'Richmond Platform', docente: 'luisalejandro' },
  B_MUS: { corto: 'Music', docente: 'andres' },
  B_SS: { corto: 'Social Studies', docente: 'danna' },
  B_ING_G: { corto: 'English', docente: 'greise' },
  B_WRIT_G: { corto: 'Writing Skills', docente: 'greise' },
  B_SCI: { corto: 'Science', docente: 'greise' },
  B_GARDEN: { corto: 'Emotional Skills', docente: 'mariana' },
}

// 8 lecciones por día, en orden (lección 1 … 8), igual que en aSc.
// Cada materia hereda el color de su docente.
for (const m of Object.values(MATERIAS)) m.color = DOCENTES[m.docente].color

export const HORARIO = {
  // ── Primaria ──
  primero: {
    lunes:     ['S', 'S', 'TEC', 'R_C', 'EDUFISI', 'SCIENCE', 'SCIENCE', 'MATH'],
    martes:    ['CN', 'CN', 'PE', 'LENGUA', 'LENGUA', 'MATH', 'MATH', 'HEALTH'],
    miercoles: ['MATEMATICAS', 'MATEMATICAS', 'EAR', 'YOGA', 'MUSICA', 'ARTES', 'ENGLISH_C', 'ENGLISH_C'],
    jueves:    ['FISICO', 'DANZAS', 'COMPRE', 'ENGLISH_C', 'ENGLISH_C', 'SOCIAL', 'SOCIAL', 'H_D'],
    viernes:   ['TEC', 'TEC', 'STATS', 'GEOMET', 'WRITING_C', 'LENGUA', 'LENGUA', 'CN'],
  },
  segundo: {
    lunes:     ['TEC', 'YOGA', 'S', 'S', 'CN', 'WRITING_C', 'LENGUA', 'LENGUA'],
    martes:    ['TEC', 'TEC', 'H_D', 'MATH', 'MATH', 'CN', 'CN', 'EDUFISI'],
    miercoles: ['LENGUA', 'LENGUA', 'PE', 'R_C', 'ARTES', 'SOCIAL', 'SOCIAL', 'MUSICA'],
    jueves:    ['MATEMATICAS', 'MATEMATICAS', 'FISICO', 'GEOMET', 'COMPRE', 'ENGLISH_C', 'ENGLISH_C', 'DANZAS'],
    viernes:   ['HEALTH', 'STATS', 'SCIENCE', 'SCIENCE', 'EAR', 'ENGLISH_C', 'ENGLISH_C', 'MATH'],
  },
  tercero: {
    lunes:     ['LENGUA', 'LENGUA', 'MATH', 'MATH', 'HEALTH', 'CN', 'TEC', 'TEC'],
    martes:    ['SOCIAL', 'SOCIAL', 'S', 'S', 'R_C', 'ENGLISH_C', 'ENGLISH_C', 'PE'],
    miercoles: ['YOGA', 'MUSICA', 'ARTES', 'LENGUA', 'LENGUA', 'MATEMATICAS', 'MATEMATICAS', 'EDUFISI'],
    jueves:    ['EAR', 'H_D', 'GEOMET', 'DANZAS', 'STATS', 'FISICO', 'COMPRE', 'WRITING_C'],
    viernes:   ['CN', 'CN', 'ENGLISH_C', 'ENGLISH_C', 'MATH', 'TEC', 'SCIENCE', 'SCIENCE'],
  },
  cuarto: {
    lunes:     ['ENGLISH_G', 'ENGLISH_G', 'PE', 'LENGUA', 'LENGUA', 'STATS', 'CN', 'CN'],
    martes:    ['MATH', 'YOGA', 'GEOMET', 'SOCIAL', 'SOCIAL', 'WRITING_G', 'SCIENCE', 'SCIENCE'],
    miercoles: ['MUSICA', 'H_M', 'S', 'S_HEALTH', 'EDUFISI', 'TEC', 'TEC', 'ARTES'],
    jueves:    ['DANZAS', 'COMPRE', 'EAR', 'ENGLISH_G', 'ENGLISH_G', 'MATEMATICAS', 'MATH', 'MATH'],
    viernes:   ['LENGUA', 'LENGUA', 'TEC', 'TEC', 'PE', 'FISICO', 'CN', 'R_G'],
  },
  quinto: {
    lunes:     ['MATH', 'MATH', 'CN', 'CN', 'GEOMET', 'ENGLISH_G', 'ENGLISH_G', 'YOGA'],
    martes:    ['SCIENCE', 'SCIENCE', 'TEC', 'TEC', 'EDUFISI', 'LENGUA', 'LENGUA', 'STATS'],
    miercoles: ['H_M', 'ARTES', 'MATH', 'MUSICA', 'MATEMATICAS', 'LENGUA', 'LENGUA', 'WRITING_G'],
    jueves:    ['ENGLISH_G', 'ENGLISH_G', 'TEC', 'TEC', 'DANZAS', 'COMPRE', 'R_G', 'PE'],
    viernes:   ['S', 'S_HEALTH', 'PE', 'FISICO', 'CN', 'EAR', 'SOCIAL', 'SOCIAL'],
  },

  // ── Bachillerato ──
  sexto: {
    lunes:     ['B_LENG', 'B_LENG', 'B_MAT', 'B_SOC', 'B_ROB', 'B_ROB', 'B_FIN', 'B_WRIT_G'],
    martes:    ['B_EF', 'B_BIO', 'B_LENG', 'B_MUS', 'B_QUIM', 'B_QUIM', 'B_ING_G', 'B_ING_G'],
    miercoles: ['B_BIO', 'B_BIO', 'B_GARDEN', 'B_ING_G', 'B_ING_G', 'B_ESTAD', 'B_PROG', 'B_ROB'],
    jueves:    ['B_R_LA', 'B_SS', 'B_SS', 'B_BIO', 'B_MAT', 'B_MAT', 'B_DANZ', 'B_PE'],
    viernes:   ['B_FIS', 'B_ING_G', 'B_ING_G', 'B_SOC', 'B_SCI', 'B_SCI', 'B_QUIM', 'B_GEOM'],
  },
  septimo: {
    lunes:     ['B_FIS', 'B_R_LA', 'B_SOC', 'B_PE', 'B_ESTAD', 'B_ING_M', 'B_LENG', 'B_LENG'],
    martes:    ['B_ING_M', 'B_MAT', 'B_MAT', 'B_SCI', 'B_SCI', 'B_ROB', 'B_MUS', 'B_QUIM'],
    miercoles: ['B_SS', 'B_SS', 'B_PROG', 'B_BIO', 'B_BIO', 'B_ING_M', 'B_EF', 'B_GARDEN'],
    jueves:    ['B_BIO', 'B_QUIM', 'B_QUIM', 'B_ING_M', 'B_ING_M', 'B_LENG', 'B_GEOM', 'B_ROB'],
    viernes:   ['B_SOC', 'B_DANZ', 'B_MAT', 'B_ING_M', 'B_ING_M', 'B_BIO', 'B_ROB', 'B_FIN'],
  },
  octavo: {
    lunes:     ['B_SOC', 'B_SOC', 'B_LENG', 'B_ING_M', 'B_ING_M', 'B_FIS', 'B_QUIM', 'B_QUIM'],
    martes:    ['B_ESTAD', 'B_PE', 'B_MUS', 'B_MAT', 'B_LENG', 'B_LENG', 'B_ING_M', 'B_ING_M'],
    miercoles: ['B_FIS', 'B_SCI', 'B_SCI', 'B_PROG', 'B_ROB', 'B_BIO', 'B_GARDEN', 'B_R_LA'],
    jueves:    ['B_ROB', 'B_BIO', 'B_BIO', 'B_MAT', 'B_QUIM', 'B_EF', 'B_SS', 'B_SS'],
    viernes:   ['B_MAT', 'B_MAT', 'B_FIN', 'B_DANZ', 'B_ROB', 'B_GEOM', 'B_ING_M', 'B_ING_M'],
  },
  noveno: {
    lunes:     ['B_MAT', 'B_MAT', 'B_R_M', 'B_ESTAD', 'B_PE', 'B_EF', 'B_ING_M', 'B_ING_M'],
    martes:    ['B_QUIM', 'B_QUIM', 'B_FIS', 'B_FIN', 'B_MAT', 'B_GEOM', 'B_SOC', 'B_SOC'],
    miercoles: ['B_ROB', 'B_PROG', 'B_FIS', 'B_QUIM', 'B_QUIM', 'B_GARDEN', 'B_ING_M', 'B_ING_M'],
    jueves:    ['B_ING_M', 'B_ING_M', 'B_SCI', 'B_MUS', 'B_ROB', 'B_ROB', 'B_BIO', 'B_BIO'],
    viernes:   ['B_SCI', 'B_LENG', 'B_LENG', 'B_BIO', 'B_SS', 'B_SS', 'B_MAT', 'B_DANZ'],
  },
  decimo: {
    lunes:     ['B_BIO', 'B_BIO', 'B_FIN', 'B_SCI', 'B_SCI', 'B_ESTAD', 'B_MAT', 'B_MAT'],
    martes:    ['B_MUS', 'B_ING_M', 'B_ING_M', 'B_LENG', 'B_SS', 'B_SS', 'B_DH', 'B_DH'],
    miercoles: ['B_ING_M', 'B_ING_M', 'B_CPOL', 'B_GARDEN', 'B_PROG', 'B_EF', 'B_FIS', 'B_FIS'],
    jueves:    ['B_MAT', 'B_MAT', 'B_WRIT_M', 'B_SOC', 'B_SOC', 'B_EP', 'B_QUIM', 'B_GEOM'],
    viernes:   ['B_DANZ', 'B_QUIM', 'B_QUIM', 'B_PE', 'B_FILO', 'B_R_M', 'B_LENG', 'B_LENG'],
  },
  once: {
    lunes:     ['B_R_M', 'B_QUIM', 'B_QUIM', 'B_FIS', 'B_FIS', 'B_CPOL', 'B_SOC', 'B_SOC'],
    martes:    ['B_FIN', 'B_SCI', 'B_SCI', 'B_EP', 'B_EP', 'B_EF', 'B_MAT', 'B_MAT'],
    miercoles: ['B_GEOM', 'B_DH', 'B_DH', 'B_ESTAD', 'B_GARDEN', 'B_PROG', 'B_BIO', 'B_BIO'],
    jueves:    ['B_LENG', 'B_LENG', 'B_FILO', 'B_SS', 'B_SS', 'B_MUS', 'B_ING_M', 'B_ING_M'],
    viernes:   ['B_PE', 'B_ING_M', 'B_ING_M', 'B_MAT', 'B_MAT', 'B_LENG', 'B_DANZ', 'B_QUIM'],
  },
}

// Espacios compartidos que también tienen horario.
//  · materias: qué clases usan el espacio
//  · prioridad: si dos clases caen a la vez, estas se quedan con el espacio
//    (las demás se dictan en su salón)
export const RECURSOS = {
  sistemas: {
    nombre: 'Sala de sistemas',
    area: 'Tecnología · Robótica · Digital House · Richmond Platform',
    color: '#1F2A44',
    materias: ['TEC', 'B_ROB', 'B_DH', 'R_C', 'R_G', 'B_R_M', 'B_R_LA'],
    prioridad: ['R_C', 'R_G', 'B_R_M', 'B_R_LA'],
  },
  tablets: {
    nombre: 'Tablets',
    area: 'Progrentis · Financial Education',
    color: '#B8502E',
    materias: ['COMPRE', 'B_PROG', 'B_FIN'],
    prioridad: [],
  },
}
