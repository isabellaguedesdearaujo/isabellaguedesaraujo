
const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

rl.question("Digite o nome do titular da conta: ",(t1)=>{
rl.question("Digite o número da conta: ",(n1)=>{
    n1 = Number (n1);
rl.question("Digite o saldo incial da conta:",(s1)=>{
    s1 = Number (s1);

const conta = {
    titular: t1,
    conta: n1,
    saldo: s1,
    Ativa: true
}
console.log("Informações incial:")
console.log(conta);

rl.question("Digite o novo saldo:", (s2)=>{
    s2 = Number (s2);

conta.saldo = s2;
conta.Ativa =  false;

console.log("Informações atualizada:")
console.log(conta)
});
});
});
});