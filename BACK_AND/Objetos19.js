
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});


function cadastrarConsulta(paciente, especialidade, idade, valor) {

    const consulta = {
        paciente: paciente,
        especialidade: especialidade,
        idade: idade,
        valor: valor
    };

    return consulta;
}

rl.question('Digite o nome do paciente: ', (paciente)=> {
rl.question('Digite a especialidade: ', (especialidade)=> {
rl.question('Digite a idade: ', (idade) =>{
rl.question('Digite o valor da consulta: ', (valor)=> {
        idade = Number (idade)
        valor = Number (valor)
             

    
    console.log(cadastrarConsulta(paciente, especialidade, idade, valor))

});
});
});
});
