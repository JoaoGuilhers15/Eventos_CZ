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