import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: any[] = [];
  change = new BehaviorSubject<void>(undefined);

  getItems() { return this.items; }

  addItem(product: any) {
    const p = this.items.find(x => x.nombre === product.nombre);
    if (p) p.cantidad++;
    else this.items.push({ ...product, cantidad: 1 });
    this.change.next();
  }

  removeIndex(i: number) { this.items.splice(i,1); this.change.next(); }

  clear() { this.items = []; this.change.next(); }

  totalItems() { return this.items.reduce((s,x)=> s + (x.cantidad||0), 0); 
    
  }
  totalPrice(): number {
  return this.items.reduce((total, item) => total + (item.precio * (item.cantidad || 1)), 0);
}

}
