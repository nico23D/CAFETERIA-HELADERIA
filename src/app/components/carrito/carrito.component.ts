import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../../services/cart.service';

import {
  IonCard, IonCardHeader, IonCardContent,
  IonList, IonItem, IonLabel, IonButton, IonIcon
} from '@ionic/angular/standalone';

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, addDoc } from 'firebase/firestore';
import { environment } from '../../../environments/environment';

const app = initializeApp(environment.firebase);
const db = getFirestore(app);

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [
    CommonModule,
    IonCard,
    IonCardHeader,
    IonCardContent,
    IonList,
    IonItem,
    IonLabel,
    IonButton,
    IonIcon
  ],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.scss']
})
export class CarritoComponent {

  tipoEntrega: 'local' | 'delivery' = 'local';

  constructor(public cart: CartService) {}

  get cartItems() {
    return this.cart.getItems();
  }

  get total() {
    return this.cart.totalPrice();
  }

  get totalItems() {
    return this.cart.totalItems();
  }

  setTipoEntrega(tipo: 'local' | 'delivery') {
    this.tipoEntrega = tipo;
  }

  quitar(i: number) {
    this.cart.removeIndex(i);
  }

  vaciar() {
    this.cart.clear();
  }

  async confirmarPedido() {
    if (!this.cartItems.length) {
      alert('El carrito está vacío');
      return;
    }

    const direccion = 
      this.tipoEntrega === 'delivery'
        ? 'Jr. El Cliente 456 – Casa'
        : 'Av. Los Olivos 123 – Local';

    const pedido = {
      productos: this.cartItems,
      total: this.total,
      tipoEntrega: this.tipoEntrega,
      direccion,
      fecha: new Date()
    };

    try {
      const ref = collection(db, 'pedidos');
      await addDoc(ref, pedido);

      alert('Pedido enviado correctamente');
      this.cart.clear();
    } catch (e) {
      console.error(e);
      alert('Error al enviar el pedido');
    }
  }
}
