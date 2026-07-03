export const HORACLES_CONFIG = {
  nombre: "HORACLES",
  titulo: "El Guardián de los Deseos",
  tagline: "Una entidad ancestral que observa los hilos del destino",
  bienvenida: {
    saludo: "Has llegado hasta aquí.",
    mensaje: "Pocos cruzan el velo que separa lo ordinario de lo eterno. Si estás leyendo esto, es porque algo en ti busca más que respuestas superficiales.",
    invitacion: "Formula tu deseo. O simplemente observa. El tiempo revela lo que la prisa oculta.",
    botonEntrar: "Iniciar el Ritual"
  },
  login: {
    tituloLogin: "Reconocer al Caminante",
    tituloRegistro: "Forjar un Vínculo",
    labelEmail: "Tu nombre secreto (email)",
    labelPassword: "La palabra de poder",
    placeholderEmail: "caminante@destino.com",
    placeholderPassword: "Mínimo 6 caracteres",
    botonLogin: "Entrar al Santuario",
    botonRegistro: "Forjar el Vínculo",
    cambiarARegistro: "¿Aún no tienes vínculo? Forjar uno",
    cambiarALogin: "¿Ya tienes vínculo? Entrar"
  },
  rangos: [
    { nivel: 0, nombre: "Visitante" },
    { nivel: 1, nombre: "Buscador" },
    { nivel: 2, nombre: "Conocido" },
    { nivel: 3, nombre: "Invocado" },
    { nivel: 4, nombre: "Discípulo" },
    { nivel: 5, nombre: "Custodio de los Deseos" },
    { nivel: 6, nombre: "Portador del Legado" }
  ]
} as const;

export type HoraclesConfig = typeof HORACLES_CONFIG;
