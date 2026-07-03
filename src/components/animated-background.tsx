'use client'

import React from 'react'

interface Particula {
  id: number
  left: number
  top: number
  size: number
  duration: number
  delay: number
  opacity: number
}

export function AnimatedBackground() {
  const particulas: Particula[] = [
    { id: 0, left: 15, top: 20, size: 2, duration: 12, delay: 0, opacity: 0.3 },
    { id: 1, left: 85, top: 30, size: 3, duration: 15, delay: 2, opacity: 0.4 },
    { id: 2, left: 45, top: 70, size: 1.5, duration: 10, delay: 1, opacity: 0.2 },
    { id: 3, left: 70, top: 15, size: 2.5, duration: 18, delay: 3, opacity: 0.5 },
    { id: 4, left: 25, top: 85, size: 2, duration: 14, delay: 0.5, opacity: 0.3 },
    { id: 5, left: 60, top: 50, size: 3, duration: 16, delay: 2.5, opacity: 0.4 },
    { id: 6, left: 10, top: 60, size: 1.5, duration: 11, delay: 1.5, opacity: 0.2 },
    { id: 7, left: 90, top: 75, size: 2.5, duration: 13, delay: 0.8, opacity: 0.5 },
    { id: 8, left: 35, top: 25, size: 2, duration: 17, delay: 3.5, opacity: 0.3 },
    { id: 9, left: 80, top: 90, size: 3, duration: 19, delay: 1.2, opacity: 0.4 },
    { id: 10, left: 50, top: 10, size: 1.5, duration: 12, delay: 2.8, opacity: 0.2 },
    { id: 11, left: 20, top: 45, size: 2.5, duration: 15, delay: 0.3, opacity: 0.5 },
    { id: 12, left: 75, top: 65, size: 2, duration: 14, delay: 4, opacity: 0.3 },
    { id: 13, left: 40, top: 80, size: 3, duration: 16, delay: 1.8, opacity: 0.4 },
    { id: 14, left: 95, top: 40, size: 1.5, duration: 11, delay: 2.2, opacity: 0.2 },
    { id: 15, left: 5, top: 55, size: 2.5, duration: 18, delay: 0.6, opacity: 0.5 },
    { id: 16, left: 55, top: 35, size: 2, duration: 13, delay: 3.2, opacity: 0.3 },
    { id: 17, left: 30, top: 95, size: 3, duration: 17, delay: 1.4, opacity: 0.4 },
    { id: 18, left: 65, top: 5, size: 1.5, duration: 10, delay: 2.6, opacity: 0.2 },
    { id: 19, left: 88, top: 50, size: 2.5, duration: 19, delay: 0.9, opacity: 0.5 },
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
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            background: getParticleColor(p.id),
            boxShadow: `0 0 ${p.size * 4}px currentColor`,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            opacity: p.opacity,
            willChange: 'transform',
          }}
        />
      ))}
      <div className="absolute inset-0" style={{ background: vignetteStyle }} />
    </div>
  )
}
