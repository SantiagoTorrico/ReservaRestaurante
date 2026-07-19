import { Component } from '@angular/core';
import { Router } from '@angular/router';

interface Servicio {
  icon: string;
  titulo: string;
  descripcion: string;
  precio: string;
  tag?: string;
}

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
  constructor(private router: Router) {}

  servicios: Servicio[] = [
    {
      icon: '🍽️',
      titulo: 'Menú Degustación',
      descripcion: '7 pases elaborados con productos de temporada y técnica de vanguardia. Maridaje opcional con selección de vinos naturales.',
      precio: 'Desde €95/persona',
      tag: 'Más popular'
    },
    {
      icon: '🥂',
      titulo: 'Almuerzos de Empresa',
      descripcion: 'Espacio privado con servicio exclusivo para reuniones o celebraciones corporativas. Hasta 20 comensales.',
      precio: 'Desde €65/persona'
    },
    {
      icon: '💍',
      titulo: 'Eventos & Celebraciones',
      descripcion: 'Bodas, aniversarios y cumpleaños con menú personalizado, decoración y servicio dedicado.',
      precio: 'Consultar presupuesto'
    },
    {
      icon: '🌿',
      titulo: 'Menú Vegetariano',
      descripcion: 'Propuesta estacional 100% vegetal de autor, con ingredientes ecológicos de proximidad.',
      precio: 'Desde €55/persona'
    },
    {
      icon: '🍷',
      titulo: 'Maridaje de Vinos',
      descripcion: 'Selección de 6 vinos acompañando cada pase, presentada por nuestro sumiller. D.O. España & Francia.',
      precio: '€45/persona adicional'
    },
    {
      icon: '👨‍🍳',
      titulo: 'Chef en Casa',
      descripcion: 'Nuestro chef se desplaza a tu domicilio para una experiencia privada e irrepetible.',
      precio: 'Desde €200/sesión'
    }
  ];

  galeria = [
    { url: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&q=80', alt: 'Interior del restaurante' },
    { url: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80', alt: 'Plato principal' },
    { url: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=800&q=80', alt: 'Vinos seleccionados' },
    { url: 'https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=800&q=80', alt: 'Mesa preparada' },
    { url: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80', alt: 'Postre del chef' },
    { url: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80', alt: 'Cocina abierta' }
  ];

  irAReservas() {
    this.router.navigate(['/reservas']);
  }
}
