import { Injectable } from '@angular/core';

export interface Reserva {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  fecha: string;
  hora: string;
  personas: number;
  notas?: string;
  estado: 'pendiente' | 'confirmada' | 'cancelada';
  creadaEn: Date;
  mesa?: number;
}

@Injectable({ providedIn: 'root' })
export class ReservaService {
  private storageKey = 'maison_reservas';

  getReservas(): Reserva[] {
    const data = localStorage.getItem(this.storageKey);
    return data ? JSON.parse(data) : [];
  }

  agregarReserva(r: Omit<Reserva, 'id' | 'estado' | 'creadaEn'>): Reserva {
    const reservas = this.getReservas();
    const nueva: Reserva = {
      ...r,
      id: this.generateId(),
      estado: 'pendiente',
      creadaEn: new Date()
    };
    reservas.push(nueva);
    localStorage.setItem(this.storageKey, JSON.stringify(reservas));
    return nueva;
  }

  actualizarReserva(id: string, cambios: Partial<Reserva>): void {
    const reservas = this.getReservas();
    const idx = reservas.findIndex(r => r.id === id);
    if (idx > -1) {
      reservas[idx] = { ...reservas[idx], ...cambios };
      localStorage.setItem(this.storageKey, JSON.stringify(reservas));
    }
  }

  eliminarReserva(id: string): void {
    const reservas = this.getReservas().filter(r => r.id !== id);
    localStorage.setItem(this.storageKey, JSON.stringify(reservas));
  }

  private generateId(): string {
    return 'res_' + Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
  }
}
