import { Component, EventEmitter, Input, Output } from '@angular/core';
import Product from '../models/product.model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-item',
  imports: [FormsModule],
  templateUrl: './product-item.html',
  styleUrl: './product-item.css'
})
export class ProductItem {
  @Input() product!: Product;
  @Output() deleteProd = new EventEmitter<void>();
  @Output() favorite = new EventEmitter<void>();
   @Output() update = new EventEmitter<any>();

  editMode = false;
  editedProduct: any = {};
  enableEdit() {
    this.editMode = true;
    this.editedProduct = { ...this.product }; // clone
  }

  saveEdit() {
    this.update.emit(this.editedProduct);
    this.editMode = false;
  }

  cancelEdit() {
    this.editMode = false;
  }
}
