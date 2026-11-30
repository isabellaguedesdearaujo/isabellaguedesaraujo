
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function calcularConsumo(viagem) {
    let consumo = viagem.distancia / viagem.combustivel;
    return consumo;
}

rl.question('Digite o veículo: ', (veiculo)=>{
rl.question('Digite a distância percorrida: ', (distancia)=> {
rl.question('Digite o combustível utilizado: ', (combustivel)=> {

           
    const viagem = {
        veiculo: veiculo,
        distancia: Number(distancia),
        combustivel: Number(combustivel)
        };


        console.log(viagem)
        console.log(calcularConsumo(viagem))
           

        });
    });
});
