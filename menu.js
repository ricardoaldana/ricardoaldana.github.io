const lateral = document.querySelector("aside");
const menu = document.getElementById("toggle");
const sobre = document.getElementById("more");
const sub = document.getElementById("sub");
function abrirSobre(aberto) {
  sub.hidden = !aberto;
  sobre.setAttribute("aria-expanded", String(aberto));
}
function abrirMenu(aberto) {
  lateral.classList.toggle("open", aberto);
  menu.setAttribute("aria-expanded", String(aberto));
  menu.textContent = aberto ? "Fechar ×" : "Menu ☰";
}
sobre.onclick = () => abrirSobre(sub.hidden);
menu.onclick = () => abrirMenu(!lateral.classList.contains("open"));
document.addEventListener("keydown", e => {
  if (e.key !== "Escape") return;
  if (!sub.hidden) { abrirSobre(false); sobre.focus(); }
  else if (lateral.classList.contains("open")) { abrirMenu(false); menu.focus(); }
});


document.querySelectorAll('nav a').forEach(a => {
 if(a.pathname === location.pathname || (location.pathname === '/' && a.pathname === '/index.html')) a.setAttribute('aria-current','page');
});
abrirSobre(true);

// Reutiliza os links e ícones de estrutura.html na janela de contato.
function prepararContatos() {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return;
  const grupos = [
    ['Contato', 'WhatsApp', 'E-mail'],
    ['Acadêmico', 'ORCID', 'Currículo Lattes'],
    ['Redes sociais', 'LinkedIn', 'Instagram']
  ];
  const painel = document.createElement('dialog');
  painel.id = 'painel';
  painel.setAttribute('aria-labelledby', 'ptitulo');
  painel.innerHTML = `<header>
    <h2 id="ptitulo" tabindex="-1" autofocus>Contato e perfis</h2>
    <button aria-label="Fechar" type="button">×</button>
  </header>`;
  for (const [titulo, ...canais] of grupos) {
    const linha = document.createElement('div');
    linha.className = 'linha bar';
    linha.setAttribute('role', 'group');
    linha.setAttribute('aria-label', titulo);
    const rotulo = document.createElement('strong');
    rotulo.textContent = titulo;
    linha.append(rotulo);
    for (const canal of canais) {
      const origem = document.querySelector(`aside .refs a[aria-label="${canal}"]`);
      if (!origem) return;
      const botao = origem.cloneNode(true);
      botao.append(canal === 'Currículo Lattes' ? 'Lattes' : canal);
      linha.append(botao);
    }
    painel.append(linha);
  }
  document.body.append(painel);
  painel.querySelector('button').onclick = () => painel.close();
  painel.addEventListener('keydown', e => {
    if (e.key === 'Escape') e.stopPropagation();
  });
  painel.addEventListener('click', e => {
    if (e.target !== painel) return;
    const b = painel.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right ||
        e.clientY < b.top || e.clientY > b.bottom) painel.close();
  });
  document.querySelectorAll('a[href="contato.html"], a[href="/contato.html"], a.cta[href="#canais"]').forEach(link => {
    link.setAttribute('aria-haspopup', 'dialog');
    link.setAttribute('aria-controls', painel.id);
    link.addEventListener('click', e => {
      if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      link.closest('dialog')?.close();
      painel.showModal();
    });
  });
}
prepararContatos();

// Créditos e informações editoriais
document.getElementById('ano-portal').textContent = new Date().getFullYear();
document.querySelectorAll('.assinatura [data-nota]').forEach(link => {
  const janela = document.getElementById(link.dataset.nota);
  if (!janela?.showModal) return;
  link.setAttribute('aria-haspopup', 'dialog');
  link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    if (janela.id === 'citar') {
      const titulo = document.querySelector('#page h1')?.textContent.trim() || document.title;
      const url = new URL(location.pathname, location.origin);
      const data = new Date().toLocaleDateString('pt-BR');
      document.getElementById('referencia').textContent =
        `ALDANA, Ricardo. ${titulo}. Disponível em ${url.href}. Acesso em ${data}.`;
    }
    janela.showModal();
  });
  janela.addEventListener('keydown', e => {
    if (e.key === 'Escape') e.stopPropagation();
  });
  janela.addEventListener('click', e => {
    if (e.target !== janela) return;
    const b = janela.getBoundingClientRect();
    if (e.clientX < b.left || e.clientX > b.right || e.clientY < b.top || e.clientY > b.bottom) janela.close();
  });
});
