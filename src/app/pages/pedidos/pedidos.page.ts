import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent
} from '@ionic/angular/standalone';

import { initializeApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';
import { environment } from '../../../environments/environment';

const app = initializeApp(environment.firebase);
const db = getFirestore(app);

@Component({
  selector: 'app-pedidos',
  standalone: true,
  templateUrl: './pedidos.page.html',
  styleUrls: ['./pedidos.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonCard,
    IonCardHeader,
    IonCardTitle,
    IonCardSubtitle,
    IonCardContent
  ]
})
export class PedidosPage implements OnInit {

  pedidos: any[] = [];

  async ngOnInit() {
    await this.cargarPedidos();
  }

  async cargarPedidos() {
    try {
      const ref = collection(db, 'pedidos');
      const snap = await getDocs(ref);

      this.pedidos = snap.docs.map(d => ({
        id: d.id,
        ...d.data() as any
      }));

      console.log('Pedidos cargados:', this.pedidos);

    } catch (e) {
      console.error('Error al cargar pedidos', e);
    }
  }
}
