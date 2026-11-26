export interface ApiErrorInfo {
  code?: string;
  message: string;
  fields: Record<string, string>;
}

export function getApiErrorInfo(error: unknown): ApiErrorInfo {
  if (typeof error !== 'object' || error === null) {
    return { message: 'Не вдалося виконати запит.', fields: {} };
  }

  const data = 'data' in error ? error.data : undefined;
  if (typeof data === 'object' && data !== null && 'error' in data) {
    const payload = data.error;
    if (typeof payload === 'object' && payload !== null) {
      const message =
        'message' in payload && typeof payload.message === 'string'
          ? payload.message
          : 'Не вдалося виконати запит.';
      const code =
        'code' in payload && typeof payload.code === 'string'
          ? payload.code
          : undefined;
      const fields =
        'fields' in payload &&
        typeof payload.fields === 'object' &&
        payload.fields !== null
          ? Object.fromEntries(
              Object.entries(payload.fields).filter(
                (entry): entry is [string, string] => typeof entry[1] === 'string',
              ),
            )
          : {};
      return { code, message, fields };
    }
  }

  if ('status' in error && typeof error.status === 'number') {
    return {
      message: `Помилка сервера (${error.status}). Перевірте дані та спробуйте ще раз.`,
      fields: {},
    };
  }

  return { message: 'Не вдалося виконати запит.', fields: {} };
}
