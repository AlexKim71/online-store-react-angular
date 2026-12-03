import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { catchError, combineLatest, map, of, startWith, Subject, switchMap, tap } from 'rxjs';
import { ApiService } from '../../core/api/api.service';
import { getApiErrorInfo, type ApiErrorInfo, type Resource } from '../../core/api/models';
import { MoneyPipe } from '../../shared/pipes/money.pipe';
import { buildIntentFingerprint, updateIntentKey } from './request-intent';

type ResourceLoadState =
  | { loading: true }
  | { loading: false; resource: Resource }
  | { loading: false; error: ApiErrorInfo };

@Component({
  standalone: true,
  imports: [ReactiveFormsModule, MoneyPipe],
  template: `
    @if (resourceState().loading) {
      <p role="status">Завантаження товару…</p>
    } @else if (resource(); as item) {
      <section class="panel">
        <h1>Оформлення заявки</h1>
        <h2>{{ item.title }}</h2>
        <p>Ціна за одиницю: {{ item.priceMinor | money }}</p>
        <p>Доступно: {{ item.available }} одиниць</p>
        @if (!item.isActive) {
          <p class="error-text" role="alert">Архівований товар не можна зарезервувати.</p>
        } @else if (step() === 'input') {
          <form [formGroup]="form" (ngSubmit)="step.set('confirm')">
            <label for="request-quantity">Кількість одиниць</label>
            <input id="request-quantity" type="number" formControlName="quantity"
              min="1" [max]="item.available" step="1"
              [attr.aria-invalid]="form.controls.quantity.invalid && form.controls.quantity.touched">
            @if (form.controls.quantity.invalid && form.controls.quantity.touched) {
              <p class="field-error" role="alert">Введіть цілу кількість від 1 до {{ item.available }}.</p>
            }
            <label for="customer-code">Вигаданий код клієнта</label>
            <input id="customer-code" formControlName="customerCode" minlength="2" maxlength="40"
              [attr.aria-invalid]="form.controls.customerCode.invalid && form.controls.customerCode.touched">
            @if (form.controls.customerCode.invalid && form.controls.customerCode.touched) {
              <p class="field-error" role="alert">Код має містити 2–40 латинських літер, цифр, дефісів або підкреслень.</p>
            }
            <p>Попередня сума: {{ totalMinor() | money }}</p>
            <button type="submit" [disabled]="form.invalid || !item.available">Перейти до підтвердження</button>
          </form>
        } @else if (step() === 'confirm') {
          <h3>Перевірте заявку</h3>
          <p>Кількість: {{ form.controls.quantity.value }} одиниць</p>
          <p>Доступно зараз: {{ item.available }}</p>
          <p>Попередня сума: {{ totalMinor() | money }}</p>
          <p>Фінальну суму та залишок підтверджує API.</p>
          @if (submitError(); as error) {
            <section class="error-panel" role="alert">
              <p>{{ error.message }}</p>
              @if (error.code === 'INSUFFICIENT_AVAILABILITY') {
                <p>Залишок змінився. Поверніться до форми та перевірте кількість.</p>
              }
            </section>
          }
          <div class="button-row">
            <button type="button" [disabled]="submitting()" (click)="step.set('input')">Назад</button>
            <button type="button" [disabled]="submitting() || !isQuantityAvailable(item)"
              (click)="submit(item)">
              {{ submitting() ? 'Надсилання…' : 'Підтвердити заявку' }}
            </button>
          </div>
        }
      </section>
    } @else if (loadError(); as error) {
      <section class="error-panel" role="alert">
        <p>{{ error.message }}</p>
        <button type="button" (click)="reloadResource()">Спробувати ще раз</button>
      </section>
    }
  `,
})
export class RequestWizardComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly api = inject(ApiService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly reloads = new Subject<void>();
  private readonly fb = inject(FormBuilder).nonNullable;
  protected readonly step = signal<'input' | 'confirm'>('input');
  protected readonly submitting = signal(false);
  protected readonly submitError = signal<ApiErrorInfo | null>(null);
  private readonly idempotencyKey = signal<string>(crypto.randomUUID());
  private intentResourceId: string | null = null;
  private activeFingerprint = buildIntentFingerprint({
    resourceId: null,
    quantity: 1,
    customerCode: 'DEMO-001',
  });
  protected readonly form = this.fb.group({
    quantity: [1, [Validators.required, Validators.min(1), Validators.max(10000), Validators.pattern(/^[1-9]\d*$/)]],
    customerCode: ['DEMO-001', [Validators.required, Validators.minLength(2), Validators.maxLength(40), Validators.pattern(/^[A-Za-z0-9_-]+$/)]],
  });
  private readonly quantity = toSignal(
    this.form.controls.quantity.valueChanges.pipe(startWith(this.form.controls.quantity.value)),
    { initialValue: this.form.controls.quantity.value },
  );
  protected readonly resourceState = toSignal<ResourceLoadState, ResourceLoadState>(
    combineLatest([
      this.route.paramMap,
      this.reloads.pipe(startWith(undefined)),
    ]).pipe(
      tap(([params]) => {
        const resourceId = params.get('id');
        if (resourceId && resourceId !== this.intentResourceId) {
          this.intentResourceId = resourceId;
          this.step.set('input');
          this.submitError.set(null);
          this.form.reset({ quantity: 1, customerCode: 'DEMO-001' }, { emitEvent: false });
          this.activeFingerprint = buildIntentFingerprint({
            resourceId,
            quantity: 1,
            customerCode: 'DEMO-001',
          });
          this.idempotencyKey.set(crypto.randomUUID());
        }
      }),
      switchMap(([params]) => {
        const id = params.get('id');
        if (!id) return of<ResourceLoadState>({ loading: false, error: { message: 'Не вказано товар.', fields: {} } });
        return this.api.getResource(id).pipe(
          map((resource): ResourceLoadState => ({ loading: false, resource })),
          catchError((error: unknown) => of<ResourceLoadState>({ loading: false, error: getApiErrorInfo(error) })),
          startWith<ResourceLoadState>({ loading: true }),
        );
      }),
    ),
    { initialValue: { loading: true } },
  );
  protected readonly resource = computed(() => {
    const state = this.resourceState();
    return 'resource' in state ? state.resource : null;
  });
  protected readonly loadError = computed(() => {
    const state = this.resourceState();
    return 'error' in state ? state.error : null;
  });
  protected readonly totalMinor = computed(() => {
    const state = this.resourceState();
    return state.loading || !('resource' in state)
      ? 0
      : this.quantity() * state.resource.priceMinor;
  });

  protected reloadResource() {
    this.reloads.next();
  }

  constructor() {
    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      const nextKey = updateIntentKey(
        this.activeFingerprint,
        this.idempotencyKey(),
        {
          resourceId: this.intentResourceId,
          quantity: value.quantity,
          customerCode: value.customerCode,
        },
      );
      if (nextKey.fingerprint !== this.activeFingerprint) {
        this.activeFingerprint = nextKey.fingerprint;
        this.idempotencyKey.set(nextKey.key);
        this.submitError.set(null);
      }
    });
  }

  protected isQuantityAvailable(resource: Resource): boolean {
    const quantity = this.form.controls.quantity.value;
    return Number.isSafeInteger(quantity) && quantity > 0 && quantity <= resource.available;
  }

  protected submit(resource: Resource) {
    this.form.markAllAsTouched();
    if (this.form.invalid || !this.isQuantityAvailable(resource) || !resource.isActive) return;
    const raw = this.form.getRawValue();
    this.activeFingerprint = buildIntentFingerprint({
      resourceId: resource.id,
      quantity: raw.quantity,
      customerCode: raw.customerCode,
    });
    this.submitting.set(true);
    this.submitError.set(null);
    this.api.createRequest(
      {
        resourceId: resource.id,
        quantity: raw.quantity,
        customerCode: raw.customerCode.trim(),
      },
      this.idempotencyKey(),
    ).pipe(
      takeUntilDestroyed(this.destroyRef),
    ).subscribe({
      next: () => {
        this.submitting.set(false);
        void this.router.navigate(['/requests']);
      },
      error: (error: unknown) => {
        this.submitting.set(false);
        this.submitError.set(getApiErrorInfo(error));
      },
    });
  }
}