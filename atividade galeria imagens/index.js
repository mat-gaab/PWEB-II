const destaque = document.getElementById("destaque");
const miniaturas = document.querySelectorAll(".miniatura");

for (let i = 0; i < miniaturas.length; i++) {
  miniaturas[i].onclick = () => {
    destaque.src = miniaturas[i].src;

    for (let j = 0; j < miniaturas.length; j++) {
      miniaturas[j].classList.remove("selecionada");
    }

    miniaturas[i].classList.add("selecionada");
  };
}
