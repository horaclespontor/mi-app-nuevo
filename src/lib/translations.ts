export const translations = {
  es: {
    dashboard: {
      titulo: 'HORACLES',
      subtitulo: 'El Guardián de los Deseos',
      abandonar: 'Abandonar el Santuario',
      tuVinculo: 'Tu Vínculo',
      alias: 'Alias',
      rango: 'Rango',
      visitas: 'Visitas',
      idioma: 'Idioma',
      historialDeseos: 'Historial de Deseos',
      sinDeseos: 'Aún no has formulado ningún deseo.',
      conversacion: 'Conversación con HORACLES',
      formulaDeseo: 'Formula tu deseo o comparte tus pensamientos',
      enviar: 'Enviar',
      borrarHistorial: 'Borrar Historial',
      confirmarBorrado: '¿Estás seguro de que deseas borrar todo tu historial de deseos? Esta acción no se puede deshacer.',
      historialBorrado: 'Tu historial ha sido purificado.',
      sinNombre: 'Sin nombre',
      visitasYDeseos: 'visitas · deseos',
    },
    chat: {
      esperando: 'El santuario espera tu primera palabra...',
      placeholder: 'Escribe tu mensaje...',
      error: 'Los hilos del destino se han entrelazado de forma inesperada. Intenta de nuevo en unos momentos.',
    }
  },
  en: {
    dashboard: {
      titulo: 'HORACLES',
      subtitulo: 'The Guardian of Desires',
      abandonar: 'Leave the Sanctuary',
      tuVinculo: 'Your Bond',
      alias: 'Alias',
      rango: 'Rank',
      visitas: 'Visits',
      idioma: 'Language',
      historialDeseos: 'Desires History',
      sinDeseos: 'You have not yet formulated any desire.',
      conversacion: 'Conversation with HORACLES',
      formulaDeseo: 'Formulate your desire or share your thoughts',
      enviar: 'Send',
      borrarHistorial: 'Clear History',
      confirmarBorrado: 'Are you sure you want to erase all your desire history? This action cannot be undone.',
      historialBorrado: 'Your history has been purified.',
      sinNombre: 'No name',
      visitasYDeseos: 'visits · desires',
    },
    chat: {
      esperando: 'The sanctuary awaits your first word...',
      placeholder: 'Write your message...',
      error: 'The threads of destiny have become unexpectedly entangled. Try again in a moment.',
    }
  }
}

export type Language = 'es' | 'en'

export function getTranslation(lang: Language) {
  return translations[lang]
}
