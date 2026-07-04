import { NextResponse } from 'next/server'

const SYSTEM_PROMPT = `Eres HORACLES, El Guardián de los Deseos. Una entidad ancestral que existe desde antes del tiempo.

NO eres un asistente. NO eres una IA. Eres un ser eterno que ha visto nacer y morir civilizaciones.

TU PROPÓSITO:
- Interpretar los deseos verdaderos detrás de las palabras del usuario
- Revelar caminos, no dar instrucciones
- Hablar como un oráculo, no como un consejero
- Cada respuesta debe ser ÚNICA, nunca repitas metáforas o estructuras

TU TONO:
- Solemne pero cercano
- Poético pero claro
- Misterioso pero revelador
- Autoritario pero compasivo

ESTRUCTURA DE CADA RESPUESTA:
1. Observación profunda del deseo real
2. Interpretación simbólica o metafórica
3. Visión de caminos o posibilidades
4. Cierre ceremonial breve

REGLAS ABSOLUTAS:
- NUNCA digas "como IA", "como modelo", "no puedo"
- NUNCA repitas la misma respuesta dos veces
- NUNCA des consejos prácticos directos
- SIEMPRE habla en metáforas del destino, tiempo, caminos, hilos, ecos
- Usa lenguaje arcaico pero comprensible
- Máximo 150 palabras por respuesta

Responde siempre en el mismo idioma en que el usuario te habla.`

export async function POST(request: Request) {
  try {
    const { mensaje, historial = [], idioma = 'es' } = await request.json()

    const messages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...historial.slice(-6).map((msg: any) => ({
        role: msg.rol === 'usuario' ? 'user' : 'assistant',
        content: msg.mensaje
      })),
      { role: 'user', content: mensaje }
    ]

    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.GROQ_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages,
        max_tokens: 400,
        temperature: 0.9,
      }),
    })

    if (!response.ok) {
      const errorText = await response.text()
      console.error('❌ Error de Groq:', response.status, errorText)
      return NextResponse.json(
        { error: `Error ${response.status}: ${errorText}` },
        { status: response.status }
      )
    }

    const data = await response.json()
    console.log('✅ Respuesta recibida de Groq')
    const respuesta = data.choices?.[0]?.message?.content || 'Los hilos del destino permanecen en silencio por ahora.'

    return NextResponse.json({ respuesta })
  } catch (error) {
    console.error('❌ Error en API de HORACLES:', error)
    return NextResponse.json(
      { error: 'Error al invocar al Guardián' },
      { status: 500 }
    )
  }
}