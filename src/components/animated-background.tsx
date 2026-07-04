'use client'

import { useEffect, useRef } from 'react'

interface Star {
  x: number
  y: number
  size: number
  speed: number
  opacity: number
  color: string
  twinkleSpeed: number
  twinkleOffset: number
}

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>()
  const starsRef = useRef<Star[]>([])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initStars()
    }

    const initStars = () => {
      const colors = [
        'rgba(201, 169, 97,',  // Dorado antiguo
        'rgba(159, 122, 234,', // Púrpura místico
        'rgba(255, 255, 255,', // Blanco
        'rgba(160, 156, 181,', // Gris plateado
        'rgba(220, 200, 150,', // Dorado claro
      ]

      const starCount = Math.floor((canvas.width * canvas.height) / 3000)
      
      starsRef.current = Array.from({ length: starCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.3 + 0.05,
        opacity: Math.random() * 0.8 + 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
        twinkleSpeed: Math.random() * 0.02 + 0.01,
        twinkleOffset: Math.random() * Math.PI * 2,
      }))
    }

    const drawBackground = () => {
      const gradient = ctx.createRadialGradient(
        canvas.width / 2,
        canvas.height / 2,
        0,
        canvas.width / 2,
        canvas.height / 2,
        canvas.width
      )
      gradient.addColorStop(0, '#0a0612')
      gradient.addColorStop(0.5, '#050308')
      gradient.addColorStop(1, '#000000')
      
      ctx.fillStyle = gradient
      ctx.fillRect(0, 0, canvas.width, canvas.height)
    }

    const drawStars = (time: number) => {
      starsRef.current.forEach((star) => {
        const twinkle = Math.sin(time * star.twinkleSpeed + star.twinkleOffset) * 0.5 + 0.5
        const currentOpacity = star.opacity * twinkle

        ctx.beginPath()
        ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2)
        ctx.fillStyle = `${star.color} ${currentOpacity})`
        ctx.fill()

        if (star.size > 1.5) {
          ctx.beginPath()
          ctx.arc(star.x, star.y, star.size * 2, 0, Math.PI * 2)
          ctx.fillStyle = `${star.color} ${currentOpacity * 0.3})`
          ctx.fill()
        }

        star.y += star.speed
        
        if (star.y > canvas.height) {
          star.y = 0
          star.x = Math.random() * canvas.width
        }
      })
    }

    const drawNebula = (time: number) => {
      const nebulaCount = 3
      
      for (let i = 0; i < nebulaCount; i++) {
        const x = (canvas.width * (i + 1)) / (nebulaCount + 1)
        const y = canvas.height / 2 + Math.sin(time * 0.0005 + i) * 50
        const radius = 200 + Math.sin(time * 0.0003 + i) * 50
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius)
        
        if (i % 2 === 0) {
          gradient.addColorStop(0, 'rgba(107, 70, 193, 0.03)')
          gradient.addColorStop(0.5, 'rgba(159, 122, 234, 0.02)')
          gradient.addColorStop(1, 'rgba(107, 70, 193, 0)')
        } else {
          gradient.addColorStop(0, 'rgba(201, 169, 97, 0.02)')
          gradient.addColorStop(0.5, 'rgba(201, 169, 97, 0.01)')
          gradient.addColorStop(1, 'rgba(201, 169, 97, 0)')
        }
        
        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }
    }

    const animate = (time: number) => {
      drawBackground()
      drawNebula(time)
      drawStars(time)
      animationRef.current = requestAnimationFrame(animate)
    }

    resizeCanvas()
    animate(0)

    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full"
      />
      <div 
        className="absolute inset-0" 
        style={{ 
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0, 0, 0, 0.6) 100%)' 
        }} 
      />
    </div>
  )
}
