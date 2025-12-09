let body = document.querySelector("body");
let button = document.getElementById("myButton");

button.addEventListener("click", function(){
    body.classList.toggle("dark");
    if (button.innerText === "Темная тема") {
    button.innerText = "Светлая тема";
  } else {
    button.innerText = "Темная тема";
  }});

const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

menuToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
});
