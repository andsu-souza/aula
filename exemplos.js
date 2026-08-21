var nome = "Thamires";
let idade = 34;
const anoNascimento = 2001;
let sabado = true;
let domingo;
let frutas = ['maça', 'banana', 'tomate'];

console.log(nome);
console.log(typeof nome);
console.log(typeof idade);
console.log(typeof sabado);
console.log(typeof domingo);
console.log(typeof frutas);

let a = 3;

let soma = ++a;

console.log(a);
console.log(soma);

alert("Olá \n Tudo bem?");

let nome = prompt("Digite seu nome");
console.log(nome);

let idade = prompt("Digite sua idade:");

if(isNaN(idade)){
  alert("Valor inválido");
}

else {
  alert("Sua idade é: "+ idade);
}

console.log(`Sua idade é: ${idade}`);
console.log("Sua idade é: ",idade);

let i = 2;
let j = "3"

let soma = i + j;
let mult = i * j;

console.log(soma);
console.log(mult);

let i = 0;

for(i=0; i<=5; i++){
  document.write("<br>Contador:"+i+"</br>")
  console.log(i);
}

if (false){
    console.log("Verdade");
} else{
    console.log("Falso")
}

let a = 2
let b = 3

let resultado = a > b ? a : b

console.log(resultado);

if(true){
    var x = 10;
    let y = 20;
    const z = 30;
}
console.log(x);
console.log(y);
console.log(z);

const frutas = ['Tomate', 'Banana', 'Maça'];

console.log(frutas);

frutas.push('Pêra');
console.log(frutas);

frutas.pop();
console.log(frutas);

frutas.shift();
console.log(frutas);

frutas.unshift('Kiwi');
console.log(frutas);

frutas.splice(1, 2, 'Pessego');
console.log(frutas);

frutas.splice(1, 0, 'Mulango');
console.log(frutas);

const numeros = [1, 2, 3, 4];

const pares = numeros.filter(n => n % 2 == 0);
console.log(pares);

const dobro = numeros.map(n => n * 2);
console.log(dobro);

const letras = ['a', 'b', 'c'];

for(let i = 0; i < letras.length; i++){
    console.log('Indice: ', i);
    console.log(letras[i]);
}

letras.forEach(letra => {
    console.log(letra);
});

for (const letra of letras){
    console.log(letra);
}