import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ReservaService } from '../../services/reserva.service';

@Component({
  selector: 'app-reservas',
  templateUrl: './reservas.component.html',
  styleUrls: ['./reservas.component.scss']
})
export class ReservasComponent implements OnInit {
  form!: FormGroup;
  enviando = false;
  toast: { msg: string; tipo: string } | null = null;
  horas = ['13:00','13:30','14:00','14:30','15:00','15:30','20:00','20:30','21:00','21:30','22:00','22:30','23:00'];
  minFecha = '';

  constructor(private fb: FormBuilder, private reservaService: ReservaService) {}

  ngOnInit() {
    const hoy = new Date();
    hoy.setDate(hoy.getDate() + 1);
    this.minFecha = hoy.toISOString().split('T')[0];

    this.form = this.fb.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.email]],
      telefono: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s\-]{8,15}$/)]],
      fecha: ['', Validators.required],
      hora: ['', Validators.required],
      personas: [2, [Validators.required, Validators.min(1), Validators.max(12)]],
      notas: ['']
    });
  }

  get f() { return this.form.controls; }

  enviarReserva() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.enviando = true;
    const datos = this.form.value;
    this.reservaService.agregarReserva(datos);

    // Simular envío de email (en producción usar EmailJS o backend)
    setTimeout(() => {
      this.enviando = false;
      const contacto = datos.email ? ` Te confirmaremos en ${datos.email} en menos de 24h.` : '';
      this.mostrarToast(`✅ Reserva recibida, ${datos.nombre}.${contacto}`, 'success');
      this.form.reset({ personas: 2 });
    }, 1500);
  }

  mostrarToast(msg: string, tipo: string) {
    this.toast = { msg, tipo };
    setTimeout(() => this.toast = null, 6000);
  }
}
