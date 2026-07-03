// ═══════════════════════════════════════════════════════════
// TIPOS DE BASE DE DATOS - EDITABLE
// ═══════════════════════════════════════════════════════════

export type Perfil = {
  id: string
  nombre: string | null
  alias: string | null
  idioma: string
  pais: string | null
  visitas: number
  rango: number
  creado_en: string
  ultima_visita: string
}

export type Deseo = {
  id: number
  user_id: string
  deseo: string
  interpretacion: string | null
  emocion_detectada: string | null
  respuesta_horacles: string | null
  creado_en: string
}

export type Conversacion = {
  id: number
  user_id: string
  rol: 'usuario' | 'horacles'
  mensaje: string
  creado_en: string
}

// ═══════════════════════════════════════════════════════════
// RANGOS DE HORACLES - EDITABLE
// ═══════════════════════════════════════════════════════════

export const RANGOS = [
  { nivel: 0, nombre: "Visitante", descripcion: "Alguien que acaba de llegar" },
  { nivel: 1, nombre: "Buscador", descripcion: "Quien formula su primer deseo" },
  { nivel: 2, nombre: "Conocido", descripcion: "Cuyo nombre ha sido escuchado" },
  { nivel: 3, nombre: "Invocado", descripcion: "Quien regresa con intención" },
  { nivel: 4, nombre: "Discípulo", descripcion: "Aprendiz de los senderos" },
  { nivel: 5, nombre: "Custodio de los Deseos", descripcion: "Guardián de memorias" },
  { nivel: 6, nombre: "Portador del Legado", descripcion: "Heredero de los ecos antiguos" }
]

export function obtenerNombreRango(nivel: number): string {
  const rango = RANGOS.find(r => r.nivel === nivel)
  return rango?.nombre || "Visitante"
}
