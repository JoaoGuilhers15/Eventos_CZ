const { createElement } = require("react");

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

function criarBotao(texto, acao, classe) {
    const botao = document.createElement("button");
    botao.type = "button";
    card.classList.add("botao", classe);
    botao.dataset.acao = acao;
    botao.textContent = texto;
    return botao;
}

function criarCard(item){
    card.className = "card";
    card.dataset.id = item.id;
    card.dataset.categoria = item.tipo;

    const titulo = createElement("h2");
    titulo.textContent = item.titulo;

    const info = document.createElement("p");
    info.textContent = `${item.local} | ${item.tipo} | ${item.vagas} vagas`;

    const textoAlternar = item.inscrito ? "Desfazer" : "Inscrever-se";
    const btnAlternar = criarBotao(textoAlternar, "alternar", "btn-alternar");
    const btnRemover = criarBotao("Remover", "remover", "btn-remover");

    card.append(titulo, info, btnAlternar, btnRemover);

    card.classList.toggle("card--marcado", item.inscrito);
    return card;
}