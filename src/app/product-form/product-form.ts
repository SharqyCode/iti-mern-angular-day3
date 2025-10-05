import { Component, EventEmitter, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Product from '../models/product.model';

@Component({
  selector: 'app-product-form',
  imports: [FormsModule],
  templateUrl: './product-form.html',
  styleUrl: './product-form.css',
})
export class ProductForm {
  name: string = '';
  price: number | null = null;
  category: string = '';
  @Output() productAdded = new EventEmitter<Product>();
  addProduct() {
    if (this.name && this.price && this.category) {
      const newProduct: Product = {
        name: this.name,
        price: this.price,
        category: this.category,
      };
       this.productAdded.emit(newProduct);
      this.name = '';
      this.price = null;
      this.category = '';
    }
  }
}
