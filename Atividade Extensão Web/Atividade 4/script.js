document.getElementById("desenharTriangulo").addEventListener("click", function() {
    const input = document.getElementById("linhas").value;
    const linhas = Number(input);
    console.log(typeof desenharTriangulo)



    for (let i = 1; i <= linhas; i++) {
        console.log("*".repeat(i));
        
    }
});

