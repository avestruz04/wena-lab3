import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.page.html',
  styleUrls: ['./product-list.page.scss'],
  standalone: true,
  imports: [CommonModule, IonicModule]
})
export class ProductListPage {
  products = [
    {
      id: 1,
      name: 'Designer Leather Handbag',
      price: 129.99,
      description: 'Premium leather handbag with multiple compartments.',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop'
    },
    {
      id: 2,
      name: 'Elegant Evening Clutch',
      price: 89.99,
      description: 'Perfect for special occasions and evening events.',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop'
    },
    {
      id: 3,
      name: 'Casual Canvas Tote',
      price: 49.99,
      description: 'Spacious and durable canvas tote for everyday use.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
    },
    {
      id: 4,
      name: 'Vintage Crossbody Bag',
      price: 79.99,
      description: 'Classic vintage style with adjustable strap.',
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&h=500&fit=crop'
    },
    {
      id: 5,
      name: 'Luxury Shoulder Bag',
      price: 199.99,
      description: 'High-end luxury bag with gold-tone hardware.',
      image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=500&h=500&fit=crop'
    },
    {
      id: 6,
      name: 'Minimalist Backpack',
      price: 69.99,
      description: 'Sleek minimalist backpack for modern professionals.',
      image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=500&fit=crop'
    },
    {
      id: 7,
      name: 'Boho Fringe Bag',
      price: 59.99,
      description: 'Bohemian style with beautiful fringe details.',
      image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500&h=500&fit=crop'
    },
    {
      id: 8,
      name: 'Structured Satchel',
      price: 149.99,
      description: 'Professional satchel with structured design.',
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=500&h=500&fit=crop'
    }
  ];
}