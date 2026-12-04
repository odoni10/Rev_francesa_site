const resultadoComite = document.getElementById("resultado-comite");

document.getElementById("botao-aceitar").addEventListener("click", function() {
    resultadoComite.textContent = "Errado Isso é Opinião, Não é um Fato. Um inocente seria preso.";
    resultadoComite.className= "resultado-comite errado";
});

document.getElementById("botao-recusar").addEventListener("click",
    function() {
        resultadoComite.textContent = "Certo! Sem fatos, a denúncia não vale. O Calomnie protege o cidadão";
        resultadoComite.className = "resultado-comite certo";
    });

const botoesDeAno = document.querySelectorAll(".botao-ano");
const textoDoAno = document.getElementById("texto-do-ano");

botoesDeAno.forEach(function (botao) {
    botao.addEventListener("click", function() {
            botoesDeAno.forEach(function (b) { b.classList.remove("ano-ativo"); });
            textoDoAno.textContent = botao.dataset.texto;
    });
});