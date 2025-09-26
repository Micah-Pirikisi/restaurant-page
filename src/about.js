export default function loadAbout() {
    const content = document.querySelector('#content');
    content.innerHTML = '';

    const title = document.createElement('h1');
    title.textContent = 'About Us';

    const aboutText = document.createElement('p');
    aboutText.textContent = `Flavor Haven was founded in 2020 with a simple mission: to bring joy through food. Our chefs are passionate about crafting dishes that not only taste incredible but also feel like home. Whether you’re here for a quick bite or a long dinner with loved ones, we’re thrilled to serve you.`;

    content.appendChild(title);
    content.appendChild(aboutText);
}
