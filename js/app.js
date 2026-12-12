// R05 - busca, filtro e contador
function aplicarFiltros() {
  const termoBusca = campoBusca.value.trim().toLowerCase();
  const categoriaBusca = filtroBusca.value;
<<<<<<< HEAD
  const cards = lista.querySelectorAll(".card");
  let total = 0;

  cards.forEach((card) => {
    const titulo = card.querySelector(".card__titulo").textContent.trim().toLowerCase();
=======
  const cards = listaCards.querySelectorAll(".card-evento");
  let counter = 0;
  
  cards.forEach( (card) => {
    const titulo = card.querySelector(".titulo").textContent.trim().toLowerCase();
>>>>>>> 0dcd6af31681a55321f225924772a5a144517d13
    const tituloMatch = titulo.includes(termoBusca);
    const categoriaMatch = categoriaBusca === "todos" || categoriaBusca === card.dataset.categoria;

    const mostrar = tituloMatch && categoriaMatch;
    card.classList.toggle("oculto", !mostrar);
<<<<<<< HEAD
    if (mostrar) { total++; }
  });

  if (total === 1) {
    contador.textContent = `${total} evento encontrado`;
  } else {
    contador.textContent = `${total} eventos encontrados`;
=======
    if (mostrar) { counter++; }
  });
  
  if ( contador === 1 ) {
    contador.textContent = `${counter} evento encontrado`;
  } else {
    contador.textContent = `${counter} eventos encontrados`;
>>>>>>> 0dcd6af31681a55321f225924772a5a144517d13
  }
}

campoBusca.addEventListener("input", aplicarFiltros);
filtroBusca.addEventListener("change", aplicarFiltros);

// painel de filtro: o botão do funil abre/fecha, e "Limpar filtros" zera tudo
btnFiltro.addEventListener("click", () => {
  const escondido = painelFiltro.classList.toggle("oculto");
  btnFiltro.setAttribute("aria-expanded", String(!escondido));
});

btnLimpar.addEventListener("click", () => {
  campoBusca.value = "";
  filtroBusca.value = "todos";
  aplicarFiltros();
});


// R04 - cadastro pelo formulario
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const titulo = form.querySelector(".label-titulo input").value.trim();
  const local = form.querySelector(".label-local input").value.trim();
  const tipo = form.querySelector(".label-tipo select").value;
  const vagas = Number(form.querySelector(".label-vagas input").value.trim());

  if (titulo === "") {
    mostrarMensagem("Preencha o campo do título", "erro");
    return;
  } else if (local === "") {
    mostrarMensagem("Preencha o campo do local", "erro");
    return;
  } else if (tipo === "") {
    mostrarMensagem("Escolha o tipo do evento", "erro");
    return;
  } else if (!Number.isInteger(vagas) || vagas < 1) {
    mostrarMensagem("Informe uma quantidade de vagas válida (mínimo 1)", "erro");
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
<<<<<<< HEAD
  mostrarMensagem(`Evento "${titulo}" cadastrado com sucesso!`, "sucesso");
});


// R07 - inicia o sistema
function iniciar() {
  aplicarPreferencias();
  itens = carregarItens() || ITENS_INICIAIS;
  renderizar(itens);
  darBoasVindas();
}

iniciar();
=======
  mostrarMensagem(`Evento "${titulo}" cadastrado com sucesso!`);
});



botaoTema.addEventListener("click", () => {
  body.classList.toggle("tema-escuro");
});
>>>>>>> 0dcd6af31681a55321f225924772a5a144517d13
