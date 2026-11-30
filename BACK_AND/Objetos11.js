
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o modelo do veículo: ", (m1)=>{
rl.question("Digite o fabricante: ",(f1)=>{
rl.question("Digite o ano de fabricação: ", (a1)=>{
rl.question("Digite a cor: ", (c1)=>{
    a1 = Number (a1);

const veiculo = {
    modelo: m1,
    fabricante: f1,
    ano: a1,
    cor: c1,

}
console.log("Veículo cadastrado: ")
console.log(veiculo)

});
});
});
});