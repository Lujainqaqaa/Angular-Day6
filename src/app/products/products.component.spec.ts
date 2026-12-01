import { TestBed } from '@angular/core/testing';
import { RouterTestingHarness } from '@angular/router/testing';
import { AppRoutingModule } from '../app-routing-module';

describe('ProductsComponent', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ imports: [AppRoutingModule] });
  });

  it('removes a product when Delete is clicked', async () => {
    const page = await RouterTestingHarness.create('/products');
    const content = page.routeNativeElement!;

    expect(content.querySelectorAll('.card')).toHaveLength(8);
    content.querySelector<HTMLButtonElement>('.delete')!.click();
    page.detectChanges();

    expect(content.querySelectorAll('.card')).toHaveLength(7);
  });
});
