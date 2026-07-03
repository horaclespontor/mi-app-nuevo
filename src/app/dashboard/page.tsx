'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { obtenerPerfil, obtenerDeseos } from '@/lib/database'
import { obtenerNombreRango } from '@/types/database'
import type { Perfil, Deseo } from '@/types/database'
import { useRouter } from 'next/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { HoraclesChat } from '@/components/horacles-chat'
import { HORACLES_CONFIG } from '@/config/horacles'

export default function Dashboard() {
  const [perfil, setPerfil] = useState<Perfil | null>(null)
  const [deseos, setDeseos] = useState<Deseo[]>([])
  const [cargando, setCargando] = useState(true)
  const router = useRouter()

  useEffect(() => {
    const verificar = async () => {
      const { data: { session } } = await supabase.auth.getSession()
      if (!session) {
        router.push('/login')
        return
      }

      const perfilData = await obtenerPerfil(session.user.id)
      if (perfilData) {
        setPerfil(perfilData)
      }

      const deseosData = await obtenerDeseos(session.user.id)
      setDeseos(deseosData)

      setCargando(false)
    }

    verificar()
  }, [router])

  const cerrarSesion = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (cargando) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-10 text-gold-light text-2xl" style={{ fontFamily: 'Cinzel, serif' }}>
          Invocando tus memorias...
        </div>
      </div>
    )
  }

  if (!perfil) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-10 text-gold-light text-2xl" style={{ fontFamily: 'Cinzel, serif' }}>
          No se encontró tu vínculo.
        </div>
      </div>
    )
  }

  const rangoNombre = obtenerNombreRango(perfil.rango)

  return (
    <div className="relative min-h-screen overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 max-w-6xl mx-auto p-6">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-4xl text-gold-light mb-2" style={{ fontFamily: 'Cinzel, serif' }}>
              {HORACLES_CONFIG.nombre}
            </h1>
            <p className="text-fog-light italic" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              {HORACLES_CONFIG.titulo}
            </p>
          </div>
          <button
            onClick={cerrarSesion}
            className="px-6 py-2 border border-gold/60 text-gold-light hover:bg-gold/10 transition-colors"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            Abandonar el Santuario
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="border border-gold/30 bg-horacles-surface/50 backdrop-blur-sm p-6">
              <h2 className="text-2xl text-gold-light mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
                Tu Vínculo
              </h2>
              
              <div className="space-y-3 text-fog-light">
                <div>
                  <p className="text-sm text-fog-dark mb-1">Alias</p>
                  <p className="text-lg">{perfil.alias || 'Sin nombre'}</p>
                </div>
                <div>
                  <p className="text-sm text-fog-dark mb-1">Rango</p>
                  <p className="text-lg text-gold">{rangoNombre}</p>
                </div>
                <div>
                  <p className="text-sm text-fog-dark mb-1">Visitas</p>
                  <p className="text-lg">{perfil.visitas}</p>
                </div>
                <div>
                  <p className="text-sm text-fog-dark mb-1">Idioma</p>
                  <p className="text-lg">{perfil.idioma.toUpperCase()}</p>
                </div>
              </div>
            </div>

            <div className="border border-gold/30 bg-horacles-surface/50 backdrop-blur-sm p-6">
              <h2 className="text-2xl text-gold-light mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
                Historial de Deseos
              </h2>
              
              {deseos.length === 0 ? (
                <p className="text-fog italic text-sm" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  Aún no has formulado ningún deseo.
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {deseos.slice(0, 10).map((deseo) => (
                    <div key={deseo.id} className="border-l-2 border-gold/40 pl-3 py-1">
                      <p className="text-gold-light text-sm">{deseo.deseo}</p>
                      <p className="text-fog-dark text-xs mt-1">
                        {new Date(deseo.creado_en).toLocaleDateString('es-ES')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <HoraclesChat />
          </div>
        </div>
      </div>
    </div>
  )
}
