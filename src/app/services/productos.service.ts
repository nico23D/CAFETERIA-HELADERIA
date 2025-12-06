import { Injectable } from '@angular/core';
import { getFirestore, collection, getDocs, query, where } from 'firebase/firestore';
import { initializeApp } from 'firebase/app';
import { environment } from '../../environments/environment';

const app = initializeApp(environment.firebase);
const db = getFirestore(app);

export interface Producto {
  nombre: string;
  precio: string;
  categoria: string;
  descripcion: string;
  imagen?: string;
}

@Injectable({ providedIn: 'root' })
export class ProductosService {

  constructor() {}

  async getProductosPorCategoria(categoria: string): Promise<Producto[]> {
    const col = collection(db, 'productos');
    const q = query(col, where('categoria', '==', categoria));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => doc.data() as Producto);
  }

  async getTodosProductos(): Promise<Producto[]> {
    const col = collection(db, 'productos');
    const snapshot = await getDocs(col);
    return snapshot.docs.map(doc => doc.data() as Producto);
  }
}
