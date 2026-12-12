function salvarItens(itens) {
    try {
        localStorage.setItem("itens", JSON.stringify(itens));
    } catch (erro) {
        mostrarMensagem("Erro ao salvar no local storage", "erro");
    }
}

function carregarItens() {
    try {
        const texto = localStorage.getItem("itens");
        if (texto) {
            const dados = JSON.parse(texto);
            
            if (Array.isArray(dados)) {
                return dados;
            }
        }
        return null;
    } catch (erro) {
        return null;
    }
}
