import { Component, inject } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { Product } from '../models/product.model';
import { ProductService } from '../services/product.service';

@Component({
  imports: [FormsModule],
  templateUrl: './add-product.component.html',
  styleUrl: './add-product.component.css',
})
export class AddProductComponent {
  private readonly service = inject(ProductService);
  private readonly router = inject(Router);

  protected form: Omit<Product, 'id'> = {
    name: '',
    description: '',
    price: 0,
    category: '',
    image: '',
    isAvailable: true,
    discount: 0,
  };

  protected addProduct(form: NgForm): void {
    if (form.invalid || !this.form.name.trim() || !this.form.description.trim() || !this.form.category.trim()) {
      return;
    }

    const product: Product = { ...this.form, id: this.service.createProductId() };
    this.service.addProduct(product);
    void this.router.navigate(['/products']);
  }
}
