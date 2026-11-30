import { Component, signal } from '@angular/core';
import {form, FormField} from '@angular/forms/signals';


@Component({
  imports: [FormField],
  selector: 'app-elements',
  styleUrl: './elements.css',
    template: `
    <input type="email" [formField]="loginForm.email" />
    <input type="password" [formField]="loginForm.password" />
  `,
})
export class Elements {
  newProductModel = signal({
    name: '',
    price: '',
  });

  loginForm = form(this.newProductModel);
}

