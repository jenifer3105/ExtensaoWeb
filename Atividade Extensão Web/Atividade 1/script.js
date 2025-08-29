const numeroMisterioso = Math.floor(Math.random()* 20) + 1
console.log(numeroMisterioso)

function ConferirPalpite() {
  const Palpite = Number(document.getElementById("Palpite").value);
  const mensagem = document.getElementById("mensagem");
  console.log(ConferirPalpite)

if (isNaN(Palpite) || Palpite < 1 || Palpite > 20) {
  mensagem.textContent = "Digite um número válido!";
  
}

  if (Palpite === numeroMisterioso) {
    mensagem.textContent = "Parabéns! Você adivinhou o número!";
  } else if (Palpite > numeroMisterioso) {
    mensagem.textContent = "O número misterioso é menor!";
  } else {
    mensagem.textContent = "O número misterioso é maior!";
  }
}