lucide.createIcons();


const navbar = document.querySelector(".navbar")

window.addEventListener("scroll", () => {

if(window.scrollY > 20){
navbar.style.background = "white"
navbar.style.boxShadow = "0 5px 20px rgba(0,0,0,0.1)"
}

else{
navbar.style.boxShadow = "none"
}

})

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    const icon = menuToggle.querySelector('i');
    if (navMenu.classList.contains('active')) {
        icon.setAttribute('data-lucide', 'x');
    } else {
        icon.setAttribute('data-lucide', 'menu');
    }
    lucide.createIcons();
});

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});