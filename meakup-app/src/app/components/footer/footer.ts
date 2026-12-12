import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.scss'
})
export class Footer {
  brandLetters = 'MEAKUP'.split('');

  columns = [
    { title: 'Collection',    links: ['Lips', 'Eyes', 'Skin', 'Sets & Kits', 'Bestsellers', 'New Arrivals'] },
    { title: 'Company',       links: ['About Us', 'Our Story', 'Sustainability', 'Press', 'Careers', 'Contact'] },
    { title: 'Customer Care', links: ['FAQ', 'Shipping & Returns', 'Track My Order', 'Beauty Advisor', 'Store Locator', 'Loyalty Program'] },
  ];
}
