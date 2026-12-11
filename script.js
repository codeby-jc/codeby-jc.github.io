
// ==========================================
// MENU DE NAVEGAÇÃO MOBILE
// ==========================================

const navbar = document.querySelector(".navbar");
const navLinks = document.querySelector(".nav-links");

const menuButton = document.createElement("button");

menuButton.className = "menu-toggle";
menuButton.textContent = "☰";
menuButton.setAttribute("aria-label", "Abrir menu");
menuButton.setAttribute("aria-expanded", "false");

navLinks.id = "menu-navegacao";
menuButton.setAttribute("aria-controls", navLinks.id);

navbar.insertBefore(menuButton, navLinks);

function fecharMenu() {
    navLinks.classList.remove("open");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Abrir menu");
}

menuButton.addEventListener("click", () => {
    const aberto = navLinks.classList.toggle("open");

    menuButton.textContent = aberto ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", aberto);
    menuButton.setAttribute(
        "aria-label",
        aberto ? "Fechar menu" : "Abrir menu"
    );
});

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", fecharMenu);
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" &&
        navLinks.classList.contains("open")) {
        fecharMenu();
        menuButton.focus();
    }
});


// ==========================================
// PREFERÊNCIA DE ACESSIBILIDADE
// ==========================================

const reduzirMovimento = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;


// ==========================================
// EFEITO DE DIGITAÇÃO
// ==========================================

const titulo = document.querySelector(".hero h2");
const texto = titulo.textContent.trim();

if (!reduzirMovimento) {
    let posicao = 0;

    titulo.setAttribute("aria-label", texto);

    const digitacao = document.createElement("span");
    digitacao.setAttribute("aria-hidden", "true");

    titulo.textContent = "";
    titulo.appendChild(digitacao);

    function digitar() {
        if (posicao < texto.length) {
            digitacao.textContent += texto.charAt(posicao);
            posicao++;

            setTimeout(digitar, 45);
        }
    }

    digitar();
}


// ==========================================
// ANIMAÇÕES AO ROLAR A PÁGINA
// ==========================================

const elementos = document.querySelectorAll(
    ".section, .project-card, .skill, .certificate-card"
);

if (!reduzirMovimento && "IntersectionObserver" in window) {

    const observador = new IntersectionObserver(
        (entradas) => {
            entradas.forEach(entrada => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    observador.unobserve(entrada.target);
                }
            });
        },
        {
            threshold: 0.1
        }
    );

    elementos.forEach(elemento => {
        elemento.classList.add("reveal");
        observador.observe(elemento);
    });
}


// ==========================================
// BOTÃO VOLTAR AO TOPO
// ==========================================

const backToTop = document.createElement("button");

backToTop.innerHTML = "↑";
backToTop.className = "back-to-top";

backToTop.setAttribute(
    "aria-label",
    "Voltar ao topo"
);

document.body.appendChild(backToTop);

backToTop.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: reduzirMovimento ? "instant" : "smooth"
    });
});


// ==========================================
// DESTAQUE DA SEÇÃO ATIVA
// ==========================================

const sections = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll(".nav-links a");

function atualizarPagina() {

    let secaoAtual = "inicio";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 180;

        if (window.scrollY >= sectionTop) {
            secaoAtual = section.id;
        }
    });

    if (
        window.scrollY > 0 &&
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 5
    ) {
        secaoAtual = "contato";
    }

    links.forEach(link => {
        const ativo =
            link.getAttribute("href") === "#" + secaoAtual;

        link.classList.toggle("active", ativo);

        if (ativo) {
            link.setAttribute("aria-current", "location");
        } else {
            link.removeAttribute("aria-current");
        }
    });

    backToTop.classList.toggle(
        "show",
        window.scrollY > 400
    );
}

window.addEventListener("scroll", atualizarPagina, {
    passive: true
});

atualizarPagina();


// ==========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ==========================================

const footer = document.querySelector("footer p");

footer.textContent =
    `© ${new Date().getFullYear()} João Carlos Alexandre. ` +
    "Todos os direitos reservados.";


// ==========================================
// CONFIRMAÇÃO DE FUNCIONAMENTO
// ==========================================

console.log("Portfólio carregado com sucesso!");

// ==========================================
// COPIAR E-MAIL
// ==========================================

const copyEmailButton = document.getElementById("copy-email");
const copyMessage = document.getElementById("copy-message");

copyEmailButton.addEventListener("click", async () => {

    const email = "joaocarlosalexandree2@gmail.com";

    try {
        await navigator.clipboard.writeText(email);

        copyEmailButton.textContent = "Copiado!";
        copyMessage.textContent = "E-mail copiado com sucesso!";

        setTimeout(() => {
            copyEmailButton.textContent = "Copiar e-mail";
            copyMessage.textContent = "";
        }, 3000);

    } catch (erro) {
        copyMessage.textContent =
            "Selecione e copie o endereço de e-mail acima.";
    }

});
// ==========================================
// VISUALIZAR E BAIXAR CURRÍCULO
// ==========================================

const botaoCurriculo = document.getElementById("baixar-curriculo");

if (botaoCurriculo) {
    botaoCurriculo.addEventListener("click", () => {

        const download = document.createElement("a");

        download.href = botaoCurriculo.href;
        download.download = "Joao-Carlos-Curriculo.pdf";

        document.body.appendChild(download);
        download.click();
        download.remove();

    });
}