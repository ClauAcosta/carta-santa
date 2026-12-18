export interface CartaInput {
  nombre: string;
  ciudad: string;
  carta: string;
}

export interface CartaGuardada {
  id: string;
  nombre: string;
  ciudad: string;
  carta: string;
  fecha: string;
}

export interface RespuestaSanta {
  id: string;
  nombre: string;
  ciudad: string;
  mensaje: string;
  fecha: string;
  sello: string;
  duendeAsignado: string;
}

export interface ApiResponseCartas {
  cartas: CartaGuardada[];
  total: number;
}

export interface ApiResponseEnvio {
  success: boolean;
  carta: CartaGuardada;
  respuesta: RespuestaSanta;
  mensaje?: string;
}
