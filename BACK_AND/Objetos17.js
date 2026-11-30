
const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

rl.question('Digite o dispositivo: ',(nome)=> {
rl.question('Digite o modelo: ',(modelo)=>{
rl.question('Digite o nível da bateria: ', (bateria)=> {
    bateria = Number (bateria)
const dispositivo = {
        nome: nome,
        modelo: modelo,
        bateria:bateria,
        };

function verificarBateria(dispositivo) {
    if (dispositivo.bateria <= 20) {
        return 'Bateria fraca. Carregue o dispositivo!';
            } else {
                return 'Bateria em nível adequado.';
            }

}
        console.log(dispositivo);
        console.log(verificarBateria(dispositivo))    

});
});
});
