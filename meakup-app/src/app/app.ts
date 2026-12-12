import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, NgZone } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { Navbar } from './components/navbar/navbar';
import { Hero } from './components/hero/hero';
import { Products } from './components/products/products';
import { About } from './components/about/about';
import { Footer } from './components/footer/footer';

@Component({
  selector: 'app-root',
  imports: [Navbar, Hero, Products, About, Footer],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit, OnDestroy {
  private cleanup: (() => void)[] = [];

  constructor(@Inject(PLATFORM_ID) private platformId: object, private zone: NgZone) {}

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    // Run animation loops outside Angular so they don't trigger change detection every frame
    this.zone.runOutsideAngular(() => {
      this.initReveal();
      this.initCursor();
    });
  }

  ngOnDestroy() { this.cleanup.forEach(fn => fn()); }

  /** Adds `.in-view` to any .reveal / .reveal-img / .observe-me element once it scrolls into view. */
  private initReveal() {
    const selector = '.reveal, .reveal-img, .observe-me';
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll(selector).forEach(el => el.classList.add('in-view'));
      return;
    }
    const io = new IntersectionObserver(entries => entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
    }), { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });

    const scan = () => document.querySelectorAll(`${selector}`).forEach(el => {
      if (!el.classList.contains('in-view')) io.observe(el);
    });
    scan();
    // Re-scan when lists re-render (e.g. product filter)
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    this.cleanup.push(() => { io.disconnect(); mo.disconnect(); });
  }

  /** Smooth trailing cursor; grows over links and buttons. */
  private initCursor() {
    if (!window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const dot = document.querySelector<HTMLElement>('.cursor');
    const ring = document.querySelector<HTMLElement>('.cursor-follower');
    if (!dot || !ring) return;

    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my, raf = 0;
    const move = (e: MouseEvent) => {
      mx = e.clientX; my = e.clientY;
      dot.style.transform = `translate(${mx}px, ${my}px) translate(-50%,-50%)`;
      const target = e.target as HTMLElement;
      ring.classList.toggle('hover', !!target.closest('a, button'));
    };
    const loop = () => {
      rx += (mx - rx) * 0.14; ry += (my - ry) * 0.14;
      ring.style.transform = `translate(${rx}px, ${ry}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };
    document.addEventListener('mousemove', move);
    raf = requestAnimationFrame(loop);
    this.cleanup.push(() => { document.removeEventListener('mousemove', move); cancelAnimationFrame(raf); });
  }
}
