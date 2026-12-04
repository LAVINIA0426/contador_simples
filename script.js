//criando variaveis
let soma = document.getElementById('soma');
let resposta = document.getElementById('res');
let subtrai = document.getElementById('subtrai');
let zero = document.getElementById('zero');
let contador = 0;

//criando eventos
soma.addEventListener('click', somar);
subtrai.addEventListener('click', subtrair);
zero.addEventListener('click', zerar);

//FUNÇÃO PARA SOMAR
function somar(){
    contador += 1;
    resposta.innerHTML = `${contador}`;
};

//FUNÇÃO PARA SUBTRAIR 
function subtrair(){
    contador -= 1;
    resposta.innerHTML = `${contador}`;
};

//FUNÇÃO PARA ZERAR O CONTADOR
function zerar(){
    contador = 0;
    resposta.innerHTML = `${contador}`;
};