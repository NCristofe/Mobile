// vamos pegar o elemento h1 com id = titulo 
const texto = document.getElementById('titulo');

// vamos pegar o elemento button com  id = botao 
const elementoBotao = document.getElementById('botao');

// manipulador de eventos método add addEventListener
elementoBotao.addEventListener('click', function() {
   // vamos alterar o texto do elemento h1 para texto alterado 
   texto.textContent = 'Texto Alterado' ;
});