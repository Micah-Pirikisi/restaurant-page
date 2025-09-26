export default function loadMenu() {
    const content = document.querySelector('#content');
    content.innerHTML = '';

    const title = document.createElement('h1');
    title.textContent = 'Our Menu';

    const menuList = document.createElement('ul');

    const items = [
        'Handmade Pasta - $14',
        'Grilled Ribeye Steak - $22',
        'Lemon Garlic Salmon - $18',
        'Wood-fired Pizza - $13',
        'Chocolate Lava Cake - $8'
    ];

    items.forEach(item => {
        const li = document.createElement('li');
        li.textContent = item;
        menuList.appendChild(li);
    });

    content.appendChild(title);
    content.appendChild(menuList);  
}