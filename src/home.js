import bannerIMG from './bannerIMG.jpg'; 

export default function loadHome() {
    const content = document.querySelector('#content'); 
    content.innerHTML = '';

    const greeting = document.createElement('h1');
    const mission = document.createElement('p'); 
    const banner = document.createElement('img'); 

    greeting.textContent = 'Welcome to Flavour Haven!'; 
    mission.innerHTML = "At <strong>Flavor Haven</strong>, we serve up unforgettable dining experiences with bold flavors, fresh ingredients, and a cozy atmosphere that feels like home. Whether you're craving handcrafted pastas, sizzling steaks, or decadent desserts, you'll find something to love. Come hungry, leave happy!"; 
    banner.src = bannerIMG; 
    banner.alt = 'A beautiful view of our restaurant';
    banner.style.maxWidth = '100%';
    banner.style.height = 'auto';

    content.appendChild(greeting); 
    content.appendChild(banner); 
    content.appendChild(mission);
} 