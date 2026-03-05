function digitar(valor) {
    document.getElementById("visor").value += valor;
}

function limpar() {
    document.getElementById("visor").value = "";
}

function apagar() {
    let visor = document.getElementById("visor");
    visor.value = visor.value.slice(0, -1);
}

function calcular() {
    let visor = document.getElementById("visor");
    let historico = document.getElementById("historico");

    try {
        let resultado = eval(visor.value);
        historico.innerHTML += visor.value + " = " + resultado + "<br>";
        visor.value = resultado;
    } catch {
        visor.value = "Erro";
    }
}

function porcentagem() {
    let visor = document.getElementById("visor");
    visor.value = parseFloat(visor.value) / 100;
}

function raiz() {
    let visor = document.getElementById("visor");
    visor.value = Math.sqrt(parseFloat(visor.value));
}

function potencia() {
    let visor = document.getElementById("visor");
    visor.value = Math.pow(parseFloat(visor.value), 2);
}

function seno() {
    let visor = document.getElementById("visor");
    visor.value = Math.sin(parseFloat(visor.value));
}

function cosseno() {
    let visor = document.getElementById("visor");
    visor.value = Math.cos(parseFloat(visor.value));
}

function validar() {
    let visor = document.getElementById("visor");
    visor.value = visor.value.replace(/[^0-9+\-*/.]/g, '');
}