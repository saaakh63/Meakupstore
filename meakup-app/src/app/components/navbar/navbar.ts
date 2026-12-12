import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss'
})
export class Navbar {
  scrolled  = false;
  menuOpen  = false;

  @HostListener('window:scroll')
  onScroll() { this.scrolled = window.scrollY > 50; }

  toggleMenu() {
    this.menuOpen = !this.menuOpen;
    document.body.style.overflow = this.menuOpen ? 'hidden' : '';
  }

  close() {
    this.menuOpen = false;
    document.body.style.overflow = '';
  }
}
