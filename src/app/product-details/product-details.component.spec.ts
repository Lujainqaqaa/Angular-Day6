import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppRoutingModule } from '../app-routing-module';

describe('ProductDetailsComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AppRoutingModule] });
  });

  it('shows the product that matches the route ID', async () => {
    const page = await RouterTestingHarness.create('/products/3');
    const content = page.routeNativeElement!;

    expect(content.querySelector('h1')?.textContent).toContain('AirPods');
    expect(content.textContent).toContain('Discount: 15%');
  });
});
