import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css',
})
export class ProductsComponent {
  private readonly service = inject(ProductService);
  protected products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();
  }

  protected deleteProduct(id: number): void {
    this.service.deleteProduct(id);
    this.loadProducts();
  }

  private loadProducts(): void {
    this.service.getProductsObservable().subscribe(products => this.products = products);
  }
}
