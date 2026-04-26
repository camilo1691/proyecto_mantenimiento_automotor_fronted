export enum TipoCombustible {
  GASOLINA = 'GASOLINA',
  DIESEL = 'DIESEL',
  GAS_NATURAL = 'GAS_NATURAL',
  ELECTRICO = 'ELECTRICO',
  HIBRIDO = 'HIBRIDO'
}

export enum TipoServicio {
  INDIVIDUAL = 'INDIVIDUAL',
  COLECTIVO = 'COLECTIVO',
  ESPECIAL = 'ESPECIAL',
  ESCOLAR = 'ESCOLAR'
}

export enum EstadoVehiculo {
  ACTIVO = 'ACTIVO',
  INACTIVO = 'INACTIVO',
  PRE_REGISTRO = 'PRE_REGISTRO',
  PRE_REGISTRO_DOCUMENTOS_PENDIENTES = 'PRE_REGISTRO_DOCUMENTOS_PENDIENTES',
  INACTIVO_SOAT_VENCIDO = 'INACTIVO_SOAT_VENCIDO'
}

export enum ColorVehiculo {
  BLANCO = "Blanco",
  NEGRO = "Negro",
  GRIS = "Gris",
  PLATEADO = "Plateado",
  ROJO = "Rojo",
  AZUL = "Azul",
  VERDE = "Verde",
  AMARILLO = "Amarillo",
  NARANJA = "Naranja",
  MARRON = "Marrón",
  BEIGE = "Beige",
  DORADO = "Dorado",
  BORDO = "Bordó",
  CELESTE = "Celeste",
  VERDE_OSCURO = "Verde oscuro",
  AZUL_MARINO = "Azul marino",
  GRIS_OSCURO = "Gris oscuro",
  ROJO_OSCURO = "Rojo oscuro",
  VIOLETA = "Violeta",
  ROSA = "Rosa",
  TURQUESA = "Turquesa",
  TERRACOTA = "Terracota"
}

export interface DocumentoVehiculoRespuesta {
  id: number;
  tipoDocumento: string;
  nombreArchivo: string;
  fechaVencimiento: string;
  vencido: boolean;
  fechaCarga: string;
}

export interface FotoVehiculoRespuesta {
  id: number;
  nombreArchivo: string;
  posicion: string;
  urlAcceso: string;
}

export interface VehiculoRespuesta {
  id: number;
  placa: string;
  marca: string;
  modelo: string;
  anio: number;
  color: ColorVehiculo;
  numeroMotor: string;
  numeroChassis: string;
  tipoCombustible: TipoCombustible;
  capacidadPasajeros: number;
  tipoServicio: TipoServicio;
  estado: EstadoVehiculo;
  descripcionEstado: string;
  fechaRegistro: string;
  fechaActualizacion: string;
  documentos: DocumentoVehiculoRespuesta[];
  fotos: FotoVehiculoRespuesta[];
  mensaje: string;
}