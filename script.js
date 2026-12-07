// Anima os elementos quando eles entram na tela.
const elementos = document.querySelectorAll(".reveal");

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visible");
      observador.unobserve(entrada.target);
    }
  });
}, {
  threshold: 0.15
});

elementos.forEach((elemento) => observador.observe(elemento));

// Abre e fecha o menu no celular.
const botaoMenu = document.querySelector("#menu-button");
const menu = document.querySelector("#nav");

botaoMenu.addEventListener("click", () => {
  const estaAberto = menu.classList.toggle("open");
  botaoMenu.setAttribute("aria-expanded", estaAberto);
  botaoMenu.textContent = estaAberto ? "✕" : "☰";
});

// Fecha o menu depois que um link é selecionado.
menu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menu.classList.remove("open");
    botaoMenu.setAttribute("aria-expanded", "false");
    botaoMenu.textContent = "☰";
  });
});

// Atualiza automaticamente o ano do rodapé.
document.querySelector("#year").textContent = new Date().getFullYear();
