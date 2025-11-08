let anoidade=parseInt(prompt('Digite seu ano de nascimento!'))

let anoatual=2025;

 let idade = anoatual - anoidade;
console.log("Idade calculada:", idade);

if (idade >= 18) {  
  console.log("Deve votar, é obrigatório.");
  alert("Deve votar, é obrigatório.");

} else if (idade >= 16) {
  console.log("Pode votar, mas não é obrigatório.");
  alert("Pode votar, mas não é obrigatório.");
} else {
  console.log("Não pode votar.");  
  alert("Não pode votar.");
}