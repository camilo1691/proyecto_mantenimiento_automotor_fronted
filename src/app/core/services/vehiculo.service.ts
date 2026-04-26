import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { RespuestaApi } from '../models/respuesta-api';
import { VehiculoRespuesta } from '../models/vehiculo';
//import { MarcaVehiculo } from '../models/marca';  // ← Importa tu modelo de marca
import { MarcaVehiculo } from '../models/marca';

@Injectable({ providedIn: 'root' })
export class VehiculoService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) {}

  registrarVehiculo(formData: FormData): Observable<RespuestaApi<VehiculoRespuesta>> {
    return this.http.post<RespuestaApi<VehiculoRespuesta>>(
      `${this.apiUrl}/vehiculos`,
      formData
    );
  }

  // ✅ Obtener todas las marcas
  obtenerMarcas(): Observable<MarcaVehiculo[]> {
    return this.http.get<MarcaVehiculo[]>(`${this.apiUrl}/vehiculos/marcas`);
  }

  // ✅ Obtener modelos por marca
  obtenerModelosPorMarca(marca: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/modelos-por-marca/${marca}`);
  }

  // ✅ Obtener todos los colores
  obtenerColores(): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/vehiculos/colores`);
  }
}