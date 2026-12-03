const inputNombre = document.getElementById("nombre");
const botonFiltrar = document.getElementById("filtrar");
const foto = document.getElementById("foto");
const nombrePokemon = document.getElementById("nombrePokemon");
const tipo = document.getElementById("tipo");
const altura = document.getElementById("altura");
const peso = document.getElementById("peso");

botonFiltrar.addEventListener("click", function () {
  const buscado = inputNombre.value.trim().toLowerCase();
  if (buscado === "") {
    return;
  }
  fetch("https://pokeapi.co/api/v2/pokemon/" + buscado)
    .then(function (respuesta) {
      if (!respuesta.ok) {
        throw new Error("No encontrado");
      }
      return respuesta.json();
    })
    .then(function (pokemon) {
      foto.innerHTML = "<img src='" + pokemon.sprites.front_default + "' alt='" + pokemon.name + "'>";
      nombrePokemon.textContent = pokemon.name;
      tipo.textContent = pokemon.types.map(function (t) {
        return t.type.name;
      }).join(", ");
      altura.textContent = pokemon.height;
      peso.textContent = pokemon.weight;
    })
    .catch(function () {
      foto.textContent = "Pokemon";
      nombrePokemon.textContent = "No se encontró el Pokémon";
      tipo.textContent = "";
      altura.textContent = "";
      peso.textContent = "";
    });
});
