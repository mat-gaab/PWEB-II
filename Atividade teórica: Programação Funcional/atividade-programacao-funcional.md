# Atividade: Programação Funcional em JavaScript

**Aluno:** Matheus Gabriel Rodrigues Barreto
**Disciplina:** Programação Web II

---

## Q01 - Explique o conceito de aplicação parcial de funções e qual a relação desse conceito com a técnica Currying?

**Aplicação parcial** é o processo de fixar alguns argumentos de uma função, gerando uma nova função que espera os argumentos restantes. É útil para criar funções específicas a partir de funções genéricas.

**Relação com Currying:** o Currying divide a função em uma sequência de funções de um argumento cada. Assim, ao passar apenas parte dos argumentos, já se obtém uma aplicação parcial. A diferença é que a aplicação parcial pode fixar vários argumentos de uma vez, enquanto o Currying recebe um por vez.

```javascript
const somaCurried = (a) => (b) => (c) => a + b + c;

const somaCom1 = somaCurried(1); // aplicação parcial: "a" fixado em 1
console.log(somaCom1(2)(3)); // 6
```

---

## Q02 - Qual a principal característica da técnica Currying? Como transformar uma função com múltiplos argumentos em uma versão "curried"?

A principal característica do Currying é **transformar uma função de múltiplos argumentos em uma sequência de funções, cada uma recebendo um único argumento**.

Para transformar, cada parâmetro passa a ser recebido por uma função própria, que retorna a próxima. A última faz o cálculo. Isso funciona por causa das *closures*, que mantêm os argumentos anteriores na memória.

```javascript
// Função original
const soma = (a, b, c) => a + b + c;

// Versão curried
const somaCurried = (a) => (b) => (c) => a + b + c;

console.log(soma(1, 2, 3));        // 6
console.log(somaCurried(1)(2)(3)); // 6
```

---

## Q03 - O que é composição de funções e como podemos usar o Currying para compor funções?

**Composição de funções** é combinar funções de modo que a saída de uma se torne a entrada da próxima, como na matemática: `h(x) = f(g(x))`.

Como a composição encadeia funções que recebem **um único argumento**, o Currying ajuda: ao aplicar parcialmente uma função curried, sobra uma função de um argumento, pronta para ser composta.

```javascript
const somar = (a) => (b) => a + b;
const multiplicar = (a) => (b) => a * b;

const somar1 = somar(1);
const dobrar = multiplicar(2);

console.log(dobrar(somar1(5))); // 12
```

---

## Q04 - O que são os padrões Compose e Pipe? Como implementá-los em JavaScript? Qual a finalidade do reduce()/reduceRight()?

São funções utilitárias que fazem a composição de várias funções. A diferença está na ordem de execução:

- **Compose:** executa da **direita para a esquerda** (como na matemática).
- **Pipe:** executa da **esquerda para a direita** (leitura mais natural).

```javascript
const compose = (...fns) => (x) => fns.reduceRight((acc, fn) => fn(acc), x);
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

const somar1 = (x) => x + 1;
const multiplicarPor2 = (x) => x * 2;

const calcularCompose = compose(multiplicarPor2, somar1);
const calcularPipe = pipe(somar1, multiplicarPor2);

console.log(calcularCompose(5)); // 12
console.log(calcularPipe(5));    // 12
```

**Finalidade do `reduce()` / `reduceRight()`:** percorrer o array de funções, aplicando cada uma ao resultado da anterior. O acumulador (`acc`) começa com o valor inicial `x` e guarda o resultado de cada etapa até chegar ao valor final.

- `reduce()` percorre da esquerda para a direita, por isso é usado no `pipe`.
- `reduceRight()` percorre da direita para a esquerda, por isso é usado no `compose`.
