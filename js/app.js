// R05 - busca, filtro e contador
function aplicarFiltros() {
  const termoBusca = campoBusca.querySelector("input").value.trim().toLowerCase();
  // const categoriaBusca = filtroBusca.value;  // !!! DESCOMENTAR QUANDO ADICIONAR FILTROBUSCA !!!
  const cards = listaCards.querySelectorAll(".card-evento");
  let contador = 0;
  
  cards.forEach( (card) => {
    const titulo = card.querySelector(".titulo").textContent.trim().toLowerCase();
    const tituloMatch = titulo.includes(termoBusca);
    // const categoriaMatch = categoriaBusca === "todos" || categoriaBusca === card.dataset.tipo;  // !!! DESCOMENTAR QUANDO ADICIONAR FILTROBUSCA !!!
    
    // const mostrar = tituloMatch && categoriaMatch;  // !!! DESCOMENTAR QUANDO ADICIONAR FILTROBUSCA !!!
    const mostrar = tituloMatch;  // !!! TEMPORARIO, REMOVER QUANDO ADICIONAR FILTROBUSCA !!!
    card.classList.toggle("oculto", !mostrar);
    if (mostrar) { contador++; }
  });
  
  if ( termoBusca === "" ) {
    contador.querySelector("span").textContent = `Eventos disponíveis: ${contador}`;
  } else {
    contador.querySelector("span").textContent = `Eventos encontrados: ${contador}`;
  }
  
}

campoBusca.addEventListener("input", aplicarFiltros);
// filtroArea.addEventListener("change", aplicarFiltros);  // !!! DESCOMENTAR QUANDO ADICIONAR FILTROBUSCA !!!



// R04 - cadastro pelo formulario
form.addEventListener("submit", (event) => {
  event.preventDefault();
  
  const titulo = form.querySelector(".label-titulo").querySelector("input").value.trim();
  const local = form.querySelector(".label-local").querySelector("input").value.trim();
  const tipo = form.querySelector(".label-tipo").querySelector("select").value;
  const vagas = Number(form.querySelector(".label-vagas").querySelector("input").value.trim());
  
  if ( titulo === "" ) {
    mostrarMensagem("Preencha o campo do título", "erro");
    return;
  } else if ( local === "" ) {
    mostrarMensagem("Preencha o campo do local", "erro");
    return;
  }
  
  // criacao do objeto do evento e atualizacao da lista de eventos
  const evento = {
    id: Date.now(),
    titulo: titulo,
    local: local,
    tipo: tipo,
    vagas: vagas,
    inscrito: false
  };
  
  itens.push(evento);
  salvarItens(itens);
  renderizar(itens);
  
  form.reset();
  mostrarMensagem(`Evento "${titulo}" cadastrado com sucesso!`);
});

function iniciar() {
  aplicarPreferencias();
  itens = carregarItens() || ITENS_INICIAIS;
  renderizar(itens);
  darBoasVindas();
}
iniciar();