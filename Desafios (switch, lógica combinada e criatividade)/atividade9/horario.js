let nome=prompt('Digite seu nome');
let hora=parseInt(prompt('Digite sua hora atual (0-23)'));

if(hora >=0 && hora<= 11){
    alert('Bom dia' + nome);
}
else if(hora<=17){
    alert("Boa tarde" + nome);
}
else{
    alert ("Boa noite" + nome);
}