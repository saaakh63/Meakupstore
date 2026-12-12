import { Component, AfterViewInit, OnDestroy, Inject, PLATFORM_ID, ChangeDetectorRef } from '@angular/core';
import { CommonModule, isPlatformBrowser } from '@angular/common';

interface Stat { value: number; suffix: string; label: string; shown: number; }

@Component({
  selector: 'app-hero',
  imports: [CommonModule],
  templateUrl: './hero.html',
  styleUrl: './hero.scss'
})
export class Hero implements AfterViewInit, OnDestroy {
  /** Delay (ms) before hero intro starts — matches the preloader curtain in app.scss */
  private readonly INTRO_DELAY = 2300;
  private timers: ReturnType<typeof setTimeout>[] = [];
  private raf = 0;
  private finePointer = false;

  pts = Array.from({ length: 18 }, () => ({
    x: Math.random() * 100 + '%', y: Math.random() * 100 + '%',
    d: Math.random() * 6 + 's', s: (5 + Math.random() * 6) + 's'
  }));

  stats: Stat[] = [
    { value: 120, suffix: '+', label: 'Products', shown: 120 },
    { value: 50,  suffix: 'K+', label: 'Clients', shown: 50 },
    { value: 12,  suffix: '',  label: 'Awards',   shown: 12 },
  ];

  marquee = [
    'Luxury Makeup', 'Velvet Rouge', 'Premium Beauty', 'Bold & Beautiful', 'Red Glam Look', 'Artisan Cosmetics',
    'Luxury Makeup', 'Velvet Rouge', 'Premium Beauty', 'Bold & Beautiful', 'Red Glam Look', 'Artisan Cosmetics',
  ];

  imgTransform = '';
  frameTransform = '';
  ghostTransform = '';

  constructor(@Inject(PLATFORM_ID) private platformId: object, private cdr: ChangeDetectorRef) {}

  ngAfterViewInit() {
    if (!isPlatformBrowser(this.platformId)) return;
    this.finePointer = window.matchMedia('(hover:hover) and (pointer:fine)').matches;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    this.stats.forEach(s => s.shown = 0);
    this.cdr.detectChanges();
    this.timers.push(setTimeout(() => this.countUp(), this.INTRO_DELAY));
  }

  ngOnDestroy() {
    this.timers.forEach(clearTimeout);
    cancelAnimationFrame(this.raf);
  }

  /** Eased count-up for the stats row. */
  private countUp() {
    const start = performance.now(), dur = 1800;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const e = 1 - Math.pow(1 - t, 4);
      this.stats.forEach(s => s.shown = Math.round(s.value * e));
      this.cdr.detectChanges();
      if (t < 1) this.raf = requestAnimationFrame(tick);
    };
    this.raf = requestAnimationFrame(tick);
  }

  /** Subtle mouse parallax: image, gold frame and ghost word move at different depths. */
  onMove(e: MouseEvent) {
    if (!this.finePointer) return;
    const x = e.clientX / window.innerWidth - 0.5;
    const y = e.clientY / window.innerHeight - 0.5;
    this.imgTransform   = `scale(1.08) translate(${x * -14}px, ${y * -14}px)`;
    this.frameTransform = `translate(${x * 22}px, ${y * 22}px)`;
    this.ghostTransform = `translate(calc(-50% + ${x * -40}px), calc(-50% + ${y * -20}px))`;
  }

  onLeave() {
    this.imgTransform = this.frameTransform = this.ghostTransform = '';
  }
}
