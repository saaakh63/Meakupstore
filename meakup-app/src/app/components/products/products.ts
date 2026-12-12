import { Component } from '@angular/core';
import { CommonModule, DecimalPipe } from '@angular/common';

interface P { name:string; sub:string; cat:string; price:number; was?:number; image:string; badge?:string; rating:number; }

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.scss'
})
export class Products {
  filters = ['All','Lips','Eyes','Skin','Sets'];
  active  = 'All';

  all: P[] = [
    { name:'Cybele Velvet Matte',  sub:'Nude Matte Lipstick',    cat:'Lips',  price:235,              image:'51tGzHNZGHL._AC._SR360,460.jpg',              badge:'Bestseller', rating:5 },
    { name:'Monaya Creamy Red',    sub:'Classic Red Lipstick',   cat:'Lips',  price:175,              image:'61536+Bh1vL._AC._SR360,460.jpg',              badge:'New',        rating:5 },
    { name:'Essence Extreme',      sub:'Crazy Volume Mascara',   cat:'Eyes',  price:120,              image:'61YUBhHDyHL._AC._SR360,460.jpg',              badge:'Sale',       rating:4 },
    { name:'Velvet Rouge',         sub:'Satin Finish Lip Color', cat:'Lips',  price:255,              image:'60bf6d3d-63d8-4f61-8579-0c8a76d6599c.avif',                      rating:5 },
    { name:'Noir Serum',           sub:'Anti-Aging Foundation',  cat:'Skin',  price:435, was:580,     image:'4a50368b-ca5c-4d80-903e-a0fb2e850a32.avif',  badge:'Sale',       rating:4 },
    { name:'Scarlet Eye',          sub:'Precision Liner Set',    cat:'Eyes',  price:175,              image:'02e04e0a-9bf3-4143-a0c6-ffc65cd9427f.avif',  badge:'New',        rating:5 },
    { name:'Lumière Glow',         sub:'Illuminating Highlighter',cat:'Skin', price:270,              image:'cb997e99-b964-455b-8e9a-415167f13bd5.avif',                     rating:4 },
    { name:'Prestige Set',         sub:'Complete Luxury Kit',    cat:'Sets',  price:900, was:1150,    image:'51tGzHNZGHL._AC._SR360,460.jpg',              badge:'Value',      rating:5 },
  ];

  get list() {
    return this.active === 'All' ? this.all : this.all.filter(p => p.cat === this.active);
  }

  stars(n: number) { return Array(5).fill(0).map((_,i) => i < n); }
}
