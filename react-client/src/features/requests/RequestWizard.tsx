import { useEffect, useReducer, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useCreateRequestMutation, useGetResourceByIdQuery } from '../../shared/api/apiSlice';
import { getApiErrorInfo } from '../../shared/api/errors';
import { FieldError } from '../../shared/ui/FieldError';
import { StatusPanel } from '../../shared/ui/StatusPanel';

type IntentPayload = {
  resourceId: string;
  quantity: number;
  customerCode: string;
};

type WizardState = {
  step: 'input' | 'confirm' | 'success';
  resourceId: string;
  quantity: number;
  customerCode: string;
  idempotencyKey: string;
  intentFingerprint: string;
};

type Action =
  | { type: 'SET_QUANTITY'; payload: number }
  | { type: 'SET_CUSTOMER_CODE'; payload: string }
  | { type: 'NEXT_STEP' }
  | { type: 'PREV_STEP' }
  | { type: 'SUBMIT_SUCCESS' }
  | { type: 'RESET'; resourceId: string };

function buildIntentFingerprint(payload: IntentPayload): string {
  return JSON.stringify({
    resourceId: payload.resourceId,
    quantity: payload.quantity,
    customerCode: payload.customerCode.trim(),
  });
}

function createInitialState(resourceId: string): WizardState {
  const quantity = 1;
  const customerCode = 'DEMO-001';
  return {
    step: 'input',
    resourceId,
    quantity,
    customerCode,
    idempotencyKey: crypto.randomUUID(),
    intentFingerprint: buildIntentFingerprint({ resourceId, quantity, customerCode }),
  };
}

function withIntentKey(
  state: WizardState,
  nextValues: { resourceId?: string; quantity?: number; customerCode?: string },
): WizardState {
  const resourceId = nextValues.resourceId ?? state.resourceId;
  const quantity = nextValues.quantity ?? state.quantity;
  const customerCode = nextValues.customerCode ?? state.customerCode;
  const nextFingerprint = buildIntentFingerprint({ resourceId, quantity, customerCode });
  const intentChanged = nextFingerprint !== state.intentFingerprint;

  return {
    ...state,
    resourceId,
    quantity,
    customerCode,
    intentFingerprint: nextFingerprint,
    idempotencyKey: intentChanged ? crypto.randomUUID() : state.idempotencyKey,
  };
}

function wizardReducer(state: WizardState, action: Action): WizardState {
  switch (action.type) {
    case 'SET_QUANTITY':
      return withIntentKey(state, { quantity: action.payload });
    case 'SET_CUSTOMER_CODE':
      return withIntentKey(state, { customerCode: action.payload });
    case 'NEXT_STEP':
      return { ...state, step: 'confirm' };
    case 'PREV_STEP':
      return { ...state, step: 'input' };
    case 'SUBMIT_SUCCESS':
      return { ...state, step: 'success' };
    case 'RESET':
      return createInitialState(action.resourceId);
  }
}

export function RequestWizard() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [state, dispatch] = useReducer(wizardReducer, id || '', createInitialState);
  const [errorFingerprint, setErrorFingerprint] = useState<string | null>(null);
  const { currentData: resource, isLoading, isError, refetch } =
    useGetResourceByIdQuery(id || '', { skip: !id });
  const [createRequest, { isLoading: isCreating, error: createError }] = useCreateRequestMutation();

  useEffect(() => {
    dispatch({ type: 'RESET', resourceId: id || '' });
    setErrorFingerprint(null);
  }, [id]);

  if (isLoading) return <StatusPanel kind="loading">Завантаження даних товару…</StatusPanel>;
  if (isError) {
    return (
      <StatusPanel kind="error" action={<button onClick={() => refetch()}>Спробувати ще раз</button>}>
        Не вдалося завантажити товар.
      </StatusPanel>
    );
  }
  if (!resource) return <StatusPanel kind="empty">Товар не знайдено.</StatusPanel>;

  const visibleCreateError =
    createError && errorFingerprint === state.intentFingerprint ? createError : undefined;
  const createErrorInfo = getApiErrorInfo(visibleCreateError);

  const isQuantityValid =
    Number.isSafeInteger(state.quantity) &&
    state.quantity > 0 &&
    state.quantity <= resource.available;
  const isCustomerCodeValid = /^[A-Za-z0-9_-]{2,40}$/.test(state.customerCode.trim());
  const canSubmit = isQuantityValid && isCustomerCodeValid && resource.isActive;
  const totalMinor = state.quantity * resource.priceMinor;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    const submittedFingerprint = state.intentFingerprint;
    setErrorFingerprint(submittedFingerprint);
    try {
      await createRequest({
        resourceId: resource.id,
        quantity: state.quantity,
        customerCode: state.customerCode.trim(),
        idempotencyKey: state.idempotencyKey,
      }).unwrap();
      dispatch({ type: 'SUBMIT_SUCCESS' });
    } catch {
      // Keep the same key and payload so a retry of an unchanged intent reuses the key.
    }
  };

  if (state.step === 'success') {
    return (
      <section>
        <h2>Заявку успішно створено</h2>
        <p>Ключ ідемпотентності: {state.idempotencyKey}</p>
        <button type="button" onClick={() => navigate('/requests')}>Перейти до заявок</button>
      </section>
    );
  }

  return (
    <section className="form-panel">
      <h2>Оформлення заявки</h2>
      <h3>{resource.title}</h3>
      <p><strong>Ціна за одиницю:</strong> {(resource.priceMinor / 100).toFixed(2)} грн</p>
      <p><strong>Доступно:</strong> {resource.available} шт.</p>
      {!resource.isActive && <StatusPanel kind="error">Архівований товар не можна зарезервувати.</StatusPanel>}

      {state.step === 'input' && (
        <form
          onSubmit={(event) => {
            event.preventDefault();
            if (canSubmit) dispatch({ type: 'NEXT_STEP' });
          }}
        >
          <div className="form-field">
            <label htmlFor="request-quantity">Кількість (одиниць)</label>
            <input
              id="request-quantity"
              type="number"
              min="1"
              max={resource.available}
              step="1"
              value={state.quantity}
              onChange={(event) => dispatch({ type: 'SET_QUANTITY', payload: Number(event.target.value) })}
              aria-invalid={!isQuantityValid}
              aria-describedby="request-quantity-error"
            />
            <FieldError
              id="request-quantity-error"
              message={!isQuantityValid ? `Введіть цілу кількість від 1 до ${resource.available}.` : undefined}
            />
          </div>
          <div className="form-field">
            <label htmlFor="customer-code">Вигаданий код клієнта</label>
            <input
              id="customer-code"
              type="text"
              value={state.customerCode}
              minLength={2}
              maxLength={40}
              onChange={(event) => dispatch({ type: 'SET_CUSTOMER_CODE', payload: event.target.value })}
              aria-invalid={!isCustomerCodeValid}
              aria-describedby="customer-code-error"
            />
            <FieldError
              id="customer-code-error"
              message={!isCustomerCodeValid ? 'Використайте 2–40 латинських літер, цифр, дефісів або підкреслень.' : undefined}
            />
          </div>
          <p>Попередня сума: {(totalMinor / 100).toFixed(2)} грн</p>
          <button type="submit" disabled={!canSubmit}>Далі: підтвердження</button>
        </form>
      )}

      {state.step === 'confirm' && (
        <div>
          <h3>Підтвердження</h3>
          <p>Товар: {resource.title}</p>
          <p>Кількість: {state.quantity} шт.</p>
          <p>Залишок зараз: {resource.available} шт.</p>
          <p>Попередня сума: {(totalMinor / 100).toFixed(2)} грн</p>
          <p>Код клієнта: {state.customerCode.trim()}</p>
          {(!isQuantityValid || !resource.isActive) && (
            <StatusPanel kind="error">
              Доступність змінилася. Поверніться до введення та перевірте кількість.
            </StatusPanel>
          )}
          {visibleCreateError && (
            <StatusPanel kind="error">
              {createErrorInfo.message}
              {createErrorInfo.fields.quantity && ` Кількість: ${createErrorInfo.fields.quantity}`}
            </StatusPanel>
          )}
          <div className="button-row">
            <button type="button" onClick={() => dispatch({ type: 'PREV_STEP' })} disabled={isCreating}>
              Назад
            </button>
            <button type="button" onClick={() => void handleSubmit()} disabled={isCreating || !canSubmit}>
              {isCreating ? 'Відправлення…' : 'Підтвердити заявку'}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}