// Revisa el horario: horas por docente, cruces y uso de patios.
import { DOCENTES, GRADOS, HORARIO, DIAS } from '../src/data/horario.js'
import { resumenDocente, cruces, usoPatios, fisicasSeguidas, FRANJA, GRADO } from '../src/lib/horario.js'

let ok = true
for (const g of GRADOS) for (const d of DIAS) {
  const n = HORARIO[g.id][d.id].length
  if (n !== 8) { ok = false; console.log(`✗ ${g.nombre} ${d.nombre}: ${n} lecciones (deben ser 8)`) }
}
console.log('\nHoras por docente')
for (const [id, d] of Object.entries(DOCENTES)) {
  const r = resumenDocente(id)
  console.log(`  ${d.nombre.padEnd(11)} ${String(r.titular).padStart(2)} h` + (r.apoyo ? `  + ${r.apoyo} apoyo` : '') + `   (${r.grados.map((x) => GRADO[x].corto).join(' ')})`)
}
const vistos = {}
for (const [id, d] of Object.entries(DOCENTES)) {
  const c = d.color.toLowerCase()
  if (vistos[c]) { ok = false; console.log(`✗ ${d.nombre} y ${vistos[c]} tienen el mismo color`) }
  vistos[c] = d.nombre
}
if (Object.keys(vistos).length === Object.keys(DOCENTES).length) console.log('\n✓ Cada docente tiene un color distinto')
const c = cruces()
console.log(c.length ? `\n✗ ${c.length} cruces:` : '\n✓ Sin cruces de docentes')
for (const l of c) console.log('  ', l.map((s) => `${s.docente} ${s.dia} ${FRANJA[s.franja].inicio} ${s.grado}`).join(' | '))
const fs = fisicasSeguidas()
console.log(fs.length ? `\n✗ ${fs.length} veces Ed. Física y Disciplina Físico Mental seguidas:` : '\n✓ Ed. Física y Disciplina Físico Mental nunca seguidas')
for (const x of fs) { ok = false; console.log(`   ${GRADO[x.grado].nombre} ${x.dia}, lecciones ${x.lecciones.join(' y ')}`) }
const p = usoPatios()
console.log('\nClases de patio durante descansos:')
for (const [dia, fr] of Object.entries(p)) for (const [f, u] of Object.entries(fr)) {
  if (u.excedido) { ok = false; console.log(`  ✗ ${dia} ${FRANJA[f].inicio}: ${u.clases.length} clases y capacidad ${u.capacidad}`) }
  if (u.enDescanso && u.clases.length) console.log(`  · ${dia} ${FRANJA[f].inicio}: ${u.clases.map((s) => `${GRADO[s.grado].corto} ${s.materia}`).join(', ')} → cancha (descansa ${u.enDescanso.nombre})`)
}
process.exit(ok && !c.length ? 0 : 1)
