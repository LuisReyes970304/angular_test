import { Component, output, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-elements',
  styleUrl: './elements.css',
  templateUrl: './elements.html'
})
export class Elements {
  readonly productAdded = output<{ name: string; price: number }>();

  newProductModel = signal({
    name: '',
    price: null as number | null,
  });

  protected readonly productForm = form(this.newProductModel);

  onSubmit(event: Event) {
    event.preventDefault();
    const { name, price } = this.newProductModel();

    if (name.trim() && price !== null) {
      this.productAdded.emit({ name: name.trim(), price });
      this.newProductModel.set({ name: '', price: null });
    }
  }
}


