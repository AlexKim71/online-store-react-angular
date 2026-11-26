import { TestBed } from '@angular/core/testing';
import { SelectionService } from './selection.service';

describe('SelectionService', () => {
  it('stores only resource IDs and derives a live selection count', () => {
    TestBed.configureTestingModule({});
    const selection = TestBed.inject(SelectionService);

    selection.toggle('res-01');
    selection.toggle('res-02');
    expect(selection.selectedIds()).toEqual(['res-01', 'res-02']);
    expect(selection.selectedCount()).toBe(2);

    selection.toggle('res-01');
    expect(selection.selectedIds()).toEqual(['res-02']);
    expect(selection.selectedCount()).toBe(1);
  });
});
