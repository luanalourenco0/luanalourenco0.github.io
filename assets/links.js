// Mantém os endereços antigos sem carregar o diagrama na página de projetos.
(() => {
  const legacy = new Set(["planta", "sobre", "como-trabalho", "stack-ia", "idiomas", "aprofundar", "contato", "texto"]);
  function route() {
    const key = location.hash.slice(1);
    if (legacy.has(key)) {
      location.replace("planta.html#" + key);
      return;
    }
    const target = document.getElementById(key);
    if (target?.matches(".cover-cards article")) {
      target.querySelector("details").open = true;
      target.scrollIntoView();
    }
  }
  window.addEventListener("hashchange", route);
  route();
})();
