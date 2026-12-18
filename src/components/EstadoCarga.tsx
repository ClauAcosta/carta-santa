"use client";

import { Sparkles, Send, Snowflake } from "lucide-react";

export default function EstadoCarga() {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-6 text-center space-y-6 animate-fadeIn">
      <div className="relative">
        <div className="absolute -inset-4 rounded-full bg-festive-gold/20 blur-xl animate-pulse" />
        <div className="relative bg-gradient-to-br from-festive-red to-festive-darkred p-6 rounded-full shadow-xl border-2 border-festive-gold/50">
          <Send className="w-10 h-10 text-festive-cream animate-bounce" />
        </div>
        <Sparkles className="w-6 h-6 text-festive-gold absolute -top-2 -right-2 animate-spin" />
        <Snowflake className="w-5 h-5 text-white/80 absolute -bottom-1 -left-2 animate-pulse" />
      </div>

      <div className="space-y-2 max-w-sm">
        <h3 className="text-xl font-serif font-bold text-festive-cream">
          Los elfos están entregando tu carta...
        </h3>
        <p className="text-sm text-slate-300 leading-relaxed">
          Nuestro equipo postal polar está sellando el sobre con polvo de estrellas y llevándolo directo al escritorio de Santa Claus.
        </p>
      </div>

      <div className="w-48 h-2 bg-slate-800 rounded-full overflow-hidden border border-slate-700">
        <div className="h-full bg-gradient-to-r from-festive-red via-festive-gold to-festive-green w-2/3 animate-[pulse_1.2s_ease-in-out_infinite] rounded-full" />
      </div>
    </div>
  );
}
