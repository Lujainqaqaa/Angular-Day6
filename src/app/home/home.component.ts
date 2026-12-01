import { Component, inject } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';

@Component({
  imports: [CurrencyPipe, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css',
})
export class HomeComponent {
  private readonly service = inject(ProductService);
  protected readonly featured = this.service.getProducts().slice(0, 3);
  protected count = { total: 0, available: 0 };

  ngOnInit(): void {
    this.service.getProductCount().subscribe(count => this.count = count);
  }
}
