# Horario 2027 · Colegio Bilingüe Integral CREAR

Horarios de **primaria y bachillerato** por grado, por docente (con sus horas en ambas secciones), sábanas generales, uso de **patios** y sección para **imprimir** (carta horizontal, a color o ahorro de tinta).

## Correr en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # horas por docente, colores, cruces, almuerzos y patios
npm run build    # genera /dist para Netlify o Vercel
```

## Enlaces
- **Familias** (el que compartes): `https://tu-sitio/` — solo horarios por grado e impresión. Enlace directo a un grado: `https://tu-sitio/#sexto`.
- **Coordinación** (solo para ti): `https://tu-sitio/#coordinacion-crear27` — docentes, patios, espacios e impresión completa. La clave se cambia en `ESCUELA.claveCoordinacion`.

## Dónde se edita
Todo está en `src/data/horario.js`:
- `HORARIO`: las 8 lecciones de cada día por grado (mismo orden que aSc).
- `MATERIAS`: código → nombre, docente, `patio: true` si necesita patio, `fisica: true` si no puede ir seguida de otra física.
- `DOCENTES`: nombre, área y **color único** (todas sus materias lo heredan).
- `GRUPOS`: descanso y almuerzo de cada grupo. Primaria 8:00 / 8:45 y almuerzo 11:45; bachillerato 9:30 / 10:15 y almuerzo 12:30, salida 15:00.

## Espacios
En **Por docente → Espacios** están la **Sala de sistemas** (Tecnología, Robótica, Digital House y Richmond Platform) y **Tablets** (Progrentis y Financial Education). Se configuran en `RECURSOS`; si dos clases caen a la vez en la sala, Richmond tiene prioridad y la otra se dicta en su salón.

## Materiales (cuaderno, libro, plataforma)
Se editan en `src/data/materiales.js`. Cada materia recibe el número del grado, así `Go Social ${n}` da Go Social 1, 2, 3… y Prime Math usa `n + 1`. Aparecen debajo de cada materia en el horario de grado y en la hoja carta de las familias.

## Reglas
- Ed. Física, Disciplina Físico Mental y Danzas usan patio. Si caen en un descanso → **cancha**, el descanso queda en el **patio principal**.
- Un docente sin clase en el descanso de su sección tiene **break**; el resto son **horas disponibles**.
- Andrés (Música) aparece como **apoyo** en Artes solo cuando está libre.
