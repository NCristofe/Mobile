const loadingElement = document.getElementById('loading');
const errorElement = document.getElementById('error');
const produtoElement = document.getElementById('produto');

fetch('https://fakestoreapi.com/products/1')
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro aos buscar os dados: ' + response.status);


        }
        return response.json();

    })

fetch('https://fakestoreapi.com/products/1')
    .then(response => {
        if (!response.ok) {
            throw new Error('Erro aos buscar os dados: ' + response.status);
        }
        return response.json();
    })
    .then(data => {
        loadingElement.style.display = 'none';
        loadingElement.innerHTML = '';
        
        produtoElement.innerHTML = `
            <h2>${data.title}</h2>
            <p>${data.description}</p>
            <img src='${data.image}' alt='${data.title}'>
        `;
    })
    .catch(error => {
        loadingElement.style.display = 'none';
        loadingElement.innerHTML = '';
        errorElement.textContent = error.message;
    });