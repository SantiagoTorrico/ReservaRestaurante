import { Component, OnInit, HostListener } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {
  scrolled = false;
  menuOpen = false;
  isAdmin = false;

  constructor(public auth: AuthService, private router: Router) {}

  ngOnInit() {
    this.auth.checkSession();
    this.auth.isAdmin$.subscribe(v => this.isAdmin = v);
  }

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 60; }

  toggleMenu() { this.menuOpen = !this.menuOpen; }
  closeMenu() { this.menuOpen = false; }
  logout() { this.auth.logout(); this.router.navigate(['/']); }
}
