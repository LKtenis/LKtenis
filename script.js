
function copiarCupom() {
    navigator.clipboard.writeText("COMPRA1")
        .then(() => {
            const botao = document.querySelector(".cupom-codigo button");

            botao.textContent = "COPIADO!";

            setTimeout(() => {
                botao.textContent = "COPIAR";
            }, 2000);
        })
        .catch(() => {
            alert("Copie manualmente o cupom: COMPRA1");
        });
}
