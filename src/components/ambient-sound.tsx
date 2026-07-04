'use client'

import { useState, useRef, useEffect } from 'react'

export function AmbientSound() {
  const [reproduciendo, setReproduciendo] = useState(false)
  const audioContextRef = useRef<AudioContext | null>(null)
  const oscillatorsRef = useRef<OscillatorNode[]>([])
  const gainNodesRef = useRef<GainNode[]>([])

  const iniciarSonido = () => {
    if (audioContextRef.current) return

    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()
    audioContextRef.current = audioContext

    const frecuencias = [55, 82.5, 110, 165]
    
    frecuencias.forEach((freq, index) => {
      const oscillator = audioContext.createOscillator()
      const gainNode = audioContext.createGain()
      
      oscillator.type = 'sine'
      oscillator.frequency.setValueAtTime(freq, audioContext.currentTime)
      
      gainNode.gain.setValueAtTime(0.02, audioContext.currentTime)
      
      const lfo = audioContext.createOscillator()
      const lfoGain = audioContext.createGain()
      lfo.frequency.setValueAtTime(0.1 + index * 0.05, audioContext.currentTime)
      lfoGain.gain.setValueAtTime(0.01, audioContext.currentTime)
      
      lfo.connect(lfoGain)
      lfoGain.connect(gainNode.gain)
      lfo.start()
      
      oscillator.connect(gainNode)
      gainNode.connect(audioContext.destination)
      
      oscillator.start()
      
      oscillatorsRef.current.push(oscillator)
      gainNodesRef.current.push(gainNode)
    })

    const bufferSize = 2 * audioContext.sampleRate
    const noiseBuffer = audioContext.createBuffer(1, bufferSize, audioContext.sampleRate)
    const output = noiseBuffer.getChannelData(0)
    
    for (let i = 0; i < bufferSize; i++) {
      output[i] = (Math.random() * 2 - 1) * 0.005
    }
    
    const whiteNoise = audioContext.createBufferSource()
    whiteNoise.buffer = noiseBuffer
    whiteNoise.loop = true
    
    const noiseGain = audioContext.createGain()
    noiseGain.gain.setValueAtTime(0.01, audioContext.currentTime)
    
    whiteNoise.connect(noiseGain)
    noiseGain.connect(audioContext.destination)
    whiteNoise.start()
    
    gainNodesRef.current.push(noiseGain)
    
    setReproduciendo(true)
  }

  const detenerSonido = () => {
    if (!audioContextRef.current) return

    oscillatorsRef.current.forEach(osc => {
      try {
        osc.stop()
      } catch (e) {}
    })
    
    gainNodesRef.current.forEach(gain => {
      try {
        gain.disconnect()
      } catch (e) {}
    })
    
    audioContextRef.current.close()
    audioContextRef.current = null
    oscillatorsRef.current = []
    gainNodesRef.current = []
    
    setReproduciendo(false)
  }

  const toggleSonido = () => {
    if (reproduciendo) {
      detenerSonido()
    } else {
      iniciarSonido()
    }
  }

  useEffect(() => {
    return () => {
      if (audioContextRef.current) {
        detenerSonido()
      }
    }
  }, [])

  return (
    <button
      onClick={toggleSonido}
      className={`px-3 py-1.5 text-sm border transition-all duration-500 ${
        reproduciendo 
          ? 'border-gold/80 bg-gold/20 text-gold-light shadow-[0_0_15px_rgba(201,169,97,0.4)]' 
          : 'border-gold/40 bg-horacles-surface/30 text-fog hover:border-gold/60 hover:bg-gold/10'
      }`}
      style={{ fontFamily: 'Cinzel, serif' }}
      title={reproduciendo ? 'Apagar sonido ambiental' : 'Encender sonido ambiental'}
    >
      {reproduciendo ? '🔊 ON' : '🔇 OFF'}
    </button>
  )
}