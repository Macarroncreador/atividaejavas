let opcao = parseInt(prompt("Escolha uma opção para uma resolução matemática: Somar, par, média e Sair"));

 let n1 = parseInt(prompt('Digite um numero'));

let n2 = parseInt(prompt('Digite outro numero'));

switch (opcao) {
    case 'somar':
        alert('Você escolheu somar');

    alert('Resultado da soma: ' + (n1+n2));    
        break;

    case 'par':
        alert('Você escolheu verificar se é par ou ímpar');

    let num = parseInt(prompt('Digite um numero: '));
    if (num % 2=== 0){
        alert('O seu numero é par');    
    } 
    else {
        alert('O seu numero é impar!');
    }
        break; 
    
    case 'media':
        alert('Você escolheu calcular média');

    let nu1 = parseInt(prompt('Digite a primeira nota '));

    let nu2 = parseInt(prompt('Digite a segunda'));

    let nu3 = parseInt(prompt('Digite a terceira'));

    
    alert('Resultado da media: ' + (nu1+nu2+nu3)/3);   

        break;  
        
    case 'sair':
        alert('Saindo....Bye...byeee');
        break;    
}
