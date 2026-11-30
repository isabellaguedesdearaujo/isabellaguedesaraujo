
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o nome do cliente: ', (nome)=> {  
rl.question('Digite a quantidade de diárias: ',(diarias) =>{
rl.question('Digite o valor da diária: ', (valorDiaria) =>{
    diarias = Number (diarias);
    valorDiaria = Number (valorDiaria);

const reserva = {
    cliente: nome,
    diarias: diarias,
    valorDiaria: valorDiaria,
     };

 function calcularHospedagem(reserva) {
 let total = reserva.diarias * reserva.valorDiaria;
    return total; 
}

    console.log(" RESERVA ");
    console.log(reserva)
    console.log(calcularHospedagem(reserva))


});
});
});
