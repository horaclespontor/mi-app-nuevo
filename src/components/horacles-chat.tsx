'use client'

import { useState, useEffect, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import { guardarMensaje, obtenerConversaciones, guardarDeseo, obtenerPerfil, actualizarRango } from '@/lib/database'
import type { Conversacion, Perfil } from '@/types/database'
import type { Language } from '@/lib/translations'
import { getTranslation } from '@/lib/translations'

interface HoraclesChatProps {
  idioma: Language
  onDeseoCreado?: () => void
}

export function HoraclesChat({ idioma, onDeseoCreado }: HoraclesChatProps) {
  const [mensajes, setMensajes] = useState<Conversacion[]>([])
  const [input, setInput] = useState('')
  const [cargando, setCargando] = useState(false)
  const [perfil, setPerfil] = useState<Perfil | null>(null)
  const mensajesEndRef = useRef<HTMLDivElement>(null)

  const t = getTranslation(idioma)

  useEffect(() => {
    const cargar = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) return

      const perfilData = await obtenerPerfil(session.user.id)
      setPerfil(perfilData)

      const conversaciones = await obtenerConversaciones(session.user.id)
      setMensajes(conversaciones)
    }

    cargar()
  }, [])

  useEffect(() => {
    mensajesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [mensajes])

  const calcularNuevoRango = (perfilActual: Perfil, totalDeseos: number): number => {
    const visitas = perfilActual.visitas
    
    if (visitas >= 50 && totalDeseos >= 40) return 6
    if (visitas >= 35 && totalDeseos >= 25) return 5
    if (visitas >= 20 && totalDeseos >= 15) return 4
    if (visitas >= 10 && totalDeseos >= 7) return 3
    if (visitas >= 5 && totalDeseos >= 3) return 2
    if (visitas >= 3 || totalDeseos >= 1) return 1
    
    return 0
  }

  const generarRespuestaHoracles = async (mensajeUsuario: string, historialActual: Conversacion[]): Promise<string> => {
    try {
      const response = await fetch('/api/horacles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          mensaje: mensajeUsuario,
          historial: historialActual,
          idioma
        })
      })

      if (!response.ok) throw new Error('Error en la API')

      const data = await response.json()
      return data.respuesta
    } catch (error) {
      console.error('Error generando respuesta:', error)
      return t.chat.error
    }
  }

  const enviarMensaje = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || cargando) return

    const { data: { session } } = await supabase.auth.getSession()
    if (!session) return

    const mensajeUsuario = input.trim()
    setInput('')
    setCargando(true)

    const mensajeUsuarioGuardado = await guardarMensaje(session.user.id, 'usuario', mensajeUsuario)
    const nuevosMensajes = [...mensajes]
    if (mensajeUsuarioGuardado) {
      nuevosMensajes.push(mensajeUsuarioGuardado)
      setMensajes(nuevosMensajes)
    }

    const respuestaHoracles = await generarRespuestaHoracles(mensajeUsuario, nuevosMensajes)
    
    const mensajeHoraclesGuardado = await guardarMensaje(session.user.id, 'horacles', respuestaHoracles)
    if (mensajeHoraclesGuardado) {
      setMensajes(prev => [...prev, mensajeHoraclesGuardado])
    }

    await guardarDeseo(
      session.user.id,
      mensajeUsuario,
      null,
      null,
      respuestaHoracles
    )

    if (onDeseoCreado) {
      onDeseoCreado()
    }

    if (perfil) {
      const totalDeseosUsuario = nuevosMensajes.filter(m => m.rol === 'usuario').length + 1
      const nuevoRango = calcularNuevoRango(perfil, totalDeseosUsuario)
      if (nuevoRango > perfil.rango) {
        await actualizarRango(session.user.id, nuevoRango)
        setPerfil({ ...perfil, rango: nuevoRango })
      }
    }

    setCargando(false)
  }

  return (
    <div className="border border-gold/30 bg-horacles-surface/50 backdrop-blur-sm flex flex-col h-[600px]">
      <div className="border-b border-gold/30 p-4">
        <h2 className="text-2xl text-gold-light" style={{ fontFamily: 'Cinzel, serif' }}>
          {t.dashboard.conversacion}
        </h2>
        <p className="text-fog text-sm italic mt-1" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
          {t.dashboard.formulaDeseo}
        </p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {mensajes.length === 0 && (
          <div className="text-center text-fog italic py-8" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
            {t.chat.esperando}
          </div>
        )}
        
        {mensajes.map((mensaje) => (
          <div
            key={mensaje.id}
            className={`flex ${mensaje.rol === 'usuario' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] p-4 ${
                mensaje.rol === 'usuario'
                  ? 'bg-gold/10 border border-gold/40 text-gold-light'
                  : 'bg-mystic/10 border border-mystic/40 text-fog-light'
              }`}
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              <p className="text-sm mb-1 whitespace-pre-wrap">{mensaje.mensaje}</p>
              <p className="text-xs opacity-60">
                {new Date(mensaje.creado_en).toLocaleTimeString(idioma === 'es' ? 'es-ES' : 'en-US', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}
        
        {cargando && (
          <div className="flex justify-start">
            <div className="bg-mystic/10 border border-mystic/40 p-4 text-fog-light italic">
              <span className="inline-flex gap-1">
                <span className="animate-pulse">.</span>
                <span className="animate-pulse" style={{ animationDelay: '0.2s' }}>.</span>
                <span className="animate-pulse" style={{ animationDelay: '0.4s' }}>.</span>
              </span>
            </div>
          </div>
        )}
        
        <div ref={mensajesEndRef} />
      </div>

      <form onSubmit={enviarMensaje} className="border-t border-gold/30 p-4">
        <div className="flex gap-3">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={t.chat.placeholder}
            disabled={cargando}
            className="flex-1 px-4 py-3 bg-horacles-background/50 border border-gold/30 text-gold-light placeholder-fog-dark focus:outline-none focus:border-gold transition-colors"
            style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px' }}
          />
          <button
  type="submit"
  disabled={cargando || !input.trim()}
  className="group relative px-8 py-3 bg-gradient-to-br from-gold/15 to-mystic/10 border-2 border-gold/60 text-gold-light hover:border-gold hover:shadow-[0_0_25px_rgba(201,169,97,0.5)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
  style={{ fontFamily: 'Cinzel, serif' }}
>
  <span className="relative z-10">{cargando ? '⏳' : '✨'} {t.dashboard.enviar}</span>
  <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/25 to-mystic/20 group-hover:from-gold/20 group-hover:to-mystic/30 transition-all duration-500" />
</button>
        </div>
      </form>
    </div>
  )
}