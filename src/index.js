import './styles.css';
import homePage from './homepage.js';
import menu from './menu.js';
import contact from './contact.js'

const content = document.getElementById('content')

homePage();
const homeBtn = document.getElementById('home');
homeBtn.addEventListener('click', () => {
    content.textContent = ''
    homePage();
})

const menuBtn = document.getElementById('menu');
menuBtn.addEventListener('click', () => {
    content.textContent = ''
    menu();
})

const contactBtn = document.getElementById('contact');
contactBtn.addEventListener('click', () => {
    content.textContent = ''
    contact();
})