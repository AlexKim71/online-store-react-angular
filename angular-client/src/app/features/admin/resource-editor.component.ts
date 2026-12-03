import { Component, DestroyRef, HostListener, computed, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ApiService } from '../../core/api/api.service';
import {
  getApiErrorInfo,
  type ApiErrorInfo,
  type Category,
  type Resource,
  type ResourceInput,
} from '../../core/api/models';
import type { CategoriesResolution, ResourceResolution } from '../../core/routing/resolvers';
import { FocusFirstInvalidDirective } from '../../shared/directives/focus-first-invalid.directive';
import { integerValidator, tagsValidator, trimmedLengthValidator } from './resource-editor.validators';

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, FocusFirstInvalidDirective],
  template: `
    <h1>{{ currentResource() ? 'Редагування товару' : 'Створення товару' }}</h1>
    @if (categoriesError(); as error) {
      <section class="error-panel" role="alert">
        <p>Категорії недоступні: {{ error.message }}</p>
        <button type="button" (click)="reloadCategories()" [disabled]="loadingCategories()">
          {{ loadingCategories() ? 'Завантаження…' : 'Повторити завантаження категорій' }}
        </button>
      </section>
    }
    @if (resourceLoadError(); as error) {
      <section class="error-panel" role="alert">
        <p>Не вдалося завантажити товар: {{ error.message }}</p>
        <button type="button" (click)="reloadResource()" [disabled]="loadingResource()">
          {{ loadingResource() ? 'Завантаження…' : 'Повторити завантаження товару' }}
        </button>
      </section>
    }
    @if (serverError(); as error) {
      <section class="error-panel" role="alert">
        <p>{{ error.message }}</p>
        @if (error.code === 'VERSION_CONFLICT' || latestLoadError()) {
          <button type="button" [disabled]="loadingLatest()" (click)="reloadLatest()">
            {{ loadingLatest() ? 'Завантаження…' : 'Завантажити актуальну версію' }}
          </button>
        }
      </section>
    }
    @if (latestResource(); as latest) {
      <section class="info-panel" role="status">
        <p>Актуальна версія {{ latest.version }} завантажена. Перевірте дані перед повторним збереженням.</p>
        <p>На сервері зараз: {{ latest.title }} · SKU {{ latest.details.sku }} · бренд {{ latest.details.brand }}.</p>
      </section>
    }

    <form class="stacked-form" [formGroup]="form" (ngSubmit)="save()" appFocusFirstInvalid novalidate>
      <label for="resource-title">Назва товару</label>
      <input id="resource-title" formControlName="title" maxlength="120" required
        [attr.aria-invalid]="showError(form.controls.title)">
      @if (showError(form.controls.title)) { <p class="field-error" role="alert">Назва після trim має містити 2–120 символів.</p> }

      <label for="resource-description">Опис</label>
      <textarea id="resource-description" formControlName="description" maxlength="2000"></textarea>
      @if (form.controls.description.invalid && form.controls.description.touched) {
        <p class="field-error" role="alert">Опис не може перевищувати 2000 символів.</p>
      }

      <label for="resource-category">Категорія</label>
      <select id="resource-category" formControlName="categoryId" required
        [attr.aria-invalid]="showError(form.controls.categoryId)">
        <option value="">Оберіть категорію</option>
        @for (category of categories(); track category.id) {
          <option [value]="category.id">{{ category.name }}</option>
        }
      </select>
      @if (showError(form.controls.categoryId)) { <p class="field-error" role="alert">Оберіть наявну категорію.</p> }

      <label for="resource-price">Ціна (грн)</label>
      <input id="resource-price" type="number" formControlName="price" min="0" max="1000000" step="0.01"
        [attr.aria-invalid]="showError(form.controls.price)">
      @if (showError(form.controls.price)) { <p class="field-error" role="alert">Вкажіть ціну від 0 до 1 000 000 грн із точністю до копійки.</p> }

      <label for="resource-available">Доступний залишок</label>
      <input id="resource-available" type="number" formControlName="available" min="0" max="10000" step="1"
        [attr.aria-invalid]="showError(form.controls.available)">
      @if (showError(form.controls.available)) { <p class="field-error" role="alert">Залишок має бути цілим числом від 0 до 10000.</p> }

      <div formGroupName="details">
        <label for="resource-sku">SKU / Артикул</label>
        <input id="resource-sku" formControlName="sku" minlength="3" maxlength="30" required
          [attr.aria-invalid]="showError(form.controls.details.controls.sku)">
        @if (showError(form.controls.details.controls.sku) || serverFieldError('details.sku')) {
          <p class="field-error" role="alert">{{ serverFieldError('details.sku') || 'Артикул після trim має містити 3–30 символів і бути унікальним.' }}</p>
        }

        <label for="resource-brand">Бренд</label>
        <input id="resource-brand" formControlName="brand" maxlength="60" required
          [attr.aria-invalid]="showError(form.controls.details.controls.brand)">
        @if (showError(form.controls.details.controls.brand) || serverFieldError('details.brand')) {
          <p class="field-error" role="alert">{{ serverFieldError('details.brand') || 'Бренд після trim має містити 1–60 символів.' }}</p>
        }
      </div>

      <fieldset>
        <legend>Теги (0–5)</legend>
        @for (tag of tags.controls; track $index; let index = $index) {
          <div class="tag-row">
            <label [for]="'tag-' + index">Тег {{ index + 1 }}</label>
            <input [id]="'tag-' + index" [formControl]="tag" maxlength="24"
              [attr.aria-invalid]="tag.invalid && tag.touched">
            <button type="button" (click)="removeTag(index)" [attr.aria-label]="'Видалити тег ' + (index + 1)">Видалити</button>
          </div>
        }
        <button type="button" (click)="addTag()" [disabled]="tags.length >= 5">Додати тег</button>
        @if ((tags.invalid && (tags.touched || submitted())) || serverFieldError('tags')) {
          <p class="field-error" role="alert">
            {{ serverFieldError('tags') || 'Теги після trim мають бути непорожніми, унікальними без урахування регістру та не довшими за 24 символи.' }}
          </p>
        }
      </fieldset>

      <button type="submit" [disabled]="form.pending || saving() || categoriesError() !== null || resourceLoadError() !== null || loadingResource()">
        {{ saving() ? 'Збереження…' : 'Зберегти товар' }}
      </button>
    </form>
  `,
})
export class ResourceEditorComponent {
  private readonly fb = inject(FormBuilder).nonNullable;
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  protected readonly categories = signal<Category[]>([]);
  protected readonly categoriesError = signal<ApiErrorInfo | null>(null);
  protected readonly loadingCategories = signal(false);
  protected readonly currentResource = signal<Resource | null>(null);
  protected readonly resourceLoadError = signal<ApiErrorInfo | null>(null);
  protected readonly loadingResource = signal(false);
  protected readonly latestResource = signal<Resource | null>(null);
  protected readonly loadingLatest = signal(false);
  protected readonly latestLoadError = signal(false);
  protected readonly saving = signal(false);
  protected readonly submitted = signal(false);
  protected readonly serverError = signal<ApiErrorInfo | null>(null);
  protected readonly serverFieldErrors = signal<Record<string, string>>({});

  protected readonly tags = this.fb.array<FormControl<string>>([], { validators: [tagsValidator] });
  protected readonly form = this.fb.group({
    title: ['', [trimmedLengthValidator(2, 120)]],
    description: ['', [Validators.maxLength(2000)]],
    categoryId: ['', Validators.required],
    price: ['', [Validators.required, Validators.pattern(/^(0|[1-9]\d*)(\.\d{1,2})?$/), Validators.max(1_000_000)]],
    available: [0, [Validators.required, Validators.min(0), Validators.max(10000), integerValidator]],
    details: this.fb.group({
      sku: ['', [Validators.required, trimmedLengthValidator(3, 30)]],
      brand: ['', [Validators.required, trimmedLengthValidator(1, 60)]],
    }),
    tags: this.tags,
  });
  protected readonly isEditing = computed(() => this.currentResource() !== null);

  constructor() {
    const categoriesResult = this.route.snapshot.data['editorData'] as CategoriesResolution | undefined;
    if (categoriesResult && 'categories' in categoriesResult) {
      this.categories.set(categoriesResult.categories);
    } else if (categoriesResult && 'error' in categoriesResult) {
      this.categoriesError.set(categoriesResult.error);
    }
    const resourceResult = this.route.snapshot.data['resourceResult'] as ResourceResolution | undefined;
    if (resourceResult && 'resource' in resourceResult) {
      this.currentResource.set(resourceResult.resource);
      this.patchResource(resourceResult.resource);
    } else if (resourceResult && 'error' in resourceResult) {
      this.resourceLoadError.set(resourceResult.error);
    }
  }

  canLeave(): boolean {
    return !this.form.dirty;
  }

  @HostListener('window:beforeunload', ['$event'])
  protected warnBeforeUnload(event: BeforeUnloadEvent) {
    if (this.canLeave()) return;
    event.preventDefault();
    event.returnValue = '';
  }

  protected reloadCategories() {
    this.loadingCategories.set(true);
    this.api.getCategories().pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: ({ items }) => {
        this.categories.set(items);
        this.categoriesError.set(null);
        this.loadingCategories.set(false);
      },
      error: (error: unknown) => {
        this.categoriesError.set(getApiErrorInfo(error));
        this.loadingCategories.set(false);
      },
    });
  }

  protected reloadResource() {
    const id = this.route.snapshot.paramMap.get('id');
    if (!id) return;
    this.loadingResource.set(true);
    this.api.getResource(id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (resource) => {
        this.currentResource.set(resource);
        this.resourceLoadError.set(null);
        this.patchResource(resource);
        this.loadingResource.set(false);
      },
      error: (error: unknown) => {
        this.resourceLoadError.set(getApiErrorInfo(error));
        this.loadingResource.set(false);
      },
    });
  }

  protected showError(control: AbstractControl): boolean {
    return control.invalid && (control.touched || this.submitted());
  }

  protected serverFieldError(key: string): string | undefined {
    return this.serverFieldErrors()[key];
  }

  protected addTag() {
    if (this.tags.length >= 5) return;
    this.tags.push(this.fb.control('', [Validators.required, Validators.maxLength(24)]));
    this.tags.markAsDirty();
  }

  protected removeTag(index: number) {
    this.tags.removeAt(index);
    this.tags.markAsDirty();
  }

  protected save() {
    if (this.route.snapshot.paramMap.has('id') && !this.currentResource()) return;
    this.submitted.set(true);
    this.form.markAllAsTouched();
    this.tags.markAsTouched();
    if (this.form.invalid || this.categoriesError()) return;

    const raw = this.form.getRawValue();
    const priceMinor = parsePriceToMinor(raw.price);
    if (priceMinor === null) {
      this.form.controls.price.setErrors({ invalidPrice: true });
      return;
    }
    const payload: ResourceInput = {
      categoryId: raw.categoryId,
      title: raw.title.trim(),
      description: raw.description.trim(),
      priceMinor,
      available: raw.available,
      details: {
        sku: raw.details.sku.trim(),
        brand: raw.details.brand.trim(),
      },
      tags: raw.tags.map((tag) => tag.trim()),
      isActive: this.currentResource()?.isActive ?? true,
    };

    const resource = this.currentResource();
    const operation = resource
      ? this.api.updateResource(resource.id, resource.version, payload)
      : this.api.createResource(payload);
    this.serverError.set(null);
    this.serverFieldErrors.set({});
    this.saving.set(true);
    operation.pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: () => {
        this.saving.set(false);
        this.form.markAsPristine();
        void this.router.navigate(['/admin']);
      },
      error: (error: unknown) => {
        const info = getApiErrorInfo(error);
        this.saving.set(false);
        this.serverError.set(info);
        this.serverFieldErrors.set(info.fields);
      },
    });
  }

  protected reloadLatest() {
    const current = this.currentResource();
    if (!current) return;
    this.loadingLatest.set(true);
    this.latestLoadError.set(false);
    this.api.getResource(current.id).pipe(takeUntilDestroyed(this.destroyRef)).subscribe({
      next: (latest) => {
        this.currentResource.set(latest);
        this.latestResource.set(latest);
        this.serverError.set(null);
        this.serverFieldErrors.set({});
        this.latestLoadError.set(false);
        this.loadingLatest.set(false);
      },
      error: (error: unknown) => {
        this.serverError.set(getApiErrorInfo(error));
        this.latestLoadError.set(true);
        this.loadingLatest.set(false);
      },
    });
  }

  private patchResource(resource: Resource) {
    this.form.patchValue({
      title: resource.title,
      description: resource.description,
      categoryId: resource.categoryId,
      price: (resource.priceMinor / 100).toFixed(2),
      available: resource.available,
      details: resource.details,
    });
    for (const tag of resource.tags) {
      this.tags.push(this.fb.control(tag, [Validators.required, Validators.maxLength(24)]));
    }
    this.form.markAsPristine();
    this.tags.markAsPristine();
  }
}

function parsePriceToMinor(value: string): number | null {
  if (!/^(0|[1-9]\d*)(\.\d{1,2})?$/.test(value)) return null;
  const [whole, fraction = ''] = value.split('.');
  const amount = Number(whole) * 100 + Number(fraction.padEnd(2, '0'));
  return Number.isSafeInteger(amount) && amount <= 100_000_000 ? amount : null;
}
