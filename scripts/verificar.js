// Revisa el horario: lecciones por grado, horas por docente, colores, cruces y patios.
import { DOCENTES, GRADOS, HORARIO, DIAS, RECURSOS, MATERIAS } from '../src/data/horario.js'
import { resumenDocente, cruces, usoPatios, fisicasSeguidas, sinAlmuerzo, usoRecurso, FRANJA, GRADO } from '../src/lib/horario.js'

let ok = true
for (const g of GRADOS) for (const d of DIAS) {
  const n = HORARIO[g.id]?.[d.id]?.length || 0
  if (n !== 8) { ok = false; console.log(`✗ ${g.nombre} ${d.nombre}: ${n} lecciones (deben ser 8)`) }
}

console.log('\nHoras por docente')
for (const [id, d] of Object.entries(DOCENTES)) {
  const r = resumenDocente(id)
  console.log(`  ${d.nombre.padEnd(15)} ${String(r.titular).padStart(2)} h` + (r.apoyo ? ` + ${r.apoyo} apoyo` : '').padEnd(11) +
    ` break ${String(r.breaks).padStart(2)} · disp ${String(r.disponibles).padStart(2)}   (${r.grados.map((x) => GRADO[x].corto).join(' ')})`)
}

const vistos = {}
for (const d of Object.values(DOCENTES)) {
  const c = d.color.toLowerCase()
  if (vistos[c]) { ok = false; console.log(`✗ ${d.nombre} y ${vistos[c]} tienen el mismo color`) }
  vistos[c] = d.nombre
}
if (ok) console.log('\n✓ Cada docente tiene un color distinto')

const c = cruces()
console.log(c.length ? `\n✗ ${c.length} cruces de docentes:` : '\n✓ Sin cruces de docentes')
for (const l of c) console.log('   ', DOCENTES[l[0].docente].nombre, l[0].dia, FRANJA[l[0].franja].inicio, '→', l.map((s) => `${GRADO[s.grado].corto} ${s.materia}`).join(' y '))

const fs = fisicasSeguidas()
console.log(fs.length ? `\n✗ ${fs.length} veces Ed. Física y Disciplina Físico Mental seguidas` : '\n✓ Ed. Física y Disciplina Físico Mental nunca seguidas')
for (const x of fs) { ok = false; console.log(`   ${GRADO[x.grado].nombre} ${x.dia}, lecciones ${x.lecciones.join(' y ')}`) }

let malDia = 0
for (const g of GRADOS) for (const d of DIAS) for (const c of HORARIO[g.id][d.id])
  if (MATERIAS[c].diasNo?.includes(d.id)) { malDia++; ok = false; console.log(`✗ ${g.nombre}: ${MATERIAS[c].corto} no puede ir el ${d.nombre.toLowerCase()}`) }
if (!malDia) console.log('\n✓ Ninguna materia en un día prohibido (Digital House nunca los lunes)')

const sa = sinAlmuerzo()
console.log(sa.length ? `\n✗ ${sa.length} días sin almuerzo:` : '\n✓ Todos los docentes tienen almuerzo todos los días')
for (const x of sa) { ok = false; console.log(`   ${DOCENTES[x.docente].nombre} ${x.dia}`) }

console.log('\nEspacios:')
for (const [id, r] of Object.entries(RECURSOS)) {
  const u = usoRecurso(id)
  console.log(`  ${u.choques ? '✗' : '✓'} ${r.nombre}: ${u.usos} h en uso, ${u.desplazadas} pasan al salón, ${u.choques} choques`)
  for (const [dia, fr] of Object.entries(u.celdas)) for (const [f, c] of Object.entries(fr)) {
    if (c.fuera.length) console.log(`     · ${dia} ${FRANJA[f].inicio}: ${c.en.map((s) => `${GRADO[s.grado].corto} ${MATERIAS[s.materia].corto}`).join(', ')} en la sala → ${c.fuera.map((s) => `${GRADO[s.grado].corto} ${MATERIAS[s.materia].corto}`).join(', ')} en su salón`)
    if (c.choque) console.log(`     ✗ ${dia} ${FRANJA[f].inicio}: ${c.en.map((s) => `${GRADO[s.grado].corto} ${MATERIAS[s.materia].corto}`).join(' y ')}`)
  }
}

const p = usoPatios()
console.log('\nClases de patio durante descansos (van a la cancha):')
for (const [dia, fr] of Object.entries(p)) for (const [f, u] of Object.entries(fr)) {
  if (u.enDescanso.length && u.clases.length)
    console.log(`  ${u.excedido ? '✗' : '·'} ${dia} ${FRANJA[f].inicio}: ${u.clases.map((s) => `${GRADO[s.grado].corto} ${s.materia}`).join(', ')} (descansa ${u.enDescanso.map((g) => g.nombre).join(', ')})`)
  else if (u.excedido) console.log(`  ✗ ${dia} ${FRANJA[f].inicio}: ${u.clases.length} clases de patio a la vez`)
}
process.exit(ok && !c.length ? 0 : 1)
