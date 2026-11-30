const readline = require('readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});
function calcularMedia(estudante) {
  return (estudante.nota1 + estudante.nota2) / 2;
}

rl.question("Digite o nome do estudante: ",(e1)=>{
rl.question("Digite a primeira nota: ",(n1)=>{
rl.question("Digite a segunda nota: ",(n2)=>{
    n1 = Number (n1)
    n2 = Number (n2)

    const estudante ={
        nome: e1,
        nota1: n1,
        nota2: n2,
    }
const mediaFinal = calcularMedia(estudante);

    console.log("RESULTADO");
    console.log(estudante)
    console.log(calcularMedia(estudante));

})
})
})