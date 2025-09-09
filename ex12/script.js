// ------- Efeito de digitação no título -------
const text = "Ambientes únicos para você!";
let i = 0;
const typingElement = document.getElementById("typing");

function typingEffect() {
  if (i < text.length) {
    typingElement.innerHTML += text.charAt(i);
    i++;
    setTimeout(typingEffect, 100);
  } else {
    setInterval(() => {
      typingElement.innerHTML = typingElement.innerHTML.endsWith("|") 
        ? typingElement.innerHTML.slice(0, -1) 
        : typingElement.innerHTML + "|";
    }, 500);
  }
}
typingEffect();

// ------- Botão "voltar ao topo" -------
const btnTop = document.getElementById("btnTop");
window.onscroll = function() {
  if (document.documentElement.scrollTop > 200) {
    btnTop.classList.add("show");
  } else {
    btnTop.classList.remove("show");
  }
};
btnTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ------- Botão "Solicite seu projeto" -------
const btnProjeto = document.getElementById("btnProjeto");
if (btnProjeto) {
  btnProjeto.addEventListener("click", () => {
    window.location.href = "projeto.html";
  });
}