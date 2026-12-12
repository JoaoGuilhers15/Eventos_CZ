// ---------- R03 ----------

// Mostra um texto no elemento #mensagem.
// tipo: "info", "erro" ou "sucesso" (vira a classe mensagem--erro etc.)
function mostrarMensagem(texto, tipo="info"){
    mensagem.textContent = texto;
    mensagem.classList.remove("mensagem--sucesso");
    mensagem.classList.remove("mensagem--erro");

    if (tipo === "sucesso") {
        mensagem.classList.add("mensagem--sucesso");
    } else if (tipo === "erro") {
        mensagem.classList.add("mensagem--erro");
    }
}

// Cria um botão com data-acao
function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");
<<<<<<< HEAD
=======
    botao.type = "button";
>>>>>>> 0dcd6af31681a55321f225924772a5a144517d13
    botao.classList.add("botao", classe);
    botao.dataset.acao = acao;
    botao.textContent = texto;
    return botao;
}

// Monta o card de um evento.
function criarCard(item){
    const card = document.createElement("article");
    card.className = "card";
    card.dataset.id = item.id;
    card.dataset.categoria = item.tipo;

    const titulo = document.createElement("h2");
    titulo.textContent = item.titulo;
<<<<<<< HEAD
    titulo.classList.add("card__titulo");
=======
    titulo.classList.add("titulo");
>>>>>>> 0dcd6af31681a55321f225924772a5a144517d13

    const info = document.createElement("p");
    const nomeTipo = NOMES_TIPOS[item.tipo] || item.tipo;
    info.textContent = `${item.local} | ${nomeTipo} | ${item.vagas} vagas`;

    const textoAlternar = item.inscrito ? "Desfazer" : "Inscrever-se";
    const btnAlternar = criarBotao(textoAlternar, "alternar", "btn-alternar");
    const btnRemover = criarBotao("Remover", "remover", "btn-remover");

    card.append(titulo, info, btnAlternar, btnRemover);

    card.classList.toggle("card--marcado", item.inscrito);
    return card;
}


// Desenha a lista inteira a partir de um array.
function renderizar(dados) {
    lista.replaceChildren();
    dados.forEach((item) => {
        lista.append(criarCard(item));
    });
    aplicarFiltros();
}

// ---------- R06 ----------

lista.addEventListener("click", (event) => {
    const botao = event.target.closest("button");
    if (!botao) return; // clicou fora de um botão

    const card = botao.closest(".card");
    if (!card) return;

    const id = Number(card.dataset.id);
    const acao = botao.dataset.acao;

    if (acao === "remover") {
        itens = itens.filter((item) => item.id !== id);
    } else if (acao === "alternar") {
        const alvo = itens.find((item) => item.id === id);
        if (alvo) {
        alvo.inscrito = !alvo.inscrito;
        }
    } else {
        return;
    }
    
    salvarItens(itens);
    renderizar(itens);
});