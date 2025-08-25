listasDeNumerosSorteados = [];
let numeroLimite = 10;
let numeroSecreto = gerarNúmeroAleatório();
let tentativas = 1;

function exibirTextoNaTela(tag, Texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = Texto;
    if ('speechSynthesis' in window) {
        let utterance = new SpeechSynthesisUtterance(Texto); // Use "Texto" em vez de "texto"
        utterance.lang = 'pt-BR';
        utterance.rate = 1.2;
        window.speechSynthesis.speak(utterance);
    } else {
        console.log("Web Speech API não suportada neste navegador.");
    }

}
function exibirMesagemInicial() {
    exibirTextoNaTela('h1','Jogo do Número Secreto');
    exibirTextoNaTela('p','Escolha o número de 1 a 10'); 
}

exibirMesagemInicial();

function verificarChute() {
    let chute = document.querySelector('input').value;
    
if(chute == numeroSecreto) {
    exibirTextoNaTela('h1', 'Acertou!');
    let palavraTentativas = tentativas > 1 ? 'tentativas' : 'tentativa';
    let mesagemTentativas = `Você descobriu o número secreto com ${tentativas} ${palavraTentativas}!`;
    exibirTextoNaTela('p', mesagemTentativas);
    document.getElementById('reiniciar').removeAttribute('disabled');
}else {
if(chute > numeroSecreto) {
    exibirTextoNaTela('p','O numero secreto é menor');
}else{
    exibirTextoNaTela('p', 'O numero secreto é maior');
}
tentativas++;
limparCampo();
}
}

function gerarNúmeroAleatório() {
let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
let quantidadeDeElementosNaLista = listasDeNumerosSorteados.length;

if (quantidadeDeElementosNaLista == numeroLimite) {
    listasDeNumerosSorteados =[];
}

if (listasDeNumerosSorteados.includes(numeroEscolhido)) {
    return gerarNúmeroAleatório();
}else {
    listasDeNumerosSorteados.push(numeroEscolhido);
    console.log(listasDeNumerosSorteados);
    return numeroEscolhido;
}
}
function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}
function reiniciarJogo() {
    numeroSecreto = gerarNúmeroAleatório();
    limparCampo();
    tentativas = 1;
    exibirMesagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled',true);
}