"use client";

import { CartaGuardada, RespuestaSanta } from "@/types/carta";
import { Mail, Inbox, Sparkles } from "lucide-react";
import PostalSanta from "./PostalSanta";
import ListaCartasRecientes from "./ListaCartasRecientes";
import EstadoCarga from "./EstadoCarga";

export type PestanaBuzon = "postal" | "recientes";

interface BuzonPostalProps {
  pestanaActiva: PestanaBuzon;
  onCambiarPestana: (pestana: PestanaBuzon) => void;
  enviando: boolean;
  respuestaSanta: RespuestaSanta | null;
  cartasRecientes: CartaGuardada[];
  cargandoRecientes: boolean;
  onRecargarRecientes: () => void;
  onNuevaCarta: () => void;
}

export default function BuzonPostal({
  pestanaActiva,
  onCambiarPestana,
  enviando,
  respuestaSanta,
  cartasRecientes,
  cargandoRecientes,
  onRecargarRecientes,
  onNuevaCarta,
}: BuzonPostalProps) {
  return (
    <section
      aria-label="Buzón postal navideño"
      className="bg-slate-900/75 backdrop-blur-md border border-festive-gold/25 rounded-2xl shadow-2xl overflow-hidden flex flex-col h-full"
    >
      {/* Cabecera del Buzón */}
      <div className="bg-gradient-to-r from-festive-darkgreen via-festive-green to-festive-darkgreen px-5 pt-5 pb-4 border-b border-festive-gold/30">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-festive-red rounded-lg shadow-inner border border-festive-gold/40">
              <Inbox className="w-5 h-5 text-festive-cream" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-festive-cream leading-tight">
                Buzón Postal Navideño
              </h2>
              <p className="text-xs text-emerald-200/80">
                Conexión directa con el taller del Polo Norte
              </p>
            </div>
          </div>
          <Sparkles className="w-5 h-5 text-festive-gold/80 hidden sm:block" />
        </div>

        {/* Pestañas del Buzón */}
        <div role="tablist" className="grid grid-cols-2 gap-2 bg-slate-950/50 p-1 rounded-xl border border-white/10">
          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "postal"}
            onClick={() => onCambiarPestana("postal")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
              pestanaActiva === "postal"
                ? "bg-festive-red text-white shadow-md border border-festive-gold/30"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Mail className="w-4 h-4" />
            <span>Postal de Santa</span>
            {respuestaSanta && (
              <span className="w-2 h-2 rounded-full bg-festive-gold animate-pulse" />
            )}
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={pestanaActiva === "recientes"}
            onClick={() => onCambiarPestana("recientes")}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-lg text-sm font-semibold transition-all ${
              pestanaActiva === "recientes"
                ? "bg-festive-red text-white shadow-md border border-festive-gold/30"
                : "text-slate-300 hover:text-white hover:bg-white/5"
            }`}
          >
            <Inbox className="w-4 h-4" />
            <span>Cartas recientes</span>
            {cartasRecientes.length > 0 && (
              <span className="text-[11px] bg-black/30 px-1.5 py-0.5 rounded-full text-festive-gold">
                {cartasRecientes.length}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Contenido de la Pestaña Activa */}
      <div className="p-5 sm:p-6 flex-1">
        {enviando ? (
          <EstadoCarga />
        ) : pestanaActiva === "postal" ? (
          <PostalSanta respuesta={respuestaSanta} onNuevaCarta={onNuevaCarta} />
        ) : (
          <ListaCartasRecientes
            cartas={cartasRecientes}
            cargando={cargandoRecientes}
            onRecargar={onRecargarRecientes}
          />
        )}
      </div>
    </section>
  );
}
