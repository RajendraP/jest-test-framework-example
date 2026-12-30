const { calculateSubtotal, checkout } = require('../src/order');

describe('calculateSubtotal (TDD-style examples)', () => {
  test('returns zero for an empty order', () => {
    expect(calculateSubtotal([])).toBe(0);
  });

  test('adds item prices and quantities in cents', () => {
    const items = [
      { priceCents: 500, quantity: 2 },
      { priceCents: 250, quantity: 1 },
    ];

    expect(calculateSubtotal(items)).toBe(1250);
  });

  test.each([
    { priceCents: 1.5, quantity: 1 },
    { priceCents: -1, quantity: 1 },
    { priceCents: 100, quantity: 1.5 },
    { priceCents: 100, quantity: 0 },
  ])('rejects invalid item $priceCents / $quantity', (item) => {
    expect(() => calculateSubtotal([item])).toThrow(RangeError);
  });
});

describe('checkout (BDD-style examples)', () => {
  let getShippingCents;
  const items = [{ priceCents: 500, quantity: 2 }];

  beforeEach(() => {
    getShippingCents = jest.fn().mockResolvedValue(150);
  });

  it('adds a shipping quote to the order subtotal', async () => {
    await expect(checkout(items, getShippingCents)).resolves.toEqual({
      subtotalCents: 1000,
      shippingCents: 150,
      totalCents: 1150,
    });
    expect(getShippingCents).toHaveBeenCalledTimes(1);
    expect(getShippingCents).toHaveBeenCalledWith(1000);
  });

  it('propagates a shipping service failure', async () => {
    getShippingCents.mockRejectedValue(new Error('Shipping unavailable'));

    await expect(checkout(items, getShippingCents)).rejects.toThrow('Shipping unavailable');
  });

  it.each([-1, 1.5])('rejects an invalid shipping quote: %s', async (quote) => {
    getShippingCents.mockResolvedValue(quote);

    await expect(checkout(items, getShippingCents)).rejects.toThrow(RangeError);
  });

  it('does not request shipping for an invalid item', async () => {
    await expect(checkout([{ priceCents: -1, quantity: 1 }], getShippingCents))
      .rejects.toThrow(RangeError);
    expect(getShippingCents).not.toHaveBeenCalled();
  });
});
