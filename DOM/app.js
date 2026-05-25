console.log('OI GALERA BOA, TUDO BEM?');

const quadrado = document.querySelector('.container');

const botaum = document.querySelector('.botaum');

console.log(quadrado)

quadrado.textContent = 'TEXTO INSERIDO PELO JAVASCRIPT';

function mudarCor(){
    quadrado.style.backgroundColor = 'blue';
}

botaum.addEventListener('click', mudarCor);