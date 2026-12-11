function salvarItens(item) {
    try{
        localStorage.setItem("texto", JSON.stringify("itens"));
    } catch (erro){
        mostrarMensagem("Erro ao salvar no local storage", "erro");
    }
}

function carregarItens(){
    try { 
        const texto = localStorage.getItem("itens");
        if(texto){
            return JSON.parse(texto)
        }
        return null;
    } catch (erro) {
    return null;
    }
}