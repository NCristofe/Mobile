//vamos trazer os dados de um servidor usando a função fetch
//fetch é uma função assíncrona que retorna uma promessa (Promise) que resolve para a resposta da requisição
fetch('https://jsonplaceholder.typicode.com/users')

//será gerado uma promisse 
// tenho os dez usuários do formato json 
.then(response => response.json()) //converte a resposta para json

//como o JSON convertido para objeto vamos definir as informações na tela 
.then(usuario => {
    const todosUsuarios = document.getElementById('listaUsuarios'); //seleciona o elemento da lista de usuários
    usuario.forEach(user => { //percorre cada usuário 
        const cadaUsuario = document.createElement('li'); //cria um elemento de lista para cada usuário
        cadaUsuario.textContent = user.name + '(' + user.email + ')'; //define o nome do usuário como conteúdo do elemento de lista
        todosUsuarios.appendChild(cadaUsuario); //adiciona o elemento de lista à lista de usuários
    });
})
.catch(error => console.error('Erro ao buscar os usuários:', error)); //trata erros caso a requisição falhe
document.getElementById('buscarUsuarios').addEventListener('click', () => {
    
})
