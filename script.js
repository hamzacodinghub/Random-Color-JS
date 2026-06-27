let body = document.querySelector('body');
let btn = document.querySelector('#color-btn');

const colors = ['#3498db', '#e74c3c', '#2ecc71', '#f1c40f', '#9b59b6', '#34495e', '#1abc9c'];
btn.addEventListener('click', function () {

    let randomDecimal = Math.random() * colors.length;
    let randomIndex = Math.floor(randomDecimal);
    let randomColors = colors[randomIndex];
    body.style.backgroundColor = randomColors;
})