let idade=parseInt(prompt('Digite sua idade'))

if(idade <= 12){
    alert('Faixa etária; Criança')
}
else if(idade <= 17){
    alert('Faixa etária; Adolescente')
}
else if(idade <= 64){
    alert('Faixa etária; Adulto')
}
else{
    alert('Faixa etária: Idoso')
}