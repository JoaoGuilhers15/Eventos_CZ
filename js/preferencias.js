// ---------- R08 - tema, sessão e cookie ----------

// Grava um cookie que expira depois de "dias" dias.
function gravarCookie(nome, valor, dias) {
    const expira = new Date(Date.now() + dias * 24 * 60 * 60 * 1000).toUTCString();
    document.cookie = `${nome}=${encodeURIComponent(valor)}; expires=${expira}; path=/`;
}

// Devolve o valor do cookie "nome", ou null se ele não existir.
function lerCookie(nome) {
    const pares = document.cookie.split("; ");
    for (const par of pares) {
        const [chave, valor] = par.split("=");
        if (chave === nome) {
            return decodeURIComponent(valor);
        }
    }
    return null;
}


function gravarTema() {
    try {
        const escuro = document.body.classList.contains("tema-escuro");
        localStorage.setItem("tema", escuro ? "escuro" : "claro");
    } catch (erro) {
        mostrarMensagem("Não foi possível salvar o tema", "erro");
    }
}

// ----- busca e filtro (sessionStorage: zera ao fechar a aba) -----

function gravarBuscaEFiltro() {
    try {
        sessionStorage.setItem("busca", campoBusca.value);
        sessionStorage.setItem("filtro", filtroBusca.value);
    } catch (erro) {
    }
}

// Aplica o que foi guardado: tema, busca e filtro.
function aplicarPreferencias() {
    try {
        const tema = localStorage.getItem("tema");
        document.body.classList.toggle("tema-escuro", tema === "escuro");

        const busca = sessionStorage.getItem("busca");
        const filtro = sessionStorage.getItem("filtro");

        if (busca) {
            campoBusca.value = busca;
        }
        if (filtro) {
            filtroBusca.value = filtro;

            if (filtroBusca.value !== filtro) {
                filtroBusca.value = "todos";
            }
            
            if (filtroBusca.value !== "todos") {
                painelFiltro.classList.remove("oculto");
                btnFiltro.setAttribute("aria-expanded", "true");
            }
        }
    } catch (erro) {
        
    }
}

// ----- ouvintes -----

botaoTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-escuro");
    gravarTema();
});

campoBusca.addEventListener("input", gravarBuscaEFiltro);
filtroBusca.addEventListener("change", gravarBuscaEFiltro);
btnLimpar.addEventListener("click", gravarBuscaEFiltro);

// ----- boas-vindas -----

function darBoasVindas() {
    const ultimaVisita = lerCookie("ultimaVisita");

    if (ultimaVisita) {
        const data = new Date(Number(ultimaVisita)).toLocaleDateString("pt-BR");
        mostrarMensagem(`Bem-vindo(a) de volta! Última visita: ${data}.`, "info");
    } else {
        mostrarMensagem("Bem-vindo(a) ao EventosCZ! Esta é a sua primeira visita.", "info");
    }

    gravarCookie("ultimaVisita", Date.now(), 30);
}
