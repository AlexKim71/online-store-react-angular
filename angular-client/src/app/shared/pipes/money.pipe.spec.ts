import { MoneyPipe } from './money.pipe';

describe('MoneyPipe', () => {
  it('formats zero and non-zero integer kopecks without losing cents', () => {
    const pipe = new MoneyPipe();

    expect(pipe.transform(0)).toBe('0.00 грн');
    expect(pipe.transform(12550)).toBe('125.50 грн');
  });
});
