import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';


@Component({
  imports: [RouterOutlet],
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

  protected readonly products = signal([
    {id: 1, name: "teclado", precio: 2000},
    {id: 2, name: "mouse", precio: 1500}
  ]);

  protected readonly productName = document.getElementById("productName");;

  protected vaciar() {
    this.products.set([]);
  }

}
