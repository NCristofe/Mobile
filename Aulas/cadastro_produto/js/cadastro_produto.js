document.addEventListener('DOMContentLoaded', function() {
    const produtoFormElement = document.getElementById('produtoForm');
    const produtotableElement = document.getElementById('produtotable');
this.getElementsByTagName('tbody'[0]);
const produtoIdElement = document.getElementById('produtoId');
const cancelarBtnElement = document.getElementById('cancelar');

//variavel para rastrear se estamos editando ou criando um novo produto
let editing = false;


//função para obter os produtos da local storage
function getProdutos() {
    const produtos = localStorage.getItem('produtos');
    return produtos ? JSON.parse(produtos) : [];


}
function saveProdutos(produtos) {
    localStorage.setItem('produtos', JSON.stringify(produtos));
}

function excluirProduto() {

    produtotableElement.innerHTML = '';
    const produtos = getProdutos();
  
    const row = produtotableElement.insertRow();

    const nomeCell = row.insertCell(0);
    nomeCell.textContent = produto.nome;

    const precoCell = row.insertCell(1);
    precoCell.textContent = produto.preco.toFixed(2);

    const disponibilidadeCell = row.insertCell();
    disponibilidadeCell.textContent = produto.disponibilidade ? 'Disponível' : 'Indisponível';

    const actionCell = row.insertCell();

    const editarBtn = document.createElement('button');
    editarBtn.textContent = 'Editar';
    editarBtn.onclick = () =>  editarProduto(1);
    actionCell.appendChild(editarBtn);

    const excluirBtn = document.createElement('button');
    excluirBtn.textContent = 'Excluir';
    excluirBtn.onclick = () => excluirProduto(1);
    actionCell.appendChild(excluirBtn);

}

});
// função para adicionar um produto ou atualizar um produto existente
produtoFormElement.addEventListener('submit', function(event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value;
    const preco = parseFloat(document.getElementById('preco').value);
   const disponibilidade = document.getElementById('disponibilidade').value;
    const produtoId = produtoIdElement.value;

    if (nome && !isNaN(preco)) {
        const produtos = getProdutos();

        if (editing) {
           produtos[produtoId].nome = nome;
           produtos[produtoId].preco = preco;
           produtos[produtoId].disponibilidade = disponibilidade = disponibilidade;
           editing = false;

        } else {
            produto.push( {nome: nome, preco: preco, disponibilidade: disponibilidade = disponibilidade });
        



        }

        saveProdutos(produtos);
        produtoFormElement.reset;
        produto.style.display.none;
        renderProdutos();       

    }else {
            alert('Por favor, preencha o nome e o preço corretamente.');
    }

    })

        
