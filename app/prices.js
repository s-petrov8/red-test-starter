/** Adds up a cart, in euros. */
export function total(items) {
    const sum = items.reduce((all, item) => all + Math.round(item.price * 10) / 10 * item.count, 0);
    return Math.round(sum * 100) / 100;
}

/** Writes a price the way the shop shows it, such as €59.97. */
export function show(price) {
    return `€${price.toFixed(2)}`;
}
