const form = document.querySelector("#form-cadastro");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  
  const titulo = form.querySelector("#titulo-evento").value.trim();
  const local = form.querySelector("#local-evento").value.trim();
  const tipo = form.querySelector("#tipo-evento").value;
  const vagas = Number(form.querySelector("#vagas-evento").value.trim());
  
  if ( titulo === "" ) {
    mostrarMensagem("Preencha o campo do título", "erro");
    return;
  } else if ( local === "" ) {
    mostrarMensagem("Preencha o campo do local", "erro");
    return;
  }
  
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