
const botaoMenu = document.getElementById("botaoMenu");
const navbar = document.getElementById("navbar");

botaoMenu.addEventListener("click", () => {
    navbar.classList.toggle("aberto");
});


const linksNav = document.querySelectorAll(".link-nav");

linksNav.forEach(link => {

    link.addEventListener("click", () => {
        navbar.classList.remove("aberto");
    });

});


const secoes = document.querySelectorAll("section[id]");

window.addEventListener("scroll", () => {

    let posicaoAtual = window.scrollY + 150;

    secoes.forEach(secao => {

        const inicio = secao.offsetTop;
        const fim = inicio + secao.offsetHeight;

        if (
            posicaoAtual >= inicio &&
            posicaoAtual < fim
        ) {

            linksNav.forEach(link => {
                link.classList.remove("ativo");
            });

            const linkAtual = document.querySelector(
                `.link-nav[href="#${secao.id}"]`
            );

            if (linkAtual) {
                linkAtual.classList.add("ativo");
            }

        }

    });

});


const barraProgresso = document.getElementById("barraProgresso");

window.addEventListener("scroll", () => {

    const alturaPagina =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progresso =
        (window.scrollY / alturaPagina) * 100;

    barraProgresso.style.width = progresso + "%";

});


const voltarTopo = document.getElementById("voltarTopo");

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {
        voltarTopo.classList.add("visivel");
    } else {
        voltarTopo.classList.remove("visivel");
    }

});


voltarTopo.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


const filtros = document.querySelectorAll(".filtro");
const fotos = document.querySelectorAll(".foto-card");
const contadorFotos = document.getElementById("contadorFotos");
const nenhumaFoto = document.getElementById("nenhumaFoto");

filtros.forEach(filtro => {

    filtro.addEventListener("click", () => {

        filtros.forEach(item => {
            item.classList.remove("ativo");
        });

        filtro.classList.add("ativo");

        const categoria = filtro.dataset.filtro;

        let quantidade = 0;

        fotos.forEach(foto => {

            const pertence =
                categoria === "todos" ||
                foto.dataset.categoria === categoria;

            if (pertence) {

                foto.classList.remove("oculta");

                quantidade++;

            } else {

                foto.classList.add("oculta");

            }

        });

        contadorFotos.textContent = quantidade;

        if (quantidade === 0) {
            nenhumaFoto.style.display = "block";
        } else {
            nenhumaFoto.style.display = "none";
        }

    });

});


const buscaFotos = document.getElementById("buscaFotos");

buscaFotos.addEventListener("input", () => {

    const pesquisa =
        buscaFotos.value.toLowerCase().trim();

    let quantidade = 0;

    fotos.forEach(foto => {

        const nome =
            foto.dataset.nome.toLowerCase();

        const texto =
            foto.textContent.toLowerCase();

        if (
            nome.includes(pesquisa) ||
            texto.includes(pesquisa)
        ) {

            foto.classList.remove("oculta");

            quantidade++;

        } else {

            foto.classList.add("oculta");

        }

    });

    contadorFotos.textContent = quantidade;

    if (quantidade === 0) {
        nenhumaFoto.style.display = "block";
    } else {
        nenhumaFoto.style.display = "none";
    }

});


const modal = document.getElementById("modal");
const imagemModal = document.getElementById("imagemModal");
const categoriaModal = document.getElementById("categoriaModal");
const nomeModal = document.getElementById("nomeModal");
const arquivoModal = document.getElementById("arquivoModal");

const fecharModal = document.getElementById("fecharModal");
const modalAnterior = document.getElementById("modalAnterior");
const modalProxima = document.getElementById("modalProxima");

let indiceAtual = 0;

const fotosVisiveis = () => {

    return Array.from(fotos).filter(
        foto => !foto.classList.contains("oculta")
    );

};


function abrirModal(foto) {

    const lista = fotosVisiveis();

    indiceAtual = lista.indexOf(foto);

    atualizarModal();

    modal.classList.add("aberto");

    document.body.style.overflow = "hidden";

}


function atualizarModal() {

    const lista = fotosVisiveis();

    if (lista.length === 0) {
        return;
    }

    const foto = lista[indiceAtual];

    const imagem =
        foto.querySelector("img");

    const categoria =
        foto.querySelector(".foto-info span");

    const nome =
        foto.querySelector(".foto-info h3");

    const arquivo =
        foto.querySelector(".foto-info p");

    imagemModal.src = imagem.src;

    imagemModal.alt = imagem.alt;

    categoriaModal.textContent =
        categoria.textContent;

    nomeModal.textContent =
        nome.textContent;

    arquivoModal.textContent =
        arquivo.textContent;

}


document.querySelectorAll(".foto-botao").forEach(botao => {

    botao.addEventListener("click", () => {

        const foto =
            botao.closest(".foto-card");

        abrirModal(foto);

    });

});


function fecharJanela() {

    modal.classList.remove("aberto");

    document.body.style.overflow = "";

}


fecharModal.addEventListener(
    "click",
    fecharJanela
);


modal.addEventListener("click", evento => {

    if (evento.target === modal) {
        fecharJanela();
    }

});


modalAnterior.addEventListener("click", () => {

    const lista = fotosVisiveis();

    if (lista.length === 0) {
        return;
    }

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = lista.length - 1;
    }

    atualizarModal();

});


modalProxima.addEventListener("click", () => {

    const lista = fotosVisiveis();

    if (lista.length === 0) {
        return;
    }

    indiceAtual++;

    if (indiceAtual >= lista.length) {
        indiceAtual = 0;
    }

    atualizarModal();

});


document.addEventListener("keydown", evento => {

    if (!modal.classList.contains("aberto")) {
        return;
    }

    if (evento.key === "Escape") {
        fecharJanela();
    }

    if (evento.key === "ArrowLeft") {
        modalAnterior.click();
    }

    if (evento.key === "ArrowRight") {
        modalProxima.click();
    }

});


const elementosAnimados =
    document.querySelectorAll(
        ".evento, .card, .carro-card, .foto-card, .conquistas-grid article, .fontes-grid article"
    );


const observador =
    new IntersectionObserver(
        elementos => {

            elementos.forEach(elemento => {

                if (elemento.isIntersecting) {

                    elemento.target.style.opacity = "1";

                    elemento.target.style.transform =
                        "translateY(0)";

                    observador.unobserve(
                        elemento.target
                    );

                }

            });

        },
        {
            threshold: 0.1
        }
    );


elementosAnimados.forEach(elemento => {

    elemento.style.opacity = "0";

    elemento.style.transform =
        "translateY(30px)";

    elemento.style.transition =
        "opacity 0.6s ease, transform 0.6s ease";

    observador.observe(elemento);

});

