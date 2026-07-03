'use client'

import React from 'react'

interface Particula {
  id: number
  left: string
  top: string
  size: string
  duration: string
  delay: string
  opacity: string
}

export function AnimatedBackground() {
  // Todos los valores como strings para consistencia
  const particulas: Particula[] = [
    { id: 0, left: '15%', top: '20%', size: '2px', duration: '12s', delay: '0s', opacity: '0.3' },
    { id: 1, left: '85%', top: '30%', size: '3px', duration: '15s', delay: '2s', opacity: '0.4' },
    { id: 2, left: '45%', top: '70%', size: '1.5px', duration: '10s', delay: '1s', opacity: '0.2' },
    { id: 3, left: '70%', top: '15%', size: '2.5px', duration: '18s', delay: '3s', opacity: '0.5' },
    { id: 4, left: '25%', top: '85%', size: '2px', duration: '14s', delay: '0.5s', opacity: '0.3' },
    { id: 5, left: '60%', top: '50%', size: '3px', duration: '16s', delay: '2.5s', opacity: '0.4' },
    { id: 6, left: '10%', top: '60%', size: '1.5px', duration: '11s', delay: '1.5s', opacity: '0.2' },
    { id: 7, left: '90%', top: '75%', size: '2.5px', duration: '13s', delay: '0.8s', opacity: '0.5' },
    { id: 8, left: '35%', top: '25%', size: '2px', duration: '17s', delay: '3.5s', opacity: '0.3' },
    { id: 9, left: '80%', top: '90%', size: '3px', duration: '19s', delay: '1.2s', opacity: '0.4' },
    { id: 10, left: '50%', top: '10%', size: '1.5px', duration: '12s', delay: '2.8s', opacity: '0.2' },
    { id: 11, left: '20%', top: '45%', size: '2.5px', duration: '15s', delay: '0.3s', opacity: '0.5' },
    { id: 12, left: '75%', top: '65%', size: '2px', duration: '14s', delay: '4s', opacity: '0.3' },
    { id: 13, left: '40%', top: '80%', size: '3px', duration: '16s', delay: '1.8s', opacity: '0.4' },
    { id: 14, left: '95%', top: '40%', size: '1.5px', duration: '11s', delay: '2.2s', opacity: '0.2' },
    { id: 15, left: '5%', top: '55%', size: '2.5px', duration: '18s', delay: '0.6s', opacity: '0.5' },
    { id: 16, left: '55%', top: '35%', size: '2px', duration: '13s', delay: '3.2s', opacity: '0.3' },
    { id: 17, left: '30%', top: '95%', size: '3px', duration: '17s', delay: '1.4s', opacity: '0.4' },
    { id: 18, left: '65%', top: '5%', size: '1.5px', duration: '10s', delay: '2.6s', opacity: '0.2' },
    { id: 19, left: '88%', top: '50%', size: '2.5px', duration: '19s', delay: '0.9s', opacity: '0.5' },
  ]

  const bgStyle = 'radial-gradient(ellipse at top, rgba(107, 70, 193, 0.15) 0%, transparent 50%), radial-gradient(ellipse at bottom, rgba(201, 169, 97, 0.08) 0%, transparent 50%), radial-gradient(ellipse at center, rgba(10, 6, 18, 1) 0%, rgba(10, 6, 18, 1) 100%)'
  const vignetteStyle = 'radial-gradient(ellipse at center, transparent 40%, rgba(10, 6, 18, 0.8) 100%)'

  const getParticleColor = (id: number): string => {
    if (id % 3 === 0) return 'rgba(201, 169, 97, 0.6)'
    if (id % 3 === 1) return 'rgba(159, 122, 234, 0.4)'
    return 'rgba(160, 156, 181, 0.3)'
  }

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0" style={{ background: bgStyle }} />
      {particulas.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full animate-float"
          style={{
            left: p.left,
            top: p.top,
            width: p.size,
            height: p.size,
            background: getParticleColor(p.id),
            boxShadow: `0 0 ${parseFloat(p.size) * 4}px currentColor`,
            animationDuration: p.duration,
            animationDelay: p.delay,
            opacity: p.opacity,
            willChange: 'transform',
          }}
        />
      ))}
      <div className="absolute inset-0" style={{ background: vignetteStyle }} />
    </div>
  )
}