function calculateSubtotal(items) {
  return items.reduce((subtotal, { priceCents, quantity }) => {
    if (!Number.isInteger(priceCents) || priceCents < 0 ||
        !Number.isInteger(quantity) || quantity <= 0) {
      throw new RangeError('Price and quantity must be valid integers');
    }

    return subtotal + priceCents * quantity;
  }, 0);
}

async function checkout(items, getShippingCents) {
  const subtotalCents = calculateSubtotal(items);
  const shippingCents = await getShippingCents(subtotalCents);

  if (!Number.isInteger(shippingCents) || shippingCents < 0) {
    throw new RangeError('Shipping must be a non-negative integer');
  }

  return { subtotalCents, shippingCents, totalCents: subtotalCents + shippingCents };
}

module.exports = { calculateSubtotal, checkout };
