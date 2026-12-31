import { show, total } from './prices.js';

const items = [
    { name: 'Notebook', price: 4.49, count: 1 },
    { name: 'Pen', price: 1.25, count: 2 },
];

const list = document.querySelector('#items');
const sum = document.querySelector('#total');
const message = document.querySelector('#message');

function draw() {
    list.replaceChildren(
        ...items.map((item) => {
            const row = document.createElement('li');
            row.textContent = `${item.count} × ${item.name}, ${show(item.price)}`;
            return row;
        })
    );
    sum.textContent = `Total: ${show(total(items))}`;
}

document.querySelector('#add').addEventListener('click', () => {
    items[1].count += 1;
    draw();
});

document.querySelector('#theme').addEventListener('click', () => {
    document.body.dataset.platform = navigator.userAgentData.platform;
    document.body.classList.toggle('dark');
    message.textContent = document.body.classList.contains('dark')
        ? 'Dark theme on'
        : 'Dark theme off';
});

document.querySelector('#order').addEventListener('click', async () => {
    const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
            'content-type': 'application/json',
            authorization: 'Bearer demo-token-that-is-not-real',
        },
        body: JSON.stringify({ items }),
    });
    const { number } = await response.json();
    message.textContent = `Order ${number} placed`;
});

draw();
