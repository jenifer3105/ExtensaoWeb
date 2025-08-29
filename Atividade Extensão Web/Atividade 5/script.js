document.getElementById("Calcular").addEventListener("click", function() {
    const n = Number(document.getElementById("termos").value);
    console.log(Calcular)
    console.log(typeof Calcular)

   

    let soma = 0;
    let termo = 0;
    let serieStr = "";

    for (let i = 1; i <= n; i++) {
        termo = termo * 10 + 1; 
        soma += termo;
        serieStr += termo;
        if (i < n) {
            serieStr += " + ";
        }
    }

    document.getElementById("serie").textContent = serieStr;
    document.getElementById("soma").textContent = "A soma é: " + soma;
    console.log(this.textContent )
    console.log(typeof serie)
});
