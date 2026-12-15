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


const atual = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('nav a').forEach(a => {
 if(a.getAttribute('href')===atual) a.setAttribute('aria-current','page');
});
abrirSobre(true);
document.querySelector('.cta')?.addEventListener('click', e=>{
 e.preventDefault();
 const bar=document.getElementById('canais');
 bar.scrollIntoView({block:'center'});
 bar.querySelector('a').focus({preventScroll:true});
});
