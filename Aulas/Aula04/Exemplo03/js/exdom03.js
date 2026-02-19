// vamos pegar o elemento button com o id = alternarBotao
const elementoBotao = document.getElementById('alternarBotao');

// vamos pegar o elemento div com o id = mensagem
const elementoDiv = document.getElementById('mensagem');

// vamos adicinar o método addEventListener para escutar o evento de clique no botão

elementoBotao.addEventListener('click', function(){
    //1, vamos verificar se a div tem a classe 'oculto'
    if (elementoDiv.classList.contains('oculto')) {
        // vamos remover o estilo 
        elementoDiv.classList.remove('oculto');
    } else {
        // vamos adicionar o estilo oculto
        elementoDiv.classList.add('oculto');
    }
});
