let valor = parseInt(prompt("Digite um valor em reais:"));

let notas = [100, 50, 20, 10, 5, 2, 1];
let resultado = "";

let restante = valor;

for (let nota of notas) {
    let qtd = Math.floor(restante / nota);
    restante = restante % nota;
    resultado += `Notas de ${nota}: ${qtd}<br>`;
}

document.getElementById("resultado").innerHTML = resultado;
