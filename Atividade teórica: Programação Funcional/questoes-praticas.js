// 1. Calculadora de Impostos 
const calculaImposto = (taxa) => (valor) => valor * (1 + taxa);

const impostoICMS = calculaImposto(0.18);
const impostoIPI = calculaImposto(0.05);

console.log(`Valor com ICMS: ${impostoICMS(100)}`); // 118
console.log(`Valor com IPI: ${impostoIPI(100)}`);   // 105


// 2. Pipeline de String 
const pipe = (...fns) => (x) => fns.reduce((acc, fn) => fn(acc), x);

const toUpperCase = (str) => str.toUpperCase();
const removeSpaces = (str) => str.replace(/\s/g, '');
const addExclamation = (str) => `${str}!`;

const processaString = pipe(
    toUpperCase,
    removeSpaces,
    addExclamation
);

console.log(processaString("programacao funcional")); // "PROGRAMACAOFUNCIONAL!"


// 3. Currying e Composição
const multiplicaPor = (fator) => (numero) => numero * fator;
const somaCom = (valor) => (numero) => numero + valor;

const calcular = pipe(
    multiplicaPor(2),
    somaCom(5),
    multiplicaPor(3)
);

console.log(calcular(10)); // 75