export interface RespuestaApi<T> {
  exito: boolean;
  mensaje: string;
  datos: T;
  timestamp: string;
}

export interface MarcaVehiculo {
  nombre: string;
  modelos: string[];
}