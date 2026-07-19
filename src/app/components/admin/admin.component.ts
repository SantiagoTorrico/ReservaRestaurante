import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import { ReservaService, Reserva } from '../../services/reserva.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.scss']
})
export class AdminComponent implements OnInit {
  loginForm!: FormGroup;
  loginError = false;
  isAdmin = false;

  reservas: Reserva[] = [];
  reservasFiltradas: Reserva[] = [];
  filtroEstado = 'todos';
  busqueda = '';

  modalAbierto = false;
  adminMenuAbierto = false;
  modoEdicion = false;
  reservaEnEdicion: Reserva | null = null;

  editForm!: FormGroup;
  horas = ['13:00','13:30','14:00','14:30','15:00','15:30','20:00','20:30','21:00','21:30','22:00','22:30','23:00'];

  estadoOpciones: { valor: Reserva['estado']; label: string; color: string }[] = [
    { valor: 'pendiente', label: 'Pendiente', color: '#f59e0b' },
    { valor: 'confirmada', label: 'Confirmada', color: '#4ade80' },
    { valor: 'cancelada', label: 'Cancelada', color: '#f87171' }
  ];

  toast: { msg: string; tipo: string } | null = null;

  constructor(
    private fb: FormBuilder,
    public auth: AuthService,
    private reservaService: ReservaService
  ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      user: ['', Validators.required],
      pass: ['', Validators.required]
    });
    this.editForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.email]],
      telefono: ['', Validators.required],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      personas: [2, [Validators.required, Validators.min(1), Validators.max(12)]],
      notas: [''],
      estado: ['pendiente'],
      mesa: [null]
    });
    this.auth.isAdmin$.subscribe(v => {
      this.isAdmin = v;
      if (v) this.cargarReservas();
    });
  }

  hacerLogin() {
    if (this.loginForm.invalid) return;
    const { user, pass } = this.loginForm.value;
    this.loginError = !this.auth.login(user, pass);
  }

  cargarReservas() {
    this.reservas = this.reservaService.getReservas().sort(
      (a, b) => new Date(a.fecha + 'T' + a.hora).getTime() - new Date(b.fecha + 'T' + b.hora).getTime()
    );
    this.aplicarFiltros();
  }

  aplicarFiltros() {
    this.reservasFiltradas = this.reservas.filter(r => {
      const matchEstado = this.filtroEstado === 'todos' || r.estado === this.filtroEstado;
      const matchBusq = !this.busqueda ||
        r.nombre.toLowerCase().includes(this.busqueda.toLowerCase()) ||
        r.email.toLowerCase().includes(this.busqueda.toLowerCase());
      return matchEstado && matchBusq;
    });
  }

  abrirModalNueva() {
    this.modoEdicion = false;
    this.reservaEnEdicion = null;
    const manana = new Date();
    manana.setDate(manana.getDate() + 1);
    this.editForm.reset({ personas: 2, estado: 'pendiente', fecha: manana.toISOString().split('T')[0] });
    this.modalAbierto = true;
  }

  abrirModalEdicion(reserva: Reserva) {
    this.modoEdicion = true;
    this.reservaEnEdicion = reserva;
    this.editForm.patchValue(reserva);
    this.modalAbierto = true;
  }

  cerrarModal() { this.modalAbierto = false; }

  guardarReserva() {
    if (this.editForm.invalid) { this.editForm.markAllAsTouched(); return; }
    const data = this.editForm.value;
    if (this.modoEdicion && this.reservaEnEdicion) {
      this.reservaService.actualizarReserva(this.reservaEnEdicion.id, data);
      this.mostrarToast('Reserva actualizada', 'success');
    } else {
      this.reservaService.agregarReserva(data);
      this.mostrarToast('Reserva creada', 'success');
    }
    this.cerrarModal();
    this.cargarReservas();
  }

  cambiarEstado(id: string, estado: Reserva['estado']) {
    this.reservaService.actualizarReserva(id, { estado });
    this.cargarReservas();
    this.mostrarToast(`Estado cambiado a "${estado}"`, 'info');
  }

  eliminarReserva(id: string) {
    if (confirm('¿Eliminar esta reserva definitivamente?')) {
      this.reservaService.eliminarReserva(id);
      this.cargarReservas();
      this.mostrarToast('Reserva eliminada', 'info');
    }
  }

  mostrarToast(msg: string, tipo: string) {
    this.toast = { msg, tipo };
    setTimeout(() => this.toast = null, 4000);
  }

  getEstadoLabel(estado: string) {
    return this.estadoOpciones.find(e => e.valor === estado)?.label || estado;
  }

  get pendientes() { return this.reservas.filter(r => r.estado === 'pendiente').length; }
  get confirmadas() { return this.reservas.filter(r => r.estado === 'confirmada').length; }
  get totalPersonas() { return this.reservas.filter(r => r.estado !== 'cancelada').reduce((s,r) => s + r.personas, 0); }
}
