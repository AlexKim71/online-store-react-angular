import { describe, it, expect } from 'vitest';
import reducer, { toggleSelection } from './selectionSlice';

describe('R-T02: Redux Slice обраного', () => {
  it('додає та видаляє ID товару', () => {
    let state = reducer({ ids: [] }, toggleSelection('res-01'));
    expect(state.ids).toEqual(['res-01']);

    state = reducer(state, toggleSelection('res-02'));
    expect(state.ids).toEqual(['res-01', 'res-02']);

    state = reducer(state, toggleSelection('res-01'));
    expect(state.ids).toEqual(['res-02']);
  });
});
