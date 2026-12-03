import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { ApiService } from '../../core/api/api.service';
import { ResourceEditorComponent } from './resource-editor.component';

describe('ResourceEditorComponent unsaved changes', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ResourceEditorComponent],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              data: { editorData: { categories: [] } },
              paramMap: convertToParamMap({}),
            },
          },
        },
        { provide: ApiService, useValue: {} },
      ],
    }).compileComponents();
  });

  afterEach(() => {
    TestBed.resetTestingModule();
  });

  it('warns before closing the page after the form has changed', () => {
    const fixture = TestBed.createComponent(ResourceEditorComponent);
    fixture.detectChanges();

    const title = fixture.nativeElement.querySelector('#resource-title') as HTMLInputElement;
    title.value = 'Нова назва';
    title.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const event = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    fixture.destroy();
  });

  it('does not warn before closing a pristine form', () => {
    const fixture = TestBed.createComponent(ResourceEditorComponent);
    fixture.detectChanges();

    const event = new Event('beforeunload', { cancelable: true });
    window.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
    fixture.destroy();
  });
});
