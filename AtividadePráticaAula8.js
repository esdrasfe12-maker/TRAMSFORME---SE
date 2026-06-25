// Importando o readline
const readline = require("readline");
// Configurando o rl
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// // 1º Classificar a idade
// rl.question ('Qual sua idade: ', (idade) => {idade = Number(idade);
//     if (idade < 12 && idade > 0){
//         console.log ('Criança');

//     } else if (idade >= 12 && idade < 17){
//         console.log ('Adolecente');

//     } else if (idade >= 18 && idade <= 59){
//         console.log ('Adulto');

//     } else if (idade >= 60 && idade <= 120){
//         console.log ('Idoso');

//     } else if ( idade < -0 || idade > 120 ){
//         console.log ('idade inválida');
//     }
//     rl.close ();
// });


// // 2- Receba o valor de uma compra e informe o desconto:
// rl.question("Qual o valor da compra", (valor) => {valor = Number (valor)
 
//     if (valor >= 0 && valor <= 50){
//         console.log("Sem desconto.");
 
//     } else if (valor >= 51 && valor <= 100){
//         valorComDesconto = valor - (valor * 10 / 100);
       
//         console.log("O valor original é ", valor, "O valor com desconto é", valorComDesconto);
 
//     } else if (valor >= 101 && valor <= 200){
//         valorComDesconto = valor - (valor * 20/100);
 
//         console.log("O valor original é ", valor, "O valor com desconto ", valorComDesconto);
 
//     } else if (valor >= 200) {
//         valorComDesconto = valor - (valor * 30/100);
 
//         console.log ("O valor original é ", valor, "O valor com desconto", valorComDesconto);
//     } else {
 
//         console.log("Valor ivalido");
 
//     }
//     rl.close();


//  // 3º Receba um número do usuário e responda:
// rl.question("Qual número você escolhe: ", (faixa) => {faixa = Number (faixa)
 
//     if (faixa > 1 && faixa < 25){
//         console.log("Faixa B");
 
//     } else if (faixa >= 26 && faixa <= 50){
       
//         console.log("Faixa I");
 
//     } else if (faixa >= 51 && faixa <= 75){
   
//         console.log("Faixa N");
 
//     } else {
//         console.log("Faixa inválida");
//     }

//     rl.close();
// });
// // A avaliação foi da formar que eu, mostrei a minha condição. ele colocou sem o "&&", observou a forma diferente que fizemos.


// // 4º RECEBA UMA COR DIGITADA PELO USUÁRIO E EXIBA A INSTRUÇÃO:
// rl.question ('Cor atual do semáforo: ', (cor) => {cor = cor.toLowerCase();

//     if (cor === 'verde'){
//         console.log ('Pode seguir');

//     } else if (cor === 'amarelo'){
//         console.log ("Atenção, reduza a velocidade!");

//     } else if (cor === 'vermelho'){
//         console.log ('Pare');

//     } else {
//         console.log ('Cor inválida');
//     }
//     rl.close ();
// });



// // 5º Receba as temperaturas em grau celsios e classifique.
// rl.question("Qual a sua temperatura?" , function(temperatura){
 
//     if(temperatura >= 0 && temperatura <= 10){
//         console.log("Esta frio.");
//     }
//     else if (temperatura >= 11 && temperatura <= 20){
//         console.log("Esta ameno.");
//     }
//     else if (temperatura >= 21 && temperatura <= 30){
//         console.log("Esta quente.");
//     }
//     else if (temperatura >= 31 && temperatura <= 40){
//         console.log("Esta muito calor.");;
//     }
//     rl.close();
 
// });

// 7- Receba o peso e a altura do usuário, calcule o IMC e classifique:
rl.question("\nQual o seu peso: ", function(peso) {
    rl.question("\nQual o sua altura: ", function(altura) {
 
        peso = parseFloat(peso);
        altura = parseFloat(altura);
 
        let imc = peso / (altura * altura);
 
        if(imc > 0 && imc < 18.5){
            console.log("Baixo peso!");
 
        } else if (imc >= 18.5 && imc <= 24.9) {
            console.log("Peso adequado!");
 
        } else if (imc >= 25 && imc <= 29.9) {
            console.log("Sobrepeso.");
 
        } else if (imc >= 30 && imc <= 34.9) {
            console.log("Obesidade grau I.");
 
        } else if (imc >= 35 && imc <= 39.9) {
            console.log("Obesidade grau II.");
 
        } else if (imc > 40) {
            console.log("Obesidade grau III.");
 
        } else {
            console.log("Valores digitados inválidos.");
        };
        rl.close();
    });
});



// 7- Receba a hora atual (0 a 23) e informe o turno
// rl.question("\nInforme a hora atual: ", function(resposta) {
    
//     let hora = Number(resposta);
 
//     if(hora >= 0 && hora <= 5){
//         console.log("Madrugada!");
//     } else if(hora <= 11) {
//         console.log("Boa dia!");
//     } else if(hora <= 17) {
//         console.log("Boa tarde!");
//     } else if(hora <= 23) {
//         console.log("Boa noite!");
//     } else {
//         console.log("Hora inválida.");
//     }
//     rl.close();
// });