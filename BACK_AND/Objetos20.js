
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function cadastrarLocacao(cliente, veiculo, dias, valorDiaria) {

    const locacao = {
        cliente: cliente,
        veiculo: veiculo,
        dias: dias,
        valorDiaria: valorDiaria,
        valorTotal: dias * valorDiaria
    };

    return locacao;
}


rl.question('Digite o nome do cliente: ', (cliente) => {
rl.question('Digite o veículo: ', (veiculo) => {
rl.question('Digite a quantidade de dias: ', (dias) => {
rl.question('Digite o valor da diária: ', (valorDiaria) => {

        dias = Number(dias);
        valorDiaria = Number(valorDiaria);

             

                    
    console.log(cadastrarLocacao(cliente, veiculo, dias, valorDiaria))

});
});
});
});
