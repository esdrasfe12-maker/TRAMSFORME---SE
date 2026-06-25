const readline = require("readline");
// PRÁTICA AULA 5
//  BLOCO 1 - variáveis e constantes
const TOTAL_numeros = 75
let numerosDisponiveis = [70];
let numerosSorteados = [5];

// BLOCO 2 - interface do terminal
const rl = readline.createInterface({
    input: Process.stdin,
    output: Process.stdout
});

// BLOCO 4 - if no sorteio (aprendemos hoje)
if (numerosDisponiveis.length === 0){
    console.log("\nTodos os números já foram sorteados!\n");
}
