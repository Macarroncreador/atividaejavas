let numero=parseInt(prompt('Digite um numero'))

let numero2=parseInt(prompt('Digite outro numero'))

let operacao=(prompt('Escolha uma operação (+, -, *, /)'))

if (operacao == "+"){
    resposta = numero+ numero2;
    alert("Resultado: " + resposta)
}
else if (operacao=="-"){
    resposta = numero-numero2
    alert("Resultado:" + resposta)
}
else if (operacao=="*"){
    resposta = numero * numero2
    alert("Resultado:" + resposta)
}
else if (operacao=="/"){
    resposta = numero / numero2
    alert("Resultado:" + resposta)
}
else{
    alert("Operação nãoooooo é válidaaaaaaaaaaa nãooooooo, válidaaaaaaaaaaa nãooooooo,  nãoooooo é válidaaaaaaaaaaa nãooooooo2x, na-an-an-an-an nãoooooooo ummmmmmm ")
}