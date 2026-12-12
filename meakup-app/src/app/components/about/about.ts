import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-about',
  imports: [CommonModule],
  templateUrl: './about.html',
  styleUrl: './about.scss'
})
export class About {
  // Scroll reveal for .observe-me elements is handled globally in App

  values = [
    { icon: '✦', title: 'Cruelty-Free', desc: 'Never tested on animals' },
    { icon: '◆', title: 'Vegan Formula', desc: '100% plant-based ingredients' },
    { icon: '●', title: 'Sustainable',   desc: 'Eco-conscious packaging' },
  ];

  features = [
    { icon: '🌹', title: 'Premium Pigments', desc: 'Ultra-rich color payoff that lasts all day without fading or creasing.' },
    { icon: '💧', title: 'Hydrating Base',   desc: 'Infused with hyaluronic acid and vitamin E to nourish while you wear.' },
    { icon: '⚗️', title: 'Lab Perfected',    desc: 'Dermatologist tested formulas suitable for all skin types including sensitive.' },
    { icon: '♻️', title: 'Zero Waste',       desc: 'Sustainable packaging designed with refillable options to reduce footprint.' },
  ];

  testimonials = [
    {
      text: 'The Cybele lipstick is unlike anything I have tried. It stays on for 12 hours and feels completely comfortable. Absolutely obsessed.',
      name: 'Sofia Laurent', role: 'Fashion Editor, Paris',
      image: '60bf6d3d-63d8-4f61-8579-0c8a76d6599c.avif'
    },
    {
      text: 'MEAKUP changed how I think about luxury cosmetics. The quality is extraordinary and the packaging is stunning. Worth every penny.',
      name: 'Isabella Ross', role: 'Beauty Influencer',
      image: '4a50368b-ca5c-4d80-903e-a0fb2e850a32.avif'
    },
    {
      text: 'As a makeup artist, I am very particular about products. MEAKUP consistently delivers professional results that photograph beautifully.',
      name: 'Amara Nwosu', role: 'Celebrity MUA',
      image: '02e04e0a-9bf3-4143-a0c6-ffc65cd9427f.avif'
    },
  ];

  /* product images for the visual grid */
  storyImages = [
    '51tGzHNZGHL._AC._SR360,460.jpg',
    '61536+Bh1vL._AC._SR360,460.jpg',
    '61YUBhHDyHL._AC._SR360,460.jpg',
  ];

}
