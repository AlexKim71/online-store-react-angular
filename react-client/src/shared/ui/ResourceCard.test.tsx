import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { MemoryRouter } from 'react-router-dom';
import { ResourceCard } from './ResourceCard';
import type { Resource } from '../api/types';

describe('R-T06: Рендеринг картки товару', () => {
  it('відображає ціну у гривнях з копійками', () => {
    const mockResource: Resource = {
      id: '1',
      categoryId: 'cat-1',
      title: 'Тестовий товар',
      description: '',
      priceMinor: 12550, // 125.50 грн
      available: 5,
      isActive: true,
      version: 1,
      tags: [],
      details: { sku: 'SKU-1', brand: 'Brand' }
    };

    render(
      <MemoryRouter>
        <ResourceCard resource={mockResource} />
      </MemoryRouter>,
    );
    
    // Проверяем, что 12550 копеек отображаются как 125.50 грн
    expect(screen.getByText(/125.50/)).toBeInTheDocument();
    expect(screen.getByText(/SKU-1/)).toBeInTheDocument();
  });
});
