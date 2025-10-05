import { Component } from '@angular/core';
import { ProductForm } from "../../product-form/product-form";
import Product from '../../models/product.model';
import { ProductItem } from "../../product-item/product-item";
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-product-dashboard',
  imports: [ProductForm, ProductItem, FormsModule],
  templateUrl: './product-dashboard.html',
  styleUrl: './product-dashboard.css'
})
export class ProductDashboard {
  products: Product[] = []

   favoriteProduct: string = this.products.find(p => p.favorite)?.name || 'None';

  addProduct(product: Product) {
    this.products.push(product);
  }

  deleteProduct(index: number) {
    this.products.splice(index, 1);
  }

  markFavorite(product: Product) {
    this.products.forEach(p => (p.favorite = false)); // only one favorite
    product.favorite = true;
    this.favoriteProduct = product.name;
  }

  updateProduct(index: number, updatedProduct: any) {
  this.products[index] = { ...updatedProduct };
}
}
