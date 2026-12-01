import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppRoutingModule } from '../app-routing-module';

describe('HomeComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AppRoutingModule] });
  });

  it('shows the product counts and three featured products', async () => {
    const page = await RouterTestingHarness.create('/');
    const content = page.routeNativeElement!;

    expect(content.textContent).toContain('8 Total Products');
    expect(content.textContent).toContain('5 Available Products');
    expect(content.querySelectorAll('.card')).toHaveLength(3);
  });
});
