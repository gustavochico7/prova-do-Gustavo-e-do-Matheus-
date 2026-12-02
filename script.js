let grupos = [0, 0, 0, 0,]
let sorteioAtivo = true;

document.getElementById("sortear").onclick = function() {

    if (sorteioAtivo == false) { 
        return;
    }
    let numero = Math.floor(Math.random() * 4);

    grupos[numero]++;

    for ( let contador = 0; contador < 4; contador++) {

    document.getElementById("g" + (contador + 1)).innerText =
    "Grupo " + (contador + 1) + ": " + grupos[contador];


    } if (grupos[numero] == 10) {
        sorteioAtivo = false;

        document.getElementById("resultado").innerText =
            "Grupo " + (numero + 1) + " venceu!";

        document.getElementById("sortear").disabled = true;
    }

    




};









