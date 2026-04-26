/*
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
//import { MarcaService } from '../../../../core/services/marca.service';
import { VehiculoService } from '../../../../core/services/vehiculo.service';
import { MarcaVehiculo } from '../../../../core/models/marca';
import { TipoCombustible, TipoServicio, ColorVehiculo } from '../../../../core/models/vehiculo';



@Component({
  selector: 'app-registrar-vehiculo',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './registrar-vehiculo.html',
  styleUrl: './registrar-vehiculo.scss'
})
export class RegistrarVehiculo implements OnInit {

  // Pasos del formulario
  paso1Form!: FormGroup;
  paso2Form!: FormGroup;
  paso3Form!: FormGroup;

  // Datos para los selectores
  
  //marcas = Object.values(MarcaVehiculo);
  marcas: MarcaVehiculo[] = [];
  modelos: string[] = [];
  tiposCombustible = Object.values(TipoCombustible);
  tiposServicio = Object.values(TipoServicio);
  color = Object.values(ColorVehiculo);

  // Archivos seleccionados
  archivoTarjetaPropiedad: File | null = null;
  archivoSoat: File | null = null;
  archivoRevision: File | null = null;
  archivoSeguroContractual: File | null = null;
  archivoSeguroExtracontractual: File | null = null;
  archivoTarjetaOperacion: File | null = null;
  fotos: File[] = [];

  get archivosCargadosCount(): number {
    const archivos = [
      this.archivoTarjetaPropiedad,
      this.archivoSoat,
      this.archivoRevision,
      this.archivoSeguroContractual,
      this.archivoSeguroExtracontractual,
      this.archivoTarjetaOperacion
    ];
    return archivos.filter(archivo => archivo !== null).length;
  }

  // Estado
  cargando = false;
  anioMin = 1990;
  anioMax = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    //private marcaService: MarcaService,
    private vehiculoService: VehiculoService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.inicializarFormularios();
    this.cargarMarcas();
  }

  inicializarFormularios(): void {
    this.paso1Form = this.fb.group({
      placa: ['', [Validators.required, Validators.pattern('^[A-Z]{3}-?[0-9]{3}$')]],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      anio: ['', [Validators.required, Validators.min(1990), Validators.max(this.anioMax)]],
      color: ['', Validators.required],
      numeroMotor: ['', Validators.required],
      numeroChassis: ['', Validators.required],
      tipoCombustible: ['', Validators.required],
      capacidadPasajeros: ['', [Validators.required, Validators.min(1), Validators.max(100)]],
      tipoServicio: ['', Validators.required],
      guardarComoPreRegistro: [false]
    });

    this.paso2Form = this.fb.group({
      fechaVencimientoSoat: [''],
      fechaVencimientoRevision: [''],
      fechaVencimientoSeguroContractual: [''],
      fechaVencimientoSeguroExtracontractual: ['']
    });

    this.paso3Form = this.fb.group({});
  }

  cargarMarcas(): void {
    this.vehiculoService.obtenerMarcas().subscribe({
      next: (marcas) => this.marcas = marcas,
      error: () => this.mostrarMensaje('Error al cargar las marcas', 'error')
    });
  }

  /*onMarcaChange(marca: MarcaVehiculo): void {
    this.modelos = [];
    this.paso1Form.get('modelo')?.setValue('');
    this.vehiculoService.obtenerModelosPorMarca(marcaNombre).subscribe({
      next: (modelos) => this.modelos = modelos,
      error: () => this.mostrarMensaje('Error al cargar los modelos', 'error')
    });

  onMarcaChange(marcaNombre: string): void {
    this.modelos = [];
    this.paso1Form.get('modelo')?.setValue('');
    this.vehiculoService.obtenerModelosPorMarca(marcaNombre).subscribe({
      next: (modelos) => this.modelos = modelos,
      error: () => this.mostrarMensaje('Error al cargar los modelos', 'error')
    }); 
    
  }

  onArchivoSeleccionado(evento: Event, tipo: string): void {
    const archivo = (evento.target as HTMLInputElement).files?.[0];
    if (!archivo) return;
    switch (tipo) {
      case 'tarjetaPropiedad': this.archivoTarjetaPropiedad = archivo; break;
      case 'soat': this.archivoSoat = archivo; break;
      case 'revision': this.archivoRevision = archivo; break;
      case 'seguroContractual': this.archivoSeguroContractual = archivo; break;
      case 'seguroExtracontractual': this.archivoSeguroExtracontractual = archivo; break;
      case 'tarjetaOperacion': this.archivoTarjetaOperacion = archivo; break;
    }
  }

  onFotosSeleccionadas(evento: Event): void {
    const archivos = (evento.target as HTMLInputElement).files;
    if (archivos) this.fotos = Array.from(archivos);
  }

  formatearFecha(fecha: any): string {
    if (!fecha) return '';
    const d = new Date(fecha);
    return d.toISOString().split('T')[0];
  }

  registrar(): void {
    if (this.paso1Form.invalid) {
      this.mostrarMensaje('Completa todos los campos obligatorios', 'error');
      return;
    }

    this.cargando = true;
    const v = this.paso1Form.value;
    const d = this.paso2Form.value;

    const formData = new FormData();

    // Datos básicos
    formData.append('Placa', v.placa.toUpperCase());
    formData.append('Marca', v.marca);
    formData.append('Modelo', v.modelo);
    formData.append('Año', v.anio.toString());
    formData.append('Color', v.color);
    formData.append('Numero Motor', v.numeroMotor);
    formData.append('Numero Chassis', v.numeroChassis);
    formData.append('Tipo Combustible', v.tipoCombustible);
    formData.append('Capacidad Pasajeros', v.capacidadPasajeros.toString());
    formData.append('Tipo Servicio', v.tipoServicio);
    formData.append('Guardar Como PreRegistro', v.guardarComoPreRegistro.toString());

    // Fechas
    if (d.fechaVencimientoSoat)
      formData.append('Fecha Vencimiento Soat', this.formatearFecha(d.fechaVencimientoSoat));
    if (d.fechaVencimientoRevision)
      formData.append('Fecha Vencimiento Revision Tecnicomecanica', this.formatearFecha(d.fechaVencimientoRevision));
    if (d.fechaVencimientoSeguroContractual)
      formData.append('Fecha Vencimiento Seguro Contractual', this.formatearFecha(d.fechaVencimientoSeguroContractual));
    if (d.fechaVencimientoSeguroExtracontractual)
      formData.append('Fecha Vencimiento Seguro Extra contractual', this.formatearFecha(d.fechaVencimientoSeguroExtracontractual));

    // Archivos
    if (this.archivoTarjetaPropiedad)
      formData.append('Tarjeta Propiedad', this.archivoTarjetaPropiedad);
    if (this.archivoSoat)
      formData.append('Soat', this.archivoSoat);
    if (this.archivoRevision)
      formData.append('Revision TecnicoMecanica', this.archivoRevision);
    if (this.archivoSeguroContractual)
      formData.append('Seguro Contractual', this.archivoSeguroContractual);
    if (this.archivoSeguroExtracontractual)
      formData.append('Seguro Extracontractual', this.archivoSeguroExtracontractual);
    if (this.archivoTarjetaOperacion)
      formData.append('Tarjeta Operacion', this.archivoTarjetaOperacion);

    // Fotos
    this.fotos.forEach(foto => formData.append('Fotos', foto));

    this.vehiculoService.registrarVehiculo(formData).subscribe({
      next: (respuesta) => {
        this.cargando = false;
        this.mostrarMensaje(respuesta.mensaje || '¡Vehículo registrado exitosamente!', 'exito');
      },
      error: (err) => {
        this.cargando = false;
        const msg = err.error?.mensaje || 'Error al registrar el vehículo';
        this.mostrarMensaje(msg, 'error');
      }
    });
  }

  mostrarMensaje(mensaje: string, tipo: 'exito' | 'error'): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 4000,
      panelClass: tipo === 'exito' ? ['snack-exito'] : ['snack-error']
    });
  }
}*/

import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatStepperModule } from '@angular/material/stepper';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule, MatSnackBar } from '@angular/material/snack-bar';
import { MarcaService } from '../../../../core/services/marca.service';
import { VehiculoService } from '../../../../core/services/vehiculo.service';

@Component({
  selector: 'app-registrar-vehiculo',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatStepperModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatCheckboxModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatIconModule,
    MatProgressSpinnerModule,
    MatSnackBarModule
  ],
  templateUrl: './registrar-vehiculo.html',
  styleUrl: './registrar-vehiculo.scss'
})
export class RegistrarVehiculo implements OnInit {

  paso1Form!: FormGroup;
  paso2Form!: FormGroup;

  // Listas desde el backend
  marcas: string[] = [];
  modelos: string[] = [];
  tiposCombustible: string[] = [];
  tiposServicio: string[] = [];

  // Archivos
  archivoTarjetaPropiedad: File | null = null;
  archivoSoat: File | null = null;
  archivoRevision: File | null = null;
  archivoSeguroContractual: File | null = null;
  archivoSeguroExtracontractual: File | null = null;
  archivoTarjetaOperacion: File | null = null;

  get documentosAdjuntosCount(): number {
    let count = 0;
    if (this.archivoTarjetaPropiedad) count++;
    if (this.archivoSoat) count++;
    if (this.archivoRevision) count++;
    if (this.archivoSeguroContractual) count++;
    if (this.archivoSeguroExtracontractual) count++;
    if (this.archivoTarjetaOperacion) count++;
    return count;
  }

  cargando = false;
  cargandoModelos = false;
  anioMax = new Date().getFullYear();

  constructor(
    private fb: FormBuilder,
    private marcaService: MarcaService,
    private vehiculoService: VehiculoService,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.inicializarFormularios();
    this.cargarDatosIniciales();
  }

  inicializarFormularios(): void {
    this.paso1Form = this.fb.group({
      placa: ['', [Validators.required, Validators.pattern('^[A-Z]{3}-?[0-9]{3}$')]],
      marca: ['', Validators.required],
      modelo: ['', Validators.required],
      anio: ['', [Validators.required, Validators.min(1990), Validators.max(this.anioMax)]],
      color: ['', Validators.required],
      numeroMotor: ['', Validators.required],
      numeroChassis: ['', Validators.required],
      tipoCombustible: ['', Validators.required],
      capacidadPasajeros: ['', [Validators.required, Validators.min(1), Validators.max(100)]],
      tipoServicio: ['', Validators.required],
      guardarComoPreRegistro: [false]
    });

    this.paso2Form = this.fb.group({
      fechaVencimientoSoat: [''],
      fechaVencimientoRevision: [''],
      fechaVencimientoSeguroContractual: [''],
      fechaVencimientoSeguroExtracontractual: ['']
    });
  }

  cargarDatosIniciales(): void {
    this.marcaService.obtenerMarcas().subscribe({
      next: (marcas) => this.marcas = marcas,
      error: () => this.mostrarMensaje('Error al cargar las marcas', 'error')
    });

    this.marcaService.obtenerTiposCombustible().subscribe({
      next: (tipos) => this.tiposCombustible = tipos,
      error: () => this.mostrarMensaje('Error al cargar tipos de combustible', 'error')
    });

    this.marcaService.obtenerTiposServicio().subscribe({
      next: (tipos) => this.tiposServicio = tipos,
      error: () => this.mostrarMensaje('Error al cargar tipos de servicio', 'error')
    });
  }

  onMarcaChange(marca: string): void {
    this.modelos = [];
    this.paso1Form.get('modelo')?.setValue('');
    this.cargandoModelos = true;
    this.marcaService.obtenerModelosPorMarca(marca).subscribe({
      next: (modelos) => {
        this.modelos = modelos;
        this.cargandoModelos = false;
      },
      error: () => {
        this.mostrarMensaje('Error al cargar los modelos', 'error');
        this.cargandoModelos = false;
      }
    });
  }

  onArchivoSeleccionado(evento: Event, tipo: string): void {
    const archivo = (evento.target as HTMLInputElement).files?.[0];
    if (!archivo) return;
    switch (tipo) {
      case 'tarjetaPropiedad': this.archivoTarjetaPropiedad = archivo; break;
      case 'soat': this.archivoSoat = archivo; break;
      case 'revision': this.archivoRevision = archivo; break;
      case 'seguroContractual': this.archivoSeguroContractual = archivo; break;
      case 'seguroExtracontractual': this.archivoSeguroExtracontractual = archivo; break;
      case 'tarjetaOperacion': this.archivoTarjetaOperacion = archivo; break;
    }
  }

  formatearFecha(fecha: any): string {
    if (!fecha) return '';
    const d = new Date(fecha);
    return d.toISOString().split('T')[0];
  }

  registrar(): void {
    if (this.paso1Form.invalid) {
      this.mostrarMensaje('Completa todos los campos obligatorios', 'error');
      return;
    }

    this.cargando = true;
    const v = this.paso1Form.value;
    const d = this.paso2Form.value;
    const formData = new FormData();

    formData.append('Placa', v.placa.toUpperCase());
    formData.append('Marca', v.marca);
    formData.append('Modelo', v.modelo);
    formData.append('Año', v.anio.toString());
    formData.append('Color', v.color);
    formData.append('Numero Motor', v.numeroMotor);
    formData.append('Numero Chassis', v.numeroChassis);
    formData.append('Tipo Combustible', v.tipoCombustible);
    formData.append('Capacidad Pasajeros', v.capacidadPasajeros.toString());
    formData.append('Tipo Servicio', v.tipoServicio);
    formData.append('Guardar Como PreRegistro', v.guardarComoPreRegistro.toString());

    if (d.fechaVencimientoSoat)
      formData.append('Fecha Vencimiento Soat', this.formatearFecha(d.fechaVencimientoSoat));
    if (d.fechaVencimientoRevision)
      formData.append('Fecha Vencimiento Revision Tecnicomecanica', this.formatearFecha(d.fechaVencimientoRevision));
    if (d.fechaVencimientoSeguroContractual)
      formData.append('Fecha Vencimiento Seguro Contractual', this.formatearFecha(d.fechaVencimientoSeguroContractual));
    if (d.fechaVencimientoSeguroExtracontractual)
      formData.append('Fecha Vencimiento Seguro Extra contractual', this.formatearFecha(d.fechaVencimientoSeguroExtracontractual));

    if (this.archivoTarjetaPropiedad)
      formData.append('Tarjeta Propiedad', this.archivoTarjetaPropiedad);
    if (this.archivoSoat)
      formData.append('Soat', this.archivoSoat);
    if (this.archivoRevision)
      formData.append('Revision TecnicoMecanica', this.archivoRevision);
    if (this.archivoSeguroContractual)
      formData.append('Seguro Contractual', this.archivoSeguroContractual);
    if (this.archivoSeguroExtracontractual)
      formData.append('Seguro Extracontractual', this.archivoSeguroExtracontractual);
    if (this.archivoTarjetaOperacion)
      formData.append('Tarjeta Operacion', this.archivoTarjetaOperacion);

    this.vehiculoService.registrarVehiculo(formData).subscribe({
      next: (respuesta) => {
        this.cargando = false;
        this.mostrarMensaje(respuesta.mensaje || '¡Vehículo registrado exitosamente!', 'exito');
        this.paso1Form.reset();
        this.paso2Form.reset();
      },
      error: (err) => {
        this.cargando = false;
        const msg = err.error?.mensaje || 'Error al registrar el vehículo';
        this.mostrarMensaje(msg, 'error');
      }
    });
  }

  mostrarMensaje(mensaje: string, tipo: 'exito' | 'error'): void {
    this.snackBar.open(mensaje, 'Cerrar', {
      duration: 4000,
      panelClass: tipo === 'exito' ? ['snack-exito'] : ['snack-error']
    });
  }
}