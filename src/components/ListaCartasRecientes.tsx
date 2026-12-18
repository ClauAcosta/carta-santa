"use client";

import { CartaGuardada } from "@/types/carta";
import { MapPin, Calendar, MailOpen, RefreshCw } from "lucide-react";

interface ListaCartasRecientesProps {
  cartas: CartaGuardada[];
  cargando: boolean;
  onRecargar: () => void;
}

export default function ListaCartasRecientes({
  cartas,
  cargando,
  onRecargar,
}: ListaCartasRecientesProps) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <p className="text-xs text-slate-300">
          Mostrando las últimas <strong className="text-festive-gold">{cartas.length}</strong> cartas llegadas al Polo Norte
        </p>
        <button
          type="button"
          onClick={onRecargar}
          disabled={cargando}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-festive-gold hover:text-festive-cream transition-colors disabled:opacity-50 py-1 px-2.5 rounded-lg bg-slate-800/80 border border-slate-700"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${cargando ? "animate-spin" : ""}`} />
          Actualizar
        </button>
      </div>

      {cartas.length === 0 ? (
        <div className="text-center py-12 px-4 bg-slate-900/40 rounded-xl border border-dashed border-slate-700">
          <MailOpen className="w-10 h-10 text-slate-500 mx-auto mb-3" />
          <p className="text-sm text-slate-300 font-medium">Aún no hay cartas recientes en el buzón.</p>
          <p className="text-xs text-slate-400 mt-1">¡Sé el primero en enviar tus deseos a Santa!</p>
        </div>
      ) : (
        <div className="space-y-3 max-h-[520px] overflow-y-auto pr-1.5">
          {cartas.map((item) => (
            <article
              key={item.id}
              className="bg-slate-800/60 hover:bg-slate-800/90 transition-colors border border-slate-700/80 hover:border-festive-gold/40 rounded-xl p-4 space-y-2.5 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="w-7 h-7 rounded-full bg-festive-red/20 border border-festive-red/40 flex items-center justify-center text-xs font-bold text-festive-cream">
                    {item.nombre.charAt(0).toUpperCase()}
                  </span>
                  <div>
                    <h4 className="text-sm font-semibold text-festive-cream leading-tight">
                      {item.nombre}
                    </h4>
                    <p className="text-[11px] text-festive-gold/90 flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {item.ciudad}
                    </p>
                  </div>
                </div>
                <span className="text-[11px] text-slate-400 flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {item.fecha}
                </span>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed bg-slate-900/50 rounded-lg p-3 border border-slate-700/50 italic">
                &ldquo;{item.carta}&rdquo;
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
