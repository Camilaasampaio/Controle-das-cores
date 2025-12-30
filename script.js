const botao = document.getElementById("botao-alternar");
const paragrafoStatus = document.getElementById("status");
const corpo = document.body;

let isBlack = false;
function alternarCor(){
    if(isBlack == false){
        corpo.style.backgroundColor = '#333';
        corpo.style.color = '#fff';
        paragrafoStatus.textContent = 'Cor Atual:Escura/Preta';
        isBlack = true;
    }else{
        corpo.style.backgroundColor = '#fff';
        corpo.style.color = '#333'
        paragrafoStatus.textContent = 'Cor Atual:Branca/Padrão';
        isBlack = false;
    }
} 

botao.addEventListener('click', alternarCor)