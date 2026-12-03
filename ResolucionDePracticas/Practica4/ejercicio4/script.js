const contenedor = document.getElementById("contenedor");

fetch("datos.json")
  .then(function (respuesta) {
    return respuesta.json();
  })
  .then(function (datos) {
    let tabla = "<table border='1'>";
    tabla += "<tr><th>País</th><th>Combustible</th><th>Precio</th></tr>";
    datos.forEach(function (fila) {
      tabla += "<tr><td>" + fila.pais + "</td><td>Gasolina</td><td>" + fila.gasolina + "</td></tr>";
      tabla += "<tr><td>" + fila.pais + "</td><td>Diesel</td><td>" + fila.diesel + "</td></tr>";
      tabla += "<tr><td>" + fila.pais + "</td><td>GNV</td><td>" + fila.gnv + "</td></tr>";
    });
    tabla += "</table>";
    contenedor.innerHTML = tabla;
  });
