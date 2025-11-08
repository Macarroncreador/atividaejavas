let fruta = prompt('Escolha uma fruta Magica(você nao sabe qual magia tem!) ✨ dentre nossas opções:Banana,Maçã,Morango,Laranja,Uva,Manga e Abacaxi');

switch(fruta) {

    case "Banana": alert(" A Banana ta R$ 5,00 o kg")

    break;

    case 'Maçã': alert('Maçã tá R$1000')

    break;

    case 'Laranja': alert('Laranja tá R$400')

    break;

    case 'Morango': alert('tá R$66 a caixa')

    break;

    case 'Uva' : alert('tá R$90 apenas uma uva')

    break;

    case 'Manga': alert('tá R$120 o kg')

    break;

    case 'Abacaxi': alert('tá R$26 unidade')

    default:
        alert('Nao temos essa fruta, entre em contato com Mago Lira para encomentar!🧙')
    break;    
}