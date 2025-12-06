import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonContent, IonHeader, IonTitle, IonToolbar, IonSegment, IonSegmentButton,
  IonGrid, IonRow, IonCol, IonCard, IonCardHeader,
  IonCardTitle, IonCardSubtitle, IonCardContent, IonButton,IonIcon,IonLabel
} from '@ionic/angular/standalone';
import { CartService } from '../../services/cart.service';
import { CartFabComponent } from '../../components/cart-fab/cart-fab.component';
import { ProductosService, Producto } from '../../services/productos.service';

@Component({
  selector: 'app-catalogo',
  templateUrl: './catalogo.page.html',
  styleUrls: ['./catalogo.page.scss'],
  standalone: true,
  imports: [
    IonContent, IonHeader, IonTitle, IonToolbar, IonSegment, IonSegmentButton,
    IonGrid, IonRow, IonCol, IonCard, IonCardHeader, IonCardTitle,
    IonCardSubtitle, IonCardContent, IonButton, CommonModule,
    CartFabComponent,IonIcon,IonLabel
  ]
})
export class CatalogoPage implements OnInit {

  categoria: string = 'helados';
  productos: Producto[] = [];

  constructor(private cart: CartService, private productosService: ProductosService) {}

  ngOnInit() {
    this.cargarProductos(); // carga la categoría inicial
  }

  async cargarProductos() {
    this.productos = await this.productosService.getProductosPorCategoria(this.categoria);
    // asigna imagen por defecto si no tiene
    this.productos.forEach(p => {
      if (!p.imagen) p.imagen = '../../../assets/logo.png';
    });
  }

  // esta función se llama cuando cambias el segmento
  async onCategoriaChange(event: any) {
    this.categoria = String(event?.detail?.value ?? 'helados');
    await this.cargarProductos();
  }

  agregar(item: Producto) {
    this.cart.addItem(item);
  }
}
