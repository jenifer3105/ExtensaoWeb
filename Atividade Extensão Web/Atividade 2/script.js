const opcoes = ["pedra", "papel", "tesoura"];

let escolhaUsuario = prompt("Escolha: pedra, papel ou tesoura").toLowerCase();

let indiceComputador = Math.floor(Math.random() * 3);
let escolhaComputador = opcoes[indiceComputador];

console.log("Você escolheu:", escolhaUsuario);
console.log("Computador escolheu:", escolhaComputador);

if (escolhaUsuario === escolhaComputador) {
  console.log("Empate!");
} 
else if (
  (escolhaUsuario === "pedra" && escolhaComputador === "tesoura") ||
  (escolhaUsuario === "papel" && escolhaComputador === "pedra") ||
  (escolhaUsuario === "tesoura" && escolhaComputador === "papel")
) {
  console.log(" Você venceu!");

} 
else if (
  escolhaUsuario === "pedra" ||
  escolhaUsuario === "papel" ||
  escolhaUsuario === "tesoura"
) {
  console.log(" O computador venceu!");
} 

