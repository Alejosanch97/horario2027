# Horario Primaria 2027 · CREAR

Horarios de primaria por **grado**, por **docente**, sábana **general**, uso de **patios** y una sección para **imprimir** (carta horizontal, a color o ahorro de tinta).

## Correr en local
```bash
npm install
npm run dev      # http://localhost:5173
npm run check    # revisa horas por docente, cruces y patios
npm run build    # genera /dist para Netlify o Vercel
```

## Dónde se edita
Todo está en `src/data/horario.js`:
- `HORARIO`: las 8 lecciones de cada día por grado (mismo orden que aSc).
- `MATERIAS`: código → nombre corto, docente, color, `patio: true` si necesita patio y `apoyo` si otro profe acompaña.
- `DOCENTES`: nombre, área y color.
- `GRUPOS`: 1° a 3° descansan de 8:00 a 8:45 y 4° y 5° de 8:45 a 9:30. Su lección 2 cae en una franja distinta.

## Reglas
- Edu. Física, Yoga y Danzas usan patio. Si caen en el descanso del otro grupo → **cancha**, y el descanso queda en el **patio principal**.
- Andrés (Música) aparece como **apoyo** en Artes solo cuando está libre en esa franja.
