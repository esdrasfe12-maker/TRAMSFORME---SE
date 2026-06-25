// Importando o readline
const readline = require("readline");
// Configurando o rl
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Perguntando a idade do úsuario
rl.question("informe sua idade: ", (idade) => {idade = Number(idade); 
if(idade < 16){
    console.log ("Ainda não pode votar. ");
} else if  (idade < 18){
    console.log ("O voto é opcicional!");
} else if (idade < 70){
    console.log ('O voto é opcional!')
}
    rl.close();
});
            
            
            
// FAIXA ETÁRIA

rl.question("informe sua idade: ", (idade) => {idade = Number(idade); 
    if(idade < 12){
        console.log ("Criança");
    } else if  (idade <= 17){
        console.log ("Adolecente");
    } else if (idade < 59){
        console.log ("Adulto");
    } else if ( idade > 60){
        console.log ("Idoso")
    }
    rl.close();
});




// TEMPERATURA
rl.question("Solicite a temperatura: ", (temperatura) => {temperatura = Number(temperatura); 
    if(temperatura < 15){
        console.log ("Frio");
    } else if  (temperatura < 25){
        console.log ("agradável");
    } else {
        console.log ("Quente")
    }
    rl.close();
});





// HORÁRIO DO DIA
rl.question("Solicite uma hora: ", (hora) => {hora = Number(hora); 
    if(hora > 0 && hora < 15){
        console.log ("Bom dia!");

    } else if (hora > 12 && hora < 17){
        console.log ("Boa tarde!");

    } else if (hora > 18 && hora <23){
        console.log ("Boa noite!")
        
        }
    rl.close();
});






// SENHA DE ACESSO
rl.question("Solicite uma senha: ", (senha) => {senha = Number(senha); 
    if(senha == 1234){
        console.log ("acesso liberado");
    } else {
        console.log ("acesso negado")
    }

    rl.close();
});

        