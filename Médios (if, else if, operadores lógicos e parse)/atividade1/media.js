let nota1 =parseFloat(prompt('Escreva a primeira nota'))
let nota2 =parseFloat(prompt('Escreva a segunda nota')) 
let nota3 =parseFloat(prompt('Escreva a terceira nota'))  

let media = (nota1 + nota2 + nota3) / 3;

if (media >= 7) {
  alert('Aprovado');
} else if (media >= 5) {
  alert('Recuperação');
} else {
  alert('Reprovado');
}