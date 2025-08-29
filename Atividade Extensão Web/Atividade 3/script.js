function gerarTabuada() {
    const numero = parseInt(document.getElementById("numero").value);
    const resultadoMult = document.getElementById("resultado");
    console.log(typeof numero)



    

  let conteudo = "";
for (let i = 1; i <= 10; i++) {
    conteudo += `${numero} x ${i} = ${numero * i}<br>`;
    console.log(typeof conteudo)
}
resultadoMult.innerHTML = conteudo;

}
