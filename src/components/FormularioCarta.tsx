"use client";

import { FormEvent } from "react";
import { Send, Sparkles, User, MapPin, PenLine, AlertCircle } from "lucide-react";

const SUGERENCIAS_RAPIDAS = [
  "¡Este año me he portado muy bien y ayudé en casa! 🌟",
  "Deseo paz, salud y alegría para toda mi familia. ❤️",
  "Quiero pedirte un regalo sorpresa y te dejaré galletas. 🍪",
  "Mándale un abrazo gigante a Rodolfo y a los elfos. 🦌",
];

interface FormularioCartaProps {
  nombre: string;
  ciudad: string;
  carta: string;
  onChangeNombre: (val: string) => void;
  onChangeCiudad: (val: string) => void;
  onChangeCarta: (val: string) => void;
  onSubmit: (e: FormEvent) => void;
  enviando: boolean;
  error: string | null;
}

export default function FormularioCarta({
  nombre,
  ciudad,
  carta,
  onChangeNombre,
  onChangeCiudad,
  onChangeCarta,
  onSubmit,
  enviando,
  error,
}: FormularioCartaProps) {
  const MAX_CARACTERES = 500;
  const caracteresRestantes = MAX_CARACTERES - carta.length;
  const excedeLimite = carta.length > MAX_CARACTERES;

  const aplicarSugerencia = (texto: string) => {
    const separador = carta.trim().length > 0 ? " " : "";
    const nuevoTexto = `${carta.trim()}${separador}${texto}`.slice(0, MAX_CARACTERES);
    onChangeCarta(nuevoTexto);
  };

  return (
    <section
      aria-label="Formulario de carta para Santa"
      className="bg-slate-900/75 backdrop-blur-md border border-festive-gold/25 rounded-2xl shadow-2xl p-5 sm:p-7 flex flex-col justify-between"
    >
      <div>
        <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
          <div className="p-2.5 bg-festive-red/20 border border-festive-red/40 rounded-xl text-festive-red">
            <PenLine className="w-6 h-6 text-festive-gold" />
          </div>
          <div>
            <h2 className="text-xl font-serif font-bold text-festive-cream">
              Escribe tu carta
            </h2>
            <p className="text-xs text-slate-300">
              Llena los datos para enviar tu mensaje al taller de Santa
            </p>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-5" noValidate>
          {/* Campo: Tu nombre */}
          <div className="space-y-1.5">
            <label
              htmlFor="nombre"
              className="flex items-center gap-1.5 text-sm font-semibold text-festive-cream"
            >
              <User className="w-4 h-4 text-festive-gold" />
              Tu nombre
            </label>
            <input
              id="nombre"
              type="text"
              required
              maxLength={80}
              disabled={enviando}
              value={nombre}
              onChange={(e) => onChangeNombre(e.target.value)}
              placeholder="Ej. Lucía, Mateo..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-festive-cream placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-festive-gold/60 focus:border-festive-gold transition-all disabled:opacity-60"
            />
          </div>

          {/* Campo: Tu ciudad */}
          <div className="space-y-1.5">
            <label
              htmlFor="ciudad"
              className="flex items-center gap-1.5 text-sm font-semibold text-festive-cream"
            >
              <MapPin className="w-4 h-4 text-festive-gold" />
              Tu ciudad
            </label>
            <input
              id="ciudad"
              type="text"
              required
              maxLength={80}
              disabled={enviando}
              value={ciudad}
              onChange={(e) => onChangeCiudad(e.target.value)}
              placeholder="Ej. Ciudad de México, Bogotá, Madrid..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-800/80 border border-slate-700 text-festive-cream placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-festive-gold/60 focus:border-festive-gold transition-all disabled:opacity-60"
            />
          </div>

          {/* Campo: Tu carta para Santa */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="carta"
                className="flex items-center gap-1.5 text-sm font-semibold text-festive-cream"
              >
                <Sparkles className="w-4 h-4 text-festive-gold" />
                Tu carta para Santa
              </label>
              <span
                className={`text-xs font-mono font-medium ${
                  excedeLimite
                    ? "text-red-400"
                    : caracteresRestantes <= 50
                    ? "text-amber-300"
                    : "text-slate-400"
                }`}
              >
                {carta.length} / {MAX_CARACTERES}
              </span>
            </div>

            <textarea
              id="carta"
              rows={5}
              required
              maxLength={MAX_CARACTERES}
              disabled={enviando}
              value={carta}
              onChange={(e) => onChangeCarta(e.target.value)}
              placeholder="Querido Santa, este año quiero contarte que..."
              className="w-full px-4 py-3 rounded-xl bg-slate-800/80 border border-slate-700 text-festive-cream placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-festive-gold/60 focus:border-festive-gold transition-all resize-none leading-relaxed disabled:opacity-60"
            />

            {/* Chips de sugerencias rápidas */}
            <div className="pt-1">
              <p className="text-[11px] font-medium text-slate-400 mb-2">
                Sugerencias rápidas (toca para añadir):
              </p>
              <div className="flex flex-wrap gap-2">
                {SUGERENCIAS_RAPIDAS.map((sugerencia, idx) => (
                  <button
                    key={idx}
                    type="button"
                    disabled={enviando || carta.length >= MAX_CARACTERES}
                    onClick={() => aplicarSugerencia(sugerencia)}
                    className="text-left text-xs px-3 py-1.5 rounded-full bg-festive-green/30 hover:bg-festive-green/60 text-emerald-100 border border-festive-green hover:border-festive-gold/50 transition-all disabled:opacity-40 cursor-pointer"
                  >
                    + {sugerencia}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Mensaje de error */}
          {error && (
            <div
              role="alert"
              className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-950/70 border border-red-500/50 text-red-200 text-sm"
            >
              <AlertCircle className="w-5 h-5 text-red-400 shrink-0 mt-0.5" />
              <p>{error}</p>
            </div>
          )}

          {/* Botón de envío */}
          <button
            type="submit"
            disabled={enviando}
            className="w-full py-3.5 px-6 rounded-xl bg-gradient-to-r from-festive-red to-festive-darkred hover:from-red-600 hover:to-festive-red text-white font-bold text-base shadow-lg shadow-festive-red/25 border border-festive-gold/40 flex items-center justify-center gap-2.5 transition-all transform hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer"
          >
            <Send className={`w-5 h-5 ${enviando ? "animate-ping" : ""}`} />
            <span>
              {enviando ? "Enviando al Polo Norte..." : "Enviar carta al Polo Norte"}
            </span>
          </button>
        </form>
      </div>
    </section>
  );
}
