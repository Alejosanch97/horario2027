import { useState } from 'react'
import { ESCUELA } from '../data/horario.js'
import escudoPng from '../assets/img/crear.png'

// Escudo del colegio (PNG sin fondo). Si faltara, intenta el enlace en línea.
const FUENTES = [escudoPng, ESCUELA.escudoUrl]

export default function Escudo({ className = '' }) {
  const [i, setI] = useState(0)
  if (i >= FUENTES.length || !FUENTES[i]) return null
  return (
    <img
      className={`escudo ${className}`}
      src={FUENTES[i]}
      alt={`Escudo ${ESCUELA.nombre}`}
      onError={() => setI(i + 1)}
    />
  )
}
