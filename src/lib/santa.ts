import { CartaInput, RespuestaSanta } from "@/types/carta";

// Duendes encargados del correo postal polar
const DUENDES = [
  "Alabaster Bola de Nieve (Archivero Mayor)",
  "Pepper Minstix (Guardián del Buzón Secreto)",
  "Sugarplum Mary (Jefa de Dulces y Correspondencia)",
  "Shinny Upatree (Elfo Decano del Taller)",
  "Wunorse Openslae (Diseñador del Trineo)",
  "Bushy Evergreen (Inventor de Juguetes)",
];

const SELLOS = [
  "SELLO POLAR OFICIAL ★ CORREO CERTIFICADO",
  "TALLER DEL POLO NORTE ★ APROBADO CON AMOR",
  "VUELO NOCTURNO EXPRESO ★ REVISADO POR RODOLFO",
  "ESTRELLA DEL POLO NORTE ★ ALTA PRIORIDAD",
];

interface PlantillaContext {
  nombre: string;
  ciudad: string;
  carta: string;
}

// Plantillas festivas en español diseñadas con calidez y espíritu navideño
const PLANTILLAS_SANTA: Array<(ctx: PlantillaContext) => string> = [
  ({ nombre, ciudad }) =>
    `¡Ho, ho, ho, mi querido(a) ${nombre}! 

Qué alegría tan inmensa me dio recibir tu carta directamente desde ${ciudad}. La leí sentado junto a la chimenea mientras la señora Claus preparaba un chocolate caliente con malvaviscos. 

Te cuento que aquí en el Polo Norte estamos trabajando a toda marcha: los elfos están afinando los últimos detalles en el taller de juguetes y Rodolfo no deja de pulir su brillante nariz roja para iluminar nuestro camino a través de la noche estrellada hasta ${ciudad}.

Muchas gracias de corazón por tomarte el tiempo de escribirme con tanta ternura. Tus palabras nos llenan de ilusión. Sigue manteniendo ese espíritu bondadoso y sonríe siempre.

¡Te envío un abrazo muy fuerte con olor a pino y canela!`,

  ({ nombre, ciudad }) =>
    `¡Hola, ${nombre}! ¡Ho, ho, ho! 

¡Tu mensaje llegó volando directo al buzón central del Polo Norte! El duende Alabaster Bola de Nieve me la entregó con una sonrisa enorme diciendo: "¡Santa, esta carta viene con mucho amor desde ${ciudad}!".

Quiero agradecerte profundamente por compartir tus deseos y pensamientos conmigo. En este preciso momento, los renos están practicando sus despegues en la pista de hielo, y nuestro trineo dorado ya está casi listo para el gran viaje de Nochebuena hacia tu hogar.

Recuerda que la magia más grande de la Navidad no viene envuelta en paquetes, sino en el cariño que compartes con tus seres queridos. ¡Sigue brillando como la estrella más alta del árbol!`,

  ({ nombre, ciudad }) =>
    `¡Saludos festivos desde el frío y mágico Polo Norte, querido(a) ${nombre}!

¡No te imaginas la emoción que sentimos al abrir tu carta procedente de ${ciudad}! Justo estábamos haciendo una pausa con los elfos para hornear galletas de jengibre cuando sonó la campanita del correo polar.

He guardado tu carta en mi libro dorado de personas especiales. Rodolfo me pidió que te mandara un guiño especial (su nariz brilló el doble al escuchar tu nombre) y ya tenemos marcada la ruta hacia ${ciudad} en nuestro gran mapa de vuelo.

Gracias por recordarnos por qué amamos tanto esta época del año. Prepárate para una noche llena de sorpresas, risas y mucho amor en familia.`,

  ({ nombre, ciudad }) =>
    `¡Ho, ho, ho! ¡Qué gran sorpresa recibir noticias tuyas, ${nombre}!

Leer tu carta trajo una calidez maravillosa a nuestra cabaña en medio de la nieve del Polo Norte. Saber cómo estás allá en ${ciudad} llena de entusiasmo a todos los pequeños artesanos del taller, que no paran de martillar y envolver regalos con cintas doradas.

Agradezco mucho tu carta y la sinceridad de tus palabras. El trineo mágico ya tiene sus cascabeles lustrados y afinados para que suene esa melodía de paz cuando sobrevolemos tu ciudad.

Sigue portándote genial, ayuda a los demás y conserva esa magia en tu corazón todos los días del año.`,

  ({ nombre, ciudad }) =>
    `¡Queridísimo(a) ${nombre}! ¡Un gran y cálido ¡Ho, ho, ho! para ti!

Las auroras boreales han estado danzando en el cielo polar esta noche, pero nada brilló tanto como la carta que nos enviaste desde ${ciudad}. Cuando la leí en voz alta, todos los elfos y renos aplaudieron de alegría.

Muchas gracias por escribirnos con tanto cariño. Rodolfo y yo hemos estado revisando el trineo y asegurando los arreos mágicos para llegar sin contratiempos a tu hermosa tierra. 

Que nunca te falte la ilusión, la bondad y los abrazos sinceros en estas fiestas. ¡Nos vemos muy pronto desde los tejados nevados!`,
];

/**
 * Genera la respuesta oficial de Santa Claus.
 * 
 * NOTA PARA DESARROLLADORES:
 * Esta función está diseñada de forma modular y asíncrona.
 * Para conectar un modelo de Inteligencia Artificial (ej. Google Gemini API):
 * 1. Instala el SDK correspondiente (ej. @google/genai o similar).
 * 2. Reemplaza la selección de plantilla por una llamada al LLM con un prompt del estilo:
 *    "Eres Santa Claus respondiendo una carta de un niño/persona llamada {nombre} desde {ciudad}...".
 * 3. Mantén la firma y el formato de retorno `Promise<RespuestaSanta>`.
 */
export async function generarRespuesta({
  nombre,
  ciudad,
  carta,
}: CartaInput): Promise<RespuestaSanta> {
  const nombreLimpio = nombre.trim();
  const ciudadLimpia = ciudad.trim();
  const cartaLimpia = carta.trim();

  // Selección determinista o pseudoaleatoria de plantilla
  const indicePlantilla = Math.floor(Math.random() * PLANTILLAS_SANTA.length);
  const plantillaSeleccionada = PLANTILLAS_SANTA[indicePlantilla];

  const mensaje = plantillaSeleccionada({
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    carta: cartaLimpia,
  });

  const sello = SELLOS[Math.floor(Math.random() * SELLOS.length)];
  const duendeAsignado = DUENDES[Math.floor(Math.random() * DUENDES.length)];

  // Retornamos el objeto estructurado
  return {
    id: `santa-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    nombre: nombreLimpio,
    ciudad: ciudadLimpia,
    mensaje,
    fecha: new Date().toLocaleDateString("es-ES", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }),
    sello,
    duendeAsignado,
  };
}
