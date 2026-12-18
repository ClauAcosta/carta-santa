"use client";

import { RespuestaSanta } from "@/types/carta";
import { Stamp, Snowflake, Heart, Feather, RotateCcw } from "lucide-react";

interface PostalSantaProps {
  respuesta: RespuestaSanta | null;
  onNuevaCarta?: () => void;
}

export default function PostalSanta({ respuesta, onNuevaCarta }: PostalSantaProps) {
  if (!respuesta) {
    return (
      <div className="flex flex-col items-center justify-center py-14 px-6 text-center space-y-5 bg-slate-900/40 rounded-xl border border-dashed border-festive-gold/30">
        <div className="w-16 h-16 rounded-full bg-festive-green/30 border border-festive-gold/40 flex items-center justify-center text-festive-gold">
          <Stamp className="w-8 h-8" />
        </div>
        <div className="space-y-2 max-w-md">
          <h3 className="text-lg font-serif font-semibold text-festive-cream">
            Tu buzón está listo para recibir respuesta
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            Completa el formulario de la izquierda con tu nombre, tu ciudad y tus deseos. En cuanto la envíes, Santa Claus te responderá aquí mismo con una postal oficial del Polo Norte.
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-festive-gold/80 font-medium pt-2">
          <Snowflake className="w-4 h-4" />
          <span>Entrega garantizada por el servicio de correo de los elfos</span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fadeIn">
      <div className="postal-border shadow-2xl">
        <div className="parchment rounded-lg p-5 sm:p-7 relative overflow-hidden">
          {/* Marca de agua decorativa */}
          <Snowflake className="absolute -bottom-8 -right-8 w-40 h-40 text-festive-red/5 pointer-events-none" />

          {/* Cabecera Postal: Destino y Sello */}
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b-2 border-festive-red/20 pb-4 mb-5">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-widest uppercase text-festive-red bg-festive-red/10 px-2.5 py-1 rounded-full mb-2">
                <Feather className="w-3.5 h-3.5" />
                Correo Aéreo del Polo Norte
              </div>
              <p className="text-xs font-medium text-stone-600">
                Para: <strong className="text-festive-ink">{respuesta.nombre}</strong> •{" "}
                <span className="text-festive-green font-semibold">{respuesta.ciudad}</span>
              </p>
              <p className="text-[11px] text-stone-500 mt-0.5">{respuesta.fecha}</p>
            </div>

            {/* Estampilla / Sello Postal */}
            <div className="flex items-center gap-3 self-end sm:self-start">
              <div className="w-16 h-20 bg-festive-darkred text-festive-cream rounded border-2 border-dashed border-festive-gold p-1.5 flex flex-col items-center justify-between text-center shadow-md rotate-2 shrink-0">
                <span className="text-[8px] uppercase tracking-wider font-bold text-festive-gold">
                  Polo Norte
                </span>
                <span className="text-2xl leading-none">🎅</span>
                <span className="text-[8px] font-mono leading-tight">EXPRESS</span>
              </div>
            </div>
          </div>

          {/* Cuerpo de la carta */}
          <div className="font-serif text-festive-ink text-[15px] sm:text-base leading-relaxed whitespace-pre-line relative z-10">
            {respuesta.mensaje}
          </div>

          {/* Firma y Matasellos */}
          <div className="mt-7 pt-4 border-t border-festive-gold/30 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-serif italic text-xl font-bold text-festive-darkred">
                Con todo mi cariño, Santa Claus
              </p>
              <p className="text-[11px] text-stone-600 mt-1 flex items-center gap-1">
                <Heart className="w-3 h-3 text-festive-red fill-festive-red" />
                Certificado por: <span className="font-medium">{respuesta.duendeAsignado}</span>
              </p>
            </div>

            <div className="text-[10px] font-mono uppercase tracking-wider text-festive-green border border-festive-green/40 px-2.5 py-1 rounded bg-festive-green/5 self-start sm:self-end">
              {respuesta.sello}
            </div>
          </div>
        </div>
      </div>

      {onNuevaCarta && (
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onNuevaCarta}
            className="inline-flex items-center gap-2 text-xs font-medium text-festive-cream/80 hover:text-festive-gold transition-colors py-1.5 px-3 rounded-lg hover:bg-white/5"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Escribir otra carta
          </button>
        </div>
      )}
    </div>
  );
}
