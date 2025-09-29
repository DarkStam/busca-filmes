import chaveApi from './chaveApi.js'; 

const campoBusca = document.querySelector("#campofilme");
const btnBusca = document.querySelector("#btnBusca");
const resultado = document.querySelector("#resultsContainer");

btnBusca.addEventListener("click", (e) => {
    e.preventDefault();
    const filme = campoBusca.value.trim();

    if (filme === "") {
        
        displayMessage("Por favor, digite o título de um filme.", "error");
        return;
    }
    
    buscadorFilmes(filme);
});

async function buscadorFilmes(filme) {
    
    displayMessage("Buscando filmes...", "loading");

    
    const url = `http://www.omdbapi.com/?s=${encodeURIComponent(filme)}&apikey=${chaveApi}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();

        
        if (data.Response === "False") {
            
            displayMessage(data.Error, "error");
        } else {
            
            exibirResultados(data.Search);
        }
    } catch (erro) {
        console.error("Erro ao buscar filmes:", erro);
        displayMessage("Ocorreu um erro na sua busca. Verifique a conexão e tente novamente.", "error");
    }
}

function exibirResultados(filmes) {
    
    resultado.innerHTML = "";

    if (!filmes) {
        displayMessage("Nenhum filme encontrado com esse termo.", "error");
        return;
    }

    
    filmes.forEach(filme => {
        const card = document.createElement('div');
        card.className = 'movie-card'; 
       
        const posterUrl = filme.Poster !== "N/A" ? filme.Poster : "https://via.placeholder.com/150x220?text=Sem+Pôster";
        
        card.innerHTML = `
            <img src="${posterUrl}" alt="Pôster do filme ${filme.Title}">
            <h3>${filme.Title}</h3>
            <p>Ano: ${filme.Year}</p>
        `;

        resultado.appendChild(card);
    });
}

function displayMessage(message, type) {
   
    resultado.innerHTML = `<p class="message ${type}">${message}</p>`;
}