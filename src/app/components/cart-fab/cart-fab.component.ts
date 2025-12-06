import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';
import { CarritoComponent } from '../carrito/carrito.component';

@Component({
  selector: 'app-cart-fab',
  standalone: true,
  imports: [CommonModule, CarritoComponent],
  templateUrl: './cart-fab.component.html',
  styleUrls: ['./cart-fab.component.scss']
})
export class CartFabComponent {
  abierto = false;
  total = 0;

  constructor(private cart: CartService) {
    this.update();
    this.cart.change.subscribe(() => this.update());
  }

  update() { this.total = this.cart.totalItems(); }

  toggle() { this.abierto = !this.abierto; }
}
  