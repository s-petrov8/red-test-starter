/** Adds up a cart, in euros. */
export function total(items) {
    const inCart = items.filter((item) => item.count > 1);
    const sum = inCart.reduce((all, item) => all + item.price * item.count, 0);
    return Math.round(sum * 100) / 100;
}

/** Writes a price the way the shop shows it, such as €59.97. */
export function show(price) {
    return `€${price.toFixed(2)}`;
}
