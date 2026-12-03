const inputNombre = document.getElementById("nombre");
const botonSaludar = document.getElementById("saludar");
const resultado = document.getElementById("resultado");

botonSaludar.addEventListener("click", function () {
  const nombre = inputNombre.value.trim();
  resultado.textContent = "hola: " + nombre;
});
