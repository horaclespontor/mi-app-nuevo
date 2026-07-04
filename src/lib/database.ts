import { supabase } from './supabase'
import type { Perfil, Deseo, Conversacion } from '@/types/database'

// ═══════════════════════════════════════════════════════════
// PERFIL DE USUARIO
// ═══════════════════════════════════════════════════════════

export async function crearPerfil(userId: string, email: string): Promise<Perfil | null> {
  const { data, error } = await supabase
    .from('perfiles')
    .insert({ 
      id: userId,
      alias: email.split('@')[0],
      visitas: 1
    })
    .select()
    .single()

  if (error) {
    console.error('Error creando perfil:', error)
    return null
  }

  return data
}

export async function obtenerPerfil(userId: string): Promise<Perfil | null> {
  const { data, error } = await supabase
    .from('perfiles')
    .select('*')
    .eq('id', userId)
    .single()

  if (error || !data) return null

  // Incrementar visitas y actualizar última visita
  await supabase
    .from('perfiles')
    .update({ 
      visitas: data.visitas + 1,
      ultima_visita: new Date().toISOString()
    })
    .eq('id', userId)

  return data
}

export async function actualizarRango(userId: string, nuevoRango: number): Promise<void> {
  await supabase
    .from('perfiles')
    .update({ rango: nuevoRango })
    .eq('id', userId)
}

// ═══════════════════════════════════════════════════════════
// DESEOS
// ═══════════════════════════════════════════════════════════

export async function guardarDeseo(
  userId: string,
  deseo: string,
  interpretacion: string | null,
  emocion: string | null,
  respuesta: string | null
): Promise<Deseo | null> {
  const { data, error } = await supabase
    .from('deseos')
    .insert({
      user_id: userId,
      deseo,
      interpretacion,
      emocion_detectada: emocion,
      respuesta_horacles: respuesta
    })
    .select()
    .single()

  if (error) {
    console.error('Error guardando deseo:', error)
    return null
  }

  return data
}

export async function obtenerDeseos(userId: string): Promise<Deseo[]> {
  const { data, error } = await supabase
    .from('deseos')
    .select('*')
    .eq('user_id', userId)
    .order('creado_en', { ascending: false })

  if (error) return []
  return data || []
}

// ═══════════════════════════════════════════════════════════
// CONVERSACIONES
// ═══════════════════════════════════════════════════════════

export async function guardarMensaje(
  userId: string,
  rol: 'usuario' | 'horacles',
  mensaje: string
): Promise<Conversacion | null> {
  const { data, error } = await supabase
    .from('conversaciones')
    .insert({
      user_id: userId,
      rol,
      mensaje
    })
    .select()
    .single()

  if (error) {
    console.error('Error guardando mensaje:', error)
    return null
  }

  return data
}

export async function obtenerConversaciones(userId: string, limite = 50): Promise<Conversacion[]> {
  const { data, error } = await supabase
    .from('conversaciones')
    .select('*')
    .eq('user_id', userId)
    .order('creado_en', { ascending: false })
    .limit(limite)

  if (error) return []
  return (data || []).reverse()
}
// ═══════════════════════════════════════════════════════════
// IDIOMA
// ═══════════════════════════════════════════════════════════

export async function actualizarIdioma(userId: string, idioma: string): Promise<void> {
  await supabase
    .from('perfiles')
    .update({ idioma })
    .eq('id', userId)
}

// ═══════════════════════════════════════════════════════════
// BORRAR HISTORIAL
// ═══════════════════════════════════════════════════════════

export async function borrarHistorial(userId: string): Promise<boolean> {
  const { error: errorDeseos } = await supabase
    .from('deseos')
    .delete()
    .eq('user_id', userId)

  const { error: errorConversaciones } = await supabase
    .from('conversaciones')
    .delete()
    .eq('user_id', userId)

  if (errorDeseos || errorConversaciones) {
    console.error('Error borrando historial:', errorDeseos || errorConversaciones)
    return false
  }

  return true
}