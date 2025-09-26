import loadHome from './home.js';
import loadMenu from './menu.js';
import loadAbout from './about.js';

// default page 
loadHome();

// navigation 
document.getElementById('home-btn').addEventListener('click', loadHome);
document.getElementById('menu-btn').addEventListener('click', loadMenu);
document.getElementById('about-btn').addEventListener('click', loadAbout);