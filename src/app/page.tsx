'use client'

import { HORACLES_CONFIG } from "@/config/horacles"
import { AnimatedBackground } from "@/components/animated-background"
import Link from "next/link"

export default function Home() {
  const config = HORACLES_CONFIG

  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <AnimatedBackground />
      <div className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <div className="mb-8 animate-fade-in-slow">
          <div className="inline-block relative">
            <div 
              className="w-32 h-32 mx-auto rounded-full border-2 border-gold/40 flex items-center justify-center animate-pulse-slow"
              style={{
                boxShadow: '0 0 40px rgba(201, 169, 97, 0.2), inset 0 0 40px rgba(201, 169, 97, 0.1)'
              }}
            >
              <div className="w-24 h-24 rounded-full border border-gold/60 flex items-center justify-center">
                <span className="text-5xl text-gold animate-glow" style={{ fontFamily: 'Cinzel, serif' }}>
                  ✦
                </span>
              </div>
            </div>
          </div>
        </div>

        <h1 
          className="text-6xl md:text-7xl font-bold mb-4 text-gold-light tracking-widest animate-fade-in"
          style={{ 
            fontFamily: 'Cinzel, serif',
            textShadow: '0 0 30px rgba(201, 169, 97, 0.4)'
          }}
        >
          {config.nombre}
        </h1>

        <p 
          className="text-xl md:text-2xl text-fog-light mb-12 tracking-wide animate-fade-in"
          style={{ 
            fontFamily: 'Cormorant Garamond, serif',
            fontStyle: 'italic',
            animationDelay: '0.3s',
            animationFillMode: 'both'
          }}
        >
          {config.titulo}
        </p>

        <div className="flex items-center justify-center gap-4 mb-12 animate-fade-in" style={{ animationDelay: '0.6s', animationFillMode: 'both' }}>
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold/60" />
          <span className="text-gold text-2xl">❖</span>
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold/60" />
        </div>

        <p 
          className="text-2xl md:text-3xl text-gold-light mb-6 animate-fade-in"
          style={{ 
            fontFamily: 'Cormorant Garamond, serif',
            animationDelay: '0.9s',
            animationFillMode: 'both'
          }}
        >
          {config.bienvenida.saludo}
        </p>

        <p 
          className="text-lg md:text-xl text-fog-light mb-4 leading-relaxed max-w-2xl mx-auto animate-fade-in"
          style={{ 
            fontFamily: 'Cormorant Garamond, serif',
            animationDelay: '1.2s',
            animationFillMode: 'both'
          }}
        >
          {config.bienvenida.mensaje}
        </p>

        <p 
          className="text-base md:text-lg text-fog mb-12 italic animate-fade-in"
          style={{ 
            fontFamily: 'Cormorant Garamond, serif',
            animationDelay: '1.5s',
            animationFillMode: 'both'
          }}
        >
          {config.bienvenida.invitacion}
        </p>

        <div 
          className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fade-in"
          style={{ animationDelay: '1.8s', animationFillMode: 'both' }}
        >
          <Link
            href="/login"
            className="group relative px-8 py-3 bg-gold/10 border border-gold/60 text-gold-light hover:bg-gold/20 hover:border-gold transition-all duration-500 tracking-wider text-lg"
            style={{ fontFamily: 'Cinzel, serif' }}
          >
            <span className="relative z-10">{config.bienvenida.botonEntrar}</span>
            <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/10 transition-all duration-500" />
          </Link>
        </div>

        <div 
          className="mt-20 text-fog-dark text-sm tracking-widest animate-fade-in"
          style={{ 
            fontFamily: 'Cinzel, serif',
            animationDelay: '2.1s',
            animationFillMode: 'both'
          }}
        >
          — Los hilos del destino se entretejen —
        </div>
      </div>
    </div>
  )
}