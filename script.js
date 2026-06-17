const btnTopicos = document.getElementById("btn-topicos");
const secaoTopicos = document.getElementById("containerTopicos");

window.addEventListener("scroll", () => {
    const posicaoTopicos = secaoTopicos.getBoundingClientRect().bottom;

    // Se os tópicos saírem da tela, mostra o botão
    if (posicaoTopicos < 0) {
        btnTopicos.style.display = "block";
    } else {
        btnTopicos.style.display = "none";
    }
});

// Ao clicar, volta suavemente aos tópicos
btnTopicos.addEventListener("click", () => {
    secaoTopicos.scrollIntoView({ behavior: "smooth" });
});

