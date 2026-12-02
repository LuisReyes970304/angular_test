import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Elements } from './elements/elements';

interface productMethod {
  id: number,
  name: string,
  price: number
}

@Component({
  imports: [RouterOutlet, Elements],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('Luis');
  protected readonly counter = signal(0);
  increment(){
    this.counter.update( value => value + 1);
  }
  decrement(){
    this.counter.update(
      value => {
        if(value == 0){
          return 0
        }
        return value - 1
      });
  }
  reset() {
    this.counter.set(0);
  }

  protected readonly products = signal<productMethod[]>([
    {id: 1, name: "teclado", price: 2000},
    {id: 2, name: "mouse", price: 1500}
  ]);

  protected vaciar() {
    this.products.set([]);
  }

  protected addProduct(newItem: { name: string; price: number }) {
    this.products.update(currentProducts => {
      const nextId = currentProducts.length > 0 
        ? Math.max(...currentProducts.map(p => p.id)) + 1 
        : 1;

      return [...currentProducts, { id: nextId, ...newItem }];
    });
  }


}
