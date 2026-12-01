import { Injectable } from '@angular/core';
import { Observable, map, of } from 'rxjs';
import { Product } from '../models/product.model';

const images = 'https://cdn.dummyjson.com/product-images';

@Injectable({ providedIn: 'root' })
export class ProductService {
  private nextId = 9;
  private products: Product[] = [
    { id: 1, name: 'iPhone 13 Pro', description: 'A phone with a sharp OLED display.', price: 699, category: 'Phones', image: images + '/smartphones/iphone-13-pro/thumbnail.webp', isAvailable: true, discount: 10 },
    { id: 2, name: 'MacBook Pro', description: 'A laptop for work and study.', price: 1299, category: 'Laptops', image: images + '/laptops/apple-macbook-pro-14-inch-space-grey/thumbnail.webp', isAvailable: true, discount: 0 },
    { id: 3, name: 'AirPods', description: 'Wireless earbuds with a charging case.', price: 129, category: 'Audio', image: images + '/mobile-accessories/apple-airpods/thumbnail.webp', isAvailable: true, discount: 15 },
    { id: 4, name: 'Samsung Galaxy S10', description: 'An Android phone with an AMOLED display.', price: 299, category: 'Phones', image: images + '/smartphones/samsung-galaxy-s10/thumbnail.webp', isAvailable: false, discount: 0 },
    { id: 5, name: 'Huawei MateBook X Pro', description: 'A lightweight laptop with a bright display.', price: 999, category: 'Laptops', image: images + '/laptops/huawei-matebook-x-pro/thumbnail.webp', isAvailable: true, discount: 5 },
    { id: 6, name: 'Apple Watch', description: 'A watch for activity tracking and notifications.', price: 249, category: 'Wearables', image: images + '/mobile-accessories/apple-watch-series-4-gold/thumbnail.webp', isAvailable: false, discount: 0 },
    { id: 7, name: 'Oppo A57', description: 'An everyday phone with a large screen.', price: 159, category: 'Phones', image: images + '/smartphones/oppo-a57/thumbnail.webp', isAvailable: true, discount: 0 },
    { id: 8, name: 'Lenovo Yoga', description: 'A convertible laptop with a touchscreen.', price: 849, category: 'Laptops', image: images + '/laptops/lenovo-yoga-920/thumbnail.webp', isAvailable: false, discount: 10 },
  ];

  getProducts(): Product[] {
    return [...this.products];
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  createProductId(): number {
    return this.nextId++;
  }

  addProduct(product: Product): void {
    this.products.push(product);
  }

  updateProduct(id: number, updatedProduct: Product): void {
    this.products = this.products.map(product =>
      product.id === id ? { ...updatedProduct, id } : product,
    );
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(product => product.id !== id);
  }

  getProductsObservable(): Observable<Product[]> {
    return of(this.getProducts());
  }

  getProductCount(): Observable<{ total: number; available: number }> {
    return this.getProductsObservable().pipe(
      map(products => ({
        total: products.length,
        available: products.filter(product => product.isAvailable).length,
      })),
    );
  }
}
