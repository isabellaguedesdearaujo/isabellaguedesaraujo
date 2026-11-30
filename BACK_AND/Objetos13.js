
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
rl.question("Digite o nome do evento: ",(n1)=>{
rl.question("Digite o local onde será realizado",(l1)=>{
rl.question("Digite a data:",(d1)=>{
rl.question("Digite a capacidade máxima de participantes: ",(p1)=>{
    p1 = Number (p1);
rl.question("Digite ser o evento será gratuito? (TRUE/FALSE): ",(g1)=>{

const evento = {
   nome: n1,
   local: l1,
   data: d1,
   capacidade: p1,
   gratuito: g1,
}

console.log(evento)

});
});
});
});
});