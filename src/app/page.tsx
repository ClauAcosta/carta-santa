"use client";

import { useState, useEffect, FormEvent, useCallback, useRef } from "react";
import { Star, Volume2, VolumeX, ChevronDown } from "lucide-react";
import FormularioCarta from "@/components/FormularioCarta";
import BuzonPostal, { PestanaBuzon } from "@/components/BuzonPostal";
import { CartaGuardada, RespuestaSanta, ApiResponseCartas, ApiResponseEnvio } from "@/types/carta";

const COPOS = [
  { left: "4%", size: "14px", duration: "9s", delay: "0s" },
  { left: "11%", size: "18px", duration: "12s", delay: "2s" },
  { left: "18%", size: "12px", duration: "10s", delay: "4s" },
  { left: "26%", size: "16px", duration: "13s", delay: "1s" },
  { left: "34%", size: "13px", duration: "11s", delay: "3s" },
  { left: "43%", size: "19px", duration: "14s", delay: "0.5s" },
  { left: "52%", size: "14px", duration: "10s", delay: "5s" },
  { left: "61%", size: "17px", duration: "12s", delay: "2.5s" },
  { left: "69%", size: "12px", duration: "9.5s", delay: "1.5s" },
  { left: "77%", size: "18px", duration: "13.5s", delay: "3.5s" },
  { left: "85%", size: "14px", duration: "11s", delay: "0.8s" },
  { left: "93%", size: "16px", duration: "12.5s", delay: "4.2s" },
];

const MELODIA_NAVIDAD: Array<[number, number]> = [
  [659.25, 260], [659.25, 260], [659.25, 520],
  [659.25, 260], [659.25, 260], [659.25, 520],
  [659.25, 260], [783.99, 260], [523.25, 260], [587.33, 260], [659.25, 700],
  [698.46, 260], [698.46, 260], [698.46, 260], [698.46, 260],
  [698.46, 260], [659.25, 260], [659.25, 260], [659.25, 180], [659.25, 180],
  [587.33, 260], [587.33, 260], [659.25, 260], [587.33, 450], [783.99, 650],
];

export default function HomePage() {
  const [nombre, setNombre] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [carta, setCarta] = useState("");

  const [enviando, setEnviando] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [respuestaSanta, setRespuestaSanta] = useState<RespuestaSanta | null>(null);
  const [pestanaActiva, setPestanaActiva] = useState<PestanaBuzon>("postal");

  const [cartasRecientes, setCartasRecientes] = useState<CartaGuardada[]>([]);
  const [cargandoRecientes, setCargandoRecientes] = useState(false);

  const [musicaActiva, setMusicaActiva] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const notaIdxRef = useRef(0);
  const activaRef = useRef(false);

  const reproducirSiguienteNota = useCallback(() => {
    if (!activaRef.current || !audioCtxRef.current) return;

    const ctx = audioCtxRef.current;
    const [freq, dur] = MELODIA_NAVIDAD[notaIdxRef.current % MELODIA_NAVIDAD.length];
    notaIdxRef.current += 1;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, ctx.currentTime);

    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur / 1000);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur / 1000);

    timerRef.current = setTimeout(reproducirSiguienteNota, dur + 70);
  }, []);

  const toggleMusica = () => {
    if (musicaActiva) {
      activaRef.current = false;
      setMusicaActiva(false);
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioContext();
    }
    if (audioCtxRef.current.state === "suspended") {
      audioCtxRef.current.resume();
    }
    activaRef.current = true;
    setMusicaActiva(true);
    reproducirSiguienteNota();
  };

  useEffect(() => {
    return () => {
      activaRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
      if (audioCtxRef.current) audioCtxRef.current.close();
    };
  }, []);

  const cargarCartasRecientes = useCallback(async () => {
    setCargandoRecientes(true);
    try {
      const res = await fetch("/api/carta", { cache: "no-store" });
      if (res.ok) {
        const data: ApiResponseCartas = await res.json();
        setCartasRecientes(data.cartas);
      }
    } catch (err) {
      console.error("Error cargando cartas recientes:", err);
    } finally {
      setCargandoRecientes(false);
    }
  }, []);

  useEffect(() => {
    cargarCartasRecientes();
  }, [cargarCartasRecientes]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    const nombreTrim = nombre.trim();
    const ciudadTrim = ciudad.trim();
    const cartaTrim = carta.trim();

    if (nombreTrim.length === 0 || ciudadTrim.length === 0 || cartaTrim.length === 0) {
      setError("Por favor, completa tu nombre, tu ciudad y tu carta antes de enviarla.");
      return;
    }

    if (cartaTrim.length > 500) {
      setError("Tu carta no puede superar los 500 caracteres.");
      return;
    }

    setEnviando(true);
    setPestanaActiva("postal");

    try {
      const [res] = await Promise.all([
        fetch("/api/carta", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            nombre: nombreTrim,
            ciudad: ciudadTrim,
            carta: cartaTrim,
          }),
        }),
        new Promise((resolve) => setTimeout(resolve, 1100)),
      ]);

      const data = await res.json();

      if (!res.ok) {
        setError(data.error ?? "Ocurrió un error al enviar tu carta.");
        setEnviando(false);
        return;
      }

      const envioExitoso = data as ApiResponseEnvio;
      setRespuestaSanta(envioExitoso.respuesta);
      setCarta("");
      await cargarCartasRecientes();
    } catch (err) {
      console.error("Error en envío:", err);
      setError("No pudimos conectar con el Polo Norte. Verifica tu conexión e intenta de nuevo.");
    } finally {
      setEnviando(false);
    }
  };

  const handleNuevaCarta = () => {
    setRespuestaSanta(null);
    setError(null);
    setCarta("");
  };

  const irAlBuzon = () => {
    const el = document.getElementById("buzon");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen snow-bg flex flex-col relative overflow-x-hidden">
      {/* Nieve cayendo */}
      {COPOS.map((copo, idx) => (
        <span
          key={idx}
          aria-hidden="true"
          className="snowflake-drop"
          style={{
            left: copo.left,
            fontSize: copo.size,
            animationDuration: copo.duration,
            animationDelay: copo.delay,
          }}
        >
          ❄
        </span>
      ))}

      {/* Portada Editorial 3D a pantalla completa */}
      <section className="relative min-h-[88vh] flex items-center border-b border-amber-400/35 overflow-hidden">
        <img
          src="/portada.jpg"
          alt="Taller navideño de Santa Claus"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#2b050d]/95 via-[#2b050d]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#2b050d] via-transparent to-black/30" />

        {/* Botón de música en la esquina superior derecha */}
        <button
          type="button"
          onClick={toggleMusica}
          className="absolute right-6 top-6 z-20 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-black/45 hover:bg-black/65 border border-amber-300/60 text-amber-200 text-xs font-semibold backdrop-blur-md transition"
        >
          {musicaActiva ? (
            <>
              <Volume2 className="w-4 h-4 text-amber-300" />
              <span>Música: ON</span>
            </>
          ) : (
            <>
              <VolumeX className="w-4 h-4 text-amber-200/80" />
              <span>Música navideña</span>
            </>
          )}
        </button>

        {/* Título editorial a la izquierda */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 sm:px-10 py-16">
          <div className="max-w-xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/15 border border-amber-400/50 text-amber-300 text-xs font-semibold tracking-widest uppercase">
              <Star className="w-3.5 h-3.5 fill-amber-300 text-amber-300" />
              Servicio Postal Oficial • Polo Norte
            </div>

            <h1 className="text-4xl sm:text-6xl font-serif font-extrabold leading-tight text-amber-50 drop-shadow-lg">
              La Correspondencia de Santa
            </h1>

            <p className="text-base sm:text-lg text-amber-100/90 leading-relaxed">
              La casa de jengibre está encendida. Baja hasta el buzón, escribe tu carta y Santa Claus te responderá desde el taller mientras toma unos mates.
            </p>

            <button
              type="button"
              onClick={irAlBuzon}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-700 to-amber-600 hover:from-red-600 hover:to-amber-500 border border-amber-300/60 text-amber-50 font-semibold text-sm shadow-lg transition"
            >
              <span>Escribir mi carta</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </button>
          </div>
        </div>
      </section>

      {/* Sección II: Santa tomando mate + Buzón */}
      <main id="buzon" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
        {/* Banner con Santa 3D tomando mate */}
        <div className="mb-8 flex flex-col sm:flex-row items-center justify-center gap-5 bg-red-950/65 border border-amber-400/35 rounded-3xl p-5 backdrop-blur-md shadow-xl">
          <img
            src="/santa-mate.png"
            alt="Santa Claus tomando mate"
            className={`w-28 h-28 sm:w-32 sm:h-32 object-contain drop-shadow-2xl ${musicaActiva ? "animate-bounce" : ""
              }`}
          />
          <div className="text-center sm:text-left space-y-1 max-w-xl">
            <p className="text-xs font-semibold tracking-widest uppercase text-amber-300">
              Taller del Polo Norte • En vivo
            </p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-amber-50">
              Santa lee cada palabra junto al fuego
            </h2>
            <p className="text-sm text-amber-100/85">
              Entre mate y mate, Rodolfo y los elfos revisan tu carta para enviarte una respuesta única.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <div className="lg:col-span-5">
            <FormularioCarta
              nombre={nombre}
              ciudad={ciudad}
              carta={carta}
              onChangeNombre={setNombre}
              onChangeCiudad={setCiudad}
              onChangeCarta={setCarta}
              onSubmit={handleSubmit}
              enviando={enviando}
              error={error}
            />
          </div>

          <div className="lg:col-span-7">
            <BuzonPostal
              pestanaActiva={pestanaActiva}
              onCambiarPestana={setPestanaActiva}
              enviando={enviando}
              respuestaSanta={respuestaSanta}
              cartasRecientes={cartasRecientes}
              cargandoRecientes={cargandoRecientes}
              onRecargarRecientes={cargarCartasRecientes}
              onNuevaCarta={handleNuevaCarta}
            />
          </div>
        </div>
      </main>

      {/* Pie de página */}
      <footer className="border-t border-amber-400/25 bg-red-950/75 py-5 px-4 text-center text-xs text-amber-200/75 relative z-10">
        <p>
          Hecho con magia navideña en el Polo Norte 🎄 • La Correspondencia de Santa • Todos los deseos son bienvenidos
        </p>
      </footer>
    </div>
  );
}