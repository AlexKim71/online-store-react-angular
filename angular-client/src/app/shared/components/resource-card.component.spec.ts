import { provideRouter } from '@angular/router';
import { TestBed } from '@angular/core/testing';
import { ResourceCardComponent } from './resource-card.component';
import type { Resource } from '../../core/api/models';

describe('ResourceCardComponent', () => {
  it('emits the resource ID from its action without mutating its input', () => {
    TestBed.configureTestingModule({
      imports: [ResourceCardComponent],
      providers: [provideRouter([])],
    });
    const fixture = TestBed.createComponent(ResourceCardComponent);
    const resource: Resource = {
      id: 'res-01',
      categoryId: 'cat-01',
      title: 'Навчальний товар',
      description: '',
      priceMinor: 12550,
      available: 2,
      isActive: true,
      version: 1,
      tags: [],
      details: { sku: 'SKU-01', brand: 'Brand' },
    };
    fixture.componentRef.setInput('resource', resource);
    let emittedId = '';
    fixture.componentInstance.selectionToggled.subscribe((id) => emittedId = id);
    fixture.detectChanges();

    const button = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    button.click();

    expect(emittedId).toBe('res-01');
    expect(resource.available).toBe(2);
    expect(fixture.nativeElement.textContent).toContain('125.50 грн');
  });
});
