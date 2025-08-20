let numeroSecreto;
let tentativas;

function iniciarJogo() {
    numeroSecreto = Math.floor(Math.random() * 100) + 1; // número entre 1 e 100
    tentativas = 0;

    document.getElementById("resultado").textContent = "";
    document.getElementById("palpite").value = "";
    document.getElementById("palpite").disabled = false;
    document.getElementById("botao").disabled = false;
    document.getElementById("reiniciar").style.display = "none";
}

document.getElementById("botao").addEventListener("click", function () {
    let palpite = parseInt(document.getElementById("palpite").value);
    tentativas++;

    if (isNaN(palpite) || palpite < 1 || palpite > 100) {
        document.getElementById("resultado").textContent = "Digite um número válido entre 1 e 100!";
        return;
    }

    if (palpite === numeroSecreto) {
        document.getElementById("resultado").textContent = `🎉 Parabéns! Você acertou em ${tentativas} tentativa(s).`;
        document.getElementById("palpite").disabled = true;
        document.getElementById("botao").disabled = true;
        document.getElementById("reiniciar").style.display = "inline";
    } else if (palpite < numeroSecreto) {
        document.getElementById("resultado").textContent = "🔼 O número secreto é maior!";
    } else {
        document.getElementById("resultado").textContent = "🔽O número secreto é menor!";
    }
});

document.getElementById("reiniciar").addEventListener("click", iniciarJogo);

// inicia o jogo assim que a página carregar
window.onload = iniciarJogo;

