const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Digite o nome do equipamento: ",(e1)=>{
rl.question("Digite o número do patrimônio: ",(n1)=>{
rl.question("Digite o setor responsável: ",(s1)=>{

const equipamento = {
    nome: e1,
    patrimonio: n1,
    setor: s1,
    funcionado: true
}
console.log(equipamento);
rl.question("Digite o novo setor: ",(s2)=>{

equipamento.setor = s2
equipamento.funcionado = false

console.log(equipamento);
})
});
});
});