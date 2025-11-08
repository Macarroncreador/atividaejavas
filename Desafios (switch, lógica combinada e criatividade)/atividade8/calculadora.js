let n1=parseFloat(prompt('Escolha o primeiro numero'));
let n2=parseFloat(prompt('Escolha o segundo numero'));
let op=(prompt('Escolha a operação:+, -, * ou /'));

switch(op) {
  case '+':
  alert('Resultado:'+ (n1 + n2));
    break;

  case '-':
alert('Resultado:'+ (n1 - n2));   
 break;

  case '*':
alert('Resultado:'+ (n1 * n2)); 
   break;

  case '/':
alert('Resultado:'+ (n1 / n2));   
 break;

  default:
   alert('Operação inválida')
    break;
}