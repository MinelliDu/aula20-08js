import { produtos } from "./objetos.js";
console.table(produtos);

// retornar um array apenas com os nomes dos produtos
// usaremos o Map() para fazer a busca e a geração do novo array
// ELE NÃO ALTERA O ARRAY ORIGINAL

const nomesProdutos = produtos.map(produto => produto.nome);
console.table(nomesProdutos);

const categoriaProdutos = produtos.map(produto => produto.categoria);
console.table(categoriaProdutos);

// Criando um novo array com o nome e a categoria
// Estou usando map, pois ele percorre todo o array e retorna TODOS VALORES ENCONTRADOS
// MAP SEMPRE RETORNA UM ARRAY COM O MESMO TAMANHO DO ORIGINAL

const nomeCategoria = produtos.map(({id}) => ({id}))
console.table(nomeCategoria);

// filter() = retorno de um novo array comforme a condição que foi definida. 
// ele mantem o array original intacto 
// buscar todos os produtos com categoria = Celular 


const celulares = produtos.filter(produto => produto.categoria === 'Celular')
console.table(celulares)

const   faixapreco = produtos.filter(produto => produto.preco >= 1000 && produto.preco <= 5000);
console.table(faixapreco)

const estoqueMaiorNove = produtos.filter (produto => produtos.estoque >= 9);
console.table(estoqueMaiorNove)


// find() retorna apenas o primeiro elementos que ele enconttar 
// Verificar se existe iphone no objetos 

const buscarIphone = produtos.find(produto => produto.nome.toLowerCase().includes('iphone'.toLowerCase()))
console.table(buscarIphone)

// startsWith() verifica se a sting começa com as caracteres  desejaveis
const inicioFo = produtos.filter(produto => produto.nome.toLowerCase().startsWith('fo'.toLowerCase()))
console.table(inicioFo)

// endWith() termina com os caractres desejavel 

const finalO = produtos.filter(produto => produto.nome.toLowerCase().endsWith('o'.toLowerCase()))
console.table(finalO)

// includes() buscar uma string em qualquer parte do objeto 

const buscaText = 'a';
const produtosEncontrados = produtos.filter(produto => produto.nome.toLowerCase().includes(buscaText.toLowerCase()))
console.table(produtosEncontrados)

// criando uma função -  Dessa forma conseguimos buscar qualquer produtos

function buscarProdutos (produtoBuscar){
    return produtosEncontrados.filter(produto => produto.nome.toLowerCase().includes(produtoBuscar.toLowerCase()))

}

console.table(buscarProdutos('9'));
