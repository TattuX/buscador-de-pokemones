let lista = JSON.parse(localStorage.getItem("listaPokemon")) || [];
renderLista();

function buscarPokemon() {
    const nombre = document.getElementById("pokemonInput").value.toLowerCase().trim();
    const mensaje = document.getElementById("mensaje");
    mensaje.textContent = "";

    if (!nombre) {
        mensaje.textContent = "Escribe un nombre";
        return;
    }

    if (lista.find(p => p.name === nombre)) {
        mensaje.textContent = "Ya capturaste a ese Pokémon";
        return;
    }

    fetch(`https://pokeapi.co/api/v2/pokemon/${nombre}`)
        .then(response => {
            if (!response.ok) throw new Error("Ese Pokémon no existe");
            return response.json();
        })
        .then(data => {
            const nuevoPokemon = {
                name: data.name,
                img: data.sprites.front_default,
                capturado: false
            };

            lista.push(nuevoPokemon);
            guardarLista();
            renderLista();
        })
        .catch(error => {
            mensaje.textContent = error.message;
        });
}

function renderLista() {
    const contenedor = document.getElementById("lista");
    contenedor.innerHTML = "";

    lista.forEach(pokemon => {
        const div = document.createElement("div");
        div.className = "tarjeta";
        div.innerHTML = `
            <h3>${pokemon.name.toUpperCase()}</h3>
            <img src="${pokemon.img}" alt="${pokemon.name}">
            <label>
                <input type="checkbox" ${pokemon.capturado ? "checked" : ""} onchange="cambiarEstado('${pokemon.name}')">
                ${pokemon.capturado ? "✔ Capturado" : "✖ Pendiente"}
            </label>
        `;
        contenedor.appendChild(div);
    });
}

function cambiarEstado(nombre) {
    const poke = lista.find(p => p.name === nombre);
    poke.capturado = !poke.capturado;
    guardarLista();
    renderLista();
}

function guardarLista() {
    localStorage.setItem("listaPokemon", JSON.stringify(lista));
}
