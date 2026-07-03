'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { crearPerfil } from '@/lib/database'
import { useRouter } from 'next/navigation'
import { AnimatedBackground } from '@/components/animated-background'
import { HORACLES_CONFIG } from '@/config/horacles'

export default function LoginPage() {
  const config = HORACLES_CONFIG.login
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [modo, setModo] = useState<'login' | 'registro'>('login')
  const [error, setError] = useState('')
  const router = useRouter()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    if (modo === 'registro') {
      const { data, error } = await supabase.auth.signUp({ email, password })
      if (error) {
        setError(error.message)
      } else if (data.user) {
        await crearPerfil(data.user.id, email)
        alert('¡El vínculo ha sido forjado! Ya puedes entrar al santuario.')
        setModo('login')
      }
    } else {
      const { data, error } = await supabase.auth.signInWithPassword({ email, password })
      if (error) {
        setError(error.message)
      } else if (data.user) {
        router.push('/dashboard')
      }
    }
    setLoading(false)
  }

  const esLogin = modo === 'login'

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10 w-full max-w-md">
        <div className="flex justify-center mb-8">
          <div 
            className="w-20 h-20 rounded-full border border-gold/60 flex items-center justify-center animate-pulse-slow"
            style={{ boxShadow: '0 0 30px rgba(201, 169, 97, 0.2)' }}
          >
            <span className="text-3xl text-gold animate-glow">✦</span>
          </div>
        </div>

        <h1 
          className="text-center text-3xl text-gold-light mb-2 tracking-wider"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          {HORACLES_CONFIG.nombre}
        </h1>
        
        <p 
          className="text-center text-fog-light mb-8 italic text-lg"
          style={{ fontFamily: 'Cormorant Garamond, serif' }}
        >
          {esLogin ? config.tituloLogin : config.tituloRegistro}
        </p>

        <div className="flex items-center justify-center gap-3 mb-8">
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold">❖</span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <div 
          className="p-8 border border-gold/30 bg-horacles-surface/50 backdrop-blur-sm"
          style={{ boxShadow: '0 0 40px rgba(107, 70, 193, 0.1)' }}
        >
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label 
                htmlFor="email" 
                className="block text-gold-light mb-2 tracking-wide text-sm"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {config.labelEmail}
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={config.placeholderEmail}
                required
                className="w-full px-4 py-3 bg-horacles-background/50 border border-gold/30 text-gold-light placeholder-fog-dark focus:outline-none focus:border-gold transition-colors"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px' }}
              />
            </div>

            <div>
              <label 
                htmlFor="password" 
                className="block text-gold-light mb-2 tracking-wide text-sm"
                style={{ fontFamily: 'Cinzel, serif' }}
              >
                {config.labelPassword}
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={config.placeholderPassword}
                required
                className="w-full px-4 py-3 bg-horacles-background/50 border border-gold/30 text-gold-light placeholder-fog-dark focus:outline-none focus:border-gold transition-colors"
                style={{ fontFamily: 'Cormorant Garamond, serif', fontSize: '16px' }}
              />
            </div>

            {error && (
              <div className="p-3 border border-red-900/50 bg-red-950/30 text-red-300 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 bg-gold/10 border border-gold/60 text-gold-light hover:bg-gold/20 hover:border-gold transition-all duration-500 tracking-wider disabled:opacity-50"
              style={{ fontFamily: 'Cinzel, serif' }}
            >
              {loading ? 'Invocando...' : (esLogin ? config.botonLogin : config.botonRegistro)}
            </button>

            <button
              type="button"
              onClick={() => setModo(esLogin ? 'registro' : 'login')}
              className="w-full py-2 text-fog hover:text-gold-light transition-colors italic"
              style={{ fontFamily: 'Cormorant Garamond, serif' }}
            >
              {esLogin ? config.cambiarARegistro : config.cambiarALogin}
            </button>
          </form>
        </div>

        <div 
          className="mt-8 text-center text-fog-dark text-xs tracking-widest"
          style={{ fontFamily: 'Cinzel, serif' }}
        >
          — El velo se abre para quien busca —
        </div>
      </div>
    </div>
  )
}