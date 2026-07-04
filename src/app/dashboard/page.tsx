'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { obtenerPerfil, obtenerDeseos, actualizarIdioma, borrarHistorial } from '@/lib/database'
import { obtenerNombreRango } from '@/types/database'
import type { Perfil, Deseo } from '@/types/database'
import type { Language } from '@/lib/translations'
import { getTranslation } from '@/lib/translations'
import { useRouter } from 'next/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { HoraclesChat } from '@/components/horacles-chat'
import { HORACLES_CONFIG } from '@/config/horacles'
import { AmbientSound } from '@/components/ambient-sound'

export default function Dashboard() {
  const [perfil, setPerfil] = useState<Perfil | null>(null)
  const [deseos, setDeseos] = useState<Deseo[]>([])
  const [cargando, setCargando] = useState(true)
  const [idioma, setIdioma] = useState<Language>('es')
  const [borrando, setBorrando] = useState(false)
  const router = useRouter()

  const t = getTranslation(idioma)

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
        setIdioma(perfilData.idioma as Language)
      }

      const deseosData = await obtenerDeseos(session.user.id)
      setDeseos(deseosData)

      setCargando(false)
    }

    verificar()
  }, [router])

  const cambiarIdioma = async () => {
    if (!perfil) return
    
    const nuevoIdioma = idioma === 'es' ? 'en' : 'es'
    await actualizarIdioma(perfil.id, nuevoIdioma)
    setIdioma(nuevoIdioma)
    setPerfil({ ...perfil, idioma: nuevoIdioma })
  }

  const handleBorrarHistorial = async () => {
    if (!perfil) return
    
    if (!confirm(t.dashboard.confirmarBorrado)) return
    
    setBorrando(true)
    const exito = await borrarHistorial(perfil.id)
    
    if (exito) {
      setDeseos([])
      alert(t.dashboard.historialBorrado)
    }
    
    setBorrando(false)
  }

  const cerrarSesion = async () => {
    await supabase.auth.signOut()
    router.push('/login')
  }

  if (cargando) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-10 text-gold-light text-2xl" style={{ fontFamily: 'Cinzel, serif' }}>
          {idioma === 'es' ? 'Invocando tus memorias...' : 'Invoking your memories...'}
        </div>
      </div>
    )
  }

  if (!perfil) {
    return (
      <div className="relative min-h-screen flex items-center justify-center">
        <AnimatedBackground />
        <div className="relative z-10 text-gold-light text-2xl" style={{ fontFamily: 'Cinzel, serif' }}>
          {idioma === 'es' ? 'No se encontró tu vínculo.' : 'Your bond was not found.'}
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
              {t.dashboard.titulo}
            </h1>
            <p className="text-fog-light italic" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
              {t.dashboard.subtitulo}
            </p>
          </div>
<div className="flex gap-2">
  <button
    onClick={cambiarIdioma}
    className="group relative px-3 py-1.5 bg-gradient-to-br from-gold/10 to-mystic/10 border border-gold/50 text-gold-light text-sm hover:border-gold hover:shadow-[0_0_15px_rgba(201,169,97,0.4)] transition-all duration-500 overflow-hidden"
    style={{ fontFamily: 'Cinzel, serif' }}
  >
    <span className="relative z-10">{idioma === 'es' ? '🇬🇧 EN' : '🇪🇸 ES'}</span>
    <div className="absolute inset-0 bg-gradient-to-br from-gold/0 via-gold/20 to-gold/0 group-hover:from-gold/20 group-hover:to-mystic/20 transition-all duration-500" />
  </button>
  <AmbientSound />
  <button
    onClick={cerrarSesion}
    className="group relative px-3 py-1.5 bg-gradient-to-br from-red-950/30 to-horacles-surface/50 border border-red-900/60 text-red-300 text-sm hover:border-red-700 hover:shadow-[0_0_15px_rgba(220,38,38,0.3)] transition-all duration-500 overflow-hidden"
    style={{ fontFamily: 'Cinzel, serif' }}
  >
    <span className="relative z-10">{t.dashboard.abandonar}</span>
    <div className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-800/20 to-red-900/0 group-hover:from-red-900/20 group-hover:to-red-800/30 transition-all duration-500" />
  </button>
</div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <div className="border border-gold/30 bg-horacles-surface/50 backdrop-blur-sm p-6">
              <h2 className="text-2xl text-gold-light mb-4" style={{ fontFamily: 'Cinzel, serif' }}>
                {t.dashboard.tuVinculo}
              </h2>
              
              <div className="space-y-3 text-fog-light">
                <div>
                  <p className="text-sm text-fog-dark mb-1">{t.dashboard.alias}</p>
                  <p className="text-lg">{perfil.alias || t.dashboard.sinNombre}</p>
                </div>
                <div>
                  <p className="text-sm text-fog-dark mb-1">{t.dashboard.rango}</p>
                  <p className="text-lg text-gold">{rangoNombre}</p>
                  <p className="text-xs text-fog-dark mt-1">
                    {perfil.visitas} {t.dashboard.visitasYDeseos.split('·')[0].trim()} · {deseos.length} {t.dashboard.visitasYDeseos.split('·')[1].trim()}
                  </p>
                </div>
                <div>
                  <p className="text-sm text-fog-dark mb-1">{t.dashboard.idioma}</p>
                  <p className="text-lg">{idioma.toUpperCase()}</p>
                </div>
              </div>
            </div>

            <div className="border border-gold/30 bg-horacles-surface/50 backdrop-blur-sm p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl text-gold-light" style={{ fontFamily: 'Cinzel, serif' }}>
                  {t.dashboard.historialDeseos}
                </h2>
                {deseos.length > 0 && (
                  <button
  onClick={handleBorrarHistorial}
  disabled={borrando}
  className="group relative px-4 py-2 text-sm bg-gradient-to-br from-red-950/40 to-horacles-surface/30 border-2 border-red-900/60 text-red-300 hover:border-red-700 hover:shadow-[0_0_15px_rgba(220,38,38,0.4)] transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden"
  style={{ fontFamily: 'Cinzel, serif' }}
>
  <span className="relative z-10">{borrando ? '⏳' : '🗑️'} {borrando ? '...' : t.dashboard.borrarHistorial}</span>
  <div className="absolute inset-0 bg-gradient-to-br from-red-900/0 via-red-800/20 to-red-900/0 group-hover:from-red-900/20 group-hover:to-red-800/30 transition-all duration-500" />
</button>
                )}
              </div>
              
              {deseos.length === 0 ? (
                <p className="text-fog italic text-sm" style={{ fontFamily: 'Cormorant Garamond, serif' }}>
                  {t.dashboard.sinDeseos}
                </p>
              ) : (
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {deseos.slice(0, 10).map((deseo) => (
                    <div key={deseo.id} className="border-l-2 border-gold/40 pl-3 py-1">
                      <p className="text-gold-light text-sm">{deseo.deseo}</p>
                      <p className="text-fog-dark text-xs mt-1">
                        {new Date(deseo.creado_en).toLocaleDateString(idioma === 'es' ? 'es-ES' : 'en-US')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-2">
            <HoraclesChat idioma={idioma} onDeseoCreado={() => {
              obtenerDeseos(perfil.id).then(setDeseos)
            }} />
          </div>
        </div>
      </div>
    </div>
  )
}