import { describe, it, expect } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useDocumentTitle } from './useDocumentTitle';

describe('R-T05: Хук useDocumentTitle', () => {
  it('змінює title документу і повертає стандартний при розмонтуванні', () => {
    expect(document.title).toBe('');
    
    const { unmount } = renderHook(() => useDocumentTitle('Нова сторінка'));
    expect(document.title).toBe('Нова сторінка');

    unmount();
    expect(document.title).toBe('Онлайн магазин');
  });
});
