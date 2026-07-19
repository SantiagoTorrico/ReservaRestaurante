import { Component } from '@angular/core';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  template: `
    <app-navbar></app-navbar>
    <main>
      <router-outlet></router-outlet>
    </main>
    <footer class="footer">
      <div class="footer-inner">
        <div class="footer-brand">
          <span class="footer-logo">Maison Dorée</span>
          <p>Alta cocina mediterránea en el corazón de la ciudad.</p>
        </div>
        <div class="footer-links">
          <h4>Navegación</h4>
          <a routerLink="/">Inicio</a>
          <a routerLink="/carta">Carta</a>
          <a routerLink="/reservas">Reservas</a>
        </div>
        <div class="footer-contact">
          <h4>Contacto</h4>
          <p>📍 Calle Gran Vía 45, Madrid</p>
          <p>📞 +34 91 234 56 78</p>
          <p>✉️ hola&#64;maisondoree.es</p>
        </div>
        <div class="footer-hours">
          <h4>Horario</h4>
          <p>Lun–Vie: 13:00 – 16:00 / 20:00 – 23:30</p>
          <p>Sáb–Dom: 13:00 – 16:30 / 20:00 – 00:00</p>
        </div>
      </div>
      <div class="footer-bottom">
        <span>© 2025 Maison Dorée. Todos los derechos reservados.</span>
        <a routerLink="/admin" class="admin-link">Panel de administración</a>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #080705;
      border-top: 1px solid var(--color-border);
      padding: 64px 40px 32px;
      margin-top: 80px;
    }
    .footer-inner {
      max-width: 1200px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1.5fr;
      gap: 48px;
      padding-bottom: 48px;
      border-bottom: 1px solid var(--color-border-subtle);
    }
    .footer-logo {
      font-family: var(--font-display);
      font-size: 1.8rem;
      font-weight: 500;
      color: var(--color-gold);
      display: block;
      margin-bottom: 12px;
    }
    .footer-brand p { color: var(--color-text-muted); font-size: 0.875rem; max-width: 240px; }
    .footer-links, .footer-contact, .footer-hours { display: flex; flex-direction: column; gap: 8px; }
    h4 {
      font-size: 0.7rem;
      font-weight: 600;
      letter-spacing: 0.2em;
      text-transform: uppercase;
      color: var(--color-gold);
      margin-bottom: 8px;
    }
    .footer-links a, .footer-contact p, .footer-hours p {
      color: var(--color-text-muted);
      font-size: 0.875rem;
      transition: color 0.2s;
    }
    .footer-links a:hover { color: var(--color-gold); }
    .footer-bottom {
      max-width: 1200px;
      margin: 32px auto 0;
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 0.8rem;
      color: var(--color-text-dim);
    }
    .admin-link {
      color: var(--color-text-dim);
      transition: color 0.2s;
    }
    .admin-link:hover { color: var(--color-gold); }
    @media (max-width: 900px) {
      .footer-inner { grid-template-columns: 1fr 1fr; gap: 32px; }
      .footer { padding: 48px 24px 24px; }
    }
    @media (max-width: 600px) {
      .footer-inner { grid-template-columns: 1fr; }
      .footer-bottom { flex-direction: column; gap: 8px; text-align: center; }
    }
  `]
})
export class AppComponent {}
