const fatogatoElement = document.getElementById("fatogato");
const buscarfatoElemnt = document.getElementById("buscarfato");

async function buscarGatos() {
    try{
        const response = await fetch("https://catfact.ninja/fact");
        const dados = await response.json();
        fatogatoElement.textContent = dados.fact;

    }catch(error){
        fatogatoElement.textContent = "Ocorreu um erro ao buscar o fato do gato.";
    }


}
buscarfatoElemnt.addEventListener("click", buscarGatos);
buscarGatos();