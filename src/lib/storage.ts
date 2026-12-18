import { CartaGuardada, CartaInput } from "@/types/carta";

// Almacén en memoria persistente durante la vida del proceso del servidor
// Se usa globalThis para mantener el estado ante Hot Module Replacement (HMR) en desarrollo
declare global {
  // eslint-disable-next-line no-var
  var __cartasEnMemoria: CartaGuardada[] | undefined;
}

const CARTAS_INICIALES: CartaGuardada[] = [
  {
    id: "carta-inicial-1",
    nombre: "Sofía M.",
    ciudad: "Santiago",
    carta: "Querido Santa, este año aprendí a andar en bicicleta sin rueditas y ayudé a mi hermanito menor. Solo deseo salud para mis abuelos y unos lápices de colores.",
    fecha: "12 de diciembre de 2026",
  },
  {
    id: "carta-inicial-2",
    nombre: "Mateo R.",
    ciudad: "Buenos Aires",
    carta: "¡Hola Santa! Te dejaré galletitas con chispas de chocolate y pasto para Rodolfo y los renos. Quisiera una pelota de fútbol para jugar con mis amigos.",
    fecha: "11 de diciembre de 2026",
  },
  {
    id: "carta-inicial-3",
    nombre: "Valentina G.",
    ciudad: "Madrid",
    carta: "Santa, te quiero mucho. Mis papás dicen que he sido muy buena estudiante. Deseo que todos los niños del mundo tengan una rica cena de Navidad.",
    fecha: "10 de diciembre de 2026",
  },
];

function getCartasStore(): CartaGuardada[] {
  if (!globalThis.__cartasEnMemoria) {
    globalThis.__cartasEnMemoria = [...CARTAS_INICIALES];
  }
  return globalThis.__cartasEnMemoria;
}

export function guardarCarta(input: CartaInput): CartaGuardada {
  const store = getCartasStore();

  const nuevaCarta: CartaGuardada = {
    id: `carta-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    nombre: input.nombre.trim(),
    ciudad: input.ciudad.trim(),
    carta: input.carta.trim(),
    fecha: new Date().toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
  };

  // Insertar al inicio para que las más recientes aparezcan primero
  store.unshift(nuevaCarta);

  return nuevaCarta;
}

export function obtenerCartasRecientes(limite: number = 20): CartaGuardada[] {
  const store = getCartasStore();
  return store.slice(0, limite);
}
