/*import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { MarcaVehiculo } from '../models/marca';

@Injectable({ providedIn: 'root' })
export class MarcaService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  obtenerMarcas(): Observable<MarcaVehiculo[]> {
    return this.http.get<MarcaVehiculo[]>(`${this.apiUrl}/vehiculos/marcas`);
  }

  obtenerModelosPorMarca(marca: MarcaVehiculo): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/modelos-por-marca/${marca}`);
  }
}*/

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MarcaService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  obtenerMarcas(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/marcas`);
  }

  obtenerModelosPorMarca(marca: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/modelos-por-marca/${marca}`);
  }

  obtenerTiposCombustible(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/tipos-combustible`);
  }

  obtenerTiposServicio(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/tipos-servicio`);
  }
}