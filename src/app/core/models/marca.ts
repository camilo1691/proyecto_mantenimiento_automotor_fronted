/*export enum MarcaVehiculo {
  RENAULT = 'RENAULT',
  CHEVROLET = 'CHEVROLET',
  TOYOTA = 'TOYOTA',
  MAZDA = 'MAZDA',
  NISSAN = 'NISSAN',
  KIA = 'KIA',
  HYUNDAI = 'HYUNDAI',
  VOLKSWAGEN = 'VOLKSWAGEN',
  FORD = 'FORD',
  BYD = 'BYD',
  CHERY = 'CHERY',
  BMW = 'BMW',
  MERCEDES = 'MERCEDES',
  OTRO = 'OTRO'
}*/

export interface MarcaVehiculo {
    nombre: string;      // "Renault", "Toyota", etc.
    modelos: string[];   // ["CLIO", "TWINGO", ...]
}