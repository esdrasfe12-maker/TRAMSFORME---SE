// PRÁTICA AULA 6
// Receber um número do usuário

const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question("informe um número: ", function(numero) {

    if (numero >= 1 && numero <= 75){
        console.log("número válido");
    } else {
        console.log("inválido");
    }
    rl.close();
});
