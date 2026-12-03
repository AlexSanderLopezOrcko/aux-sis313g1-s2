const nombre = document.getElementById("nombre");
const tipo = document.getElementById("tipo");
const imagen = document.getElementById("imagen");

fetch("https://pokeapi.co/api/v2/pokemon/pikachu")
  .then(function (respuesta) {
    return respuesta.json();
  })
  .then(function (pokemon) {
    nombre.textContent = "Nombre: " + pokemon.name;
    tipo.textContent = "Tipo: " + pokemon.types.map(function (t) {
      return t.type.name;
    }).join(", ");
    imagen.src = pokemon.sprites.front_default;
    imagen.alt = pokemon.name;
  });
