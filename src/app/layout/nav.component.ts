import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../core/services/theme.service';
import { AuthService } from '../core/services/auth.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive, FormsModule],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.scss',
})
export class NavComponent {
  theme = inject(ThemeService);
  auth = inject(AuthService);
  menuOpen = signal(false);
  loginOpen = signal(false);
  pin = '';
  pinError = signal(false);

  toggleMenu() { this.menuOpen.update(v => !v); }
  closeMenu() { this.menuOpen.set(false); }

  openLogin() { this.loginOpen.set(true); this.pin = ''; this.pinError.set(false); }
  closeLogin() { this.loginOpen.set(false); }

  submitLogin() {
    if (this.auth.login(this.pin)) { this.closeLogin(); }
    else { this.pinError.set(true); this.pin = ''; }
  }
}
