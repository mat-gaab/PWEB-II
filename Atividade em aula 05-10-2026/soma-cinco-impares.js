let terminou = false;

while (terminou == false) {
  let inicio = Number(prompt("Digite o valor inicial do intervalo:"));
  let fim = Number(prompt("Digite o valor final do intervalo:"));

  let contador = 0;
  let soma = 0;

  for (let i = inicio; i <= fim; i++) {
    if (i % 2 != 0 && contador < 5) {
      soma = soma + i;
      contador = contador + 1;
    }
  }

  if (contador < 5) {
    alert("O intervalo não tem pelo menos cinco números ímpares. Digite outro intervalo.");
  } else {
    console.log("A soma dos cinco primeiros números ímpares é: " + soma);
    terminou = true;
  }
}
