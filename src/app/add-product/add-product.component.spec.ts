import { ApplicationRef } from '@angular/core';
import { Router } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppRoutingModule } from '../app-routing-module';

describe('AddProductComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AppRoutingModule] });
  });

  it('adds a product and returns to the list', async () => {
    const page = await RouterTestingHarness.create('/add-product');
    await TestBed.inject(ApplicationRef).whenStable();
    const content = page.routeNativeElement!;
    for (const field of ['name', 'description', 'category']) {
      const input = content.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[name="${field}"]`,
      )!;
      input.value = field === 'name' ? 'Test Keyboard' : 'Accessories';
      input.dispatchEvent(new Event('input'));
    }
    page.detectChanges();
    content.querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    await TestBed.inject(ApplicationRef).whenStable();
    page.detectChanges();

    expect(TestBed.inject(Router).url).toBe('/products');
    expect(page.routeNativeElement?.textContent).toContain('Test Keyboard');
  });
});
