function ejercicio4() {
  let numero = parseInt(prompt("Ejercicio 4: ingrese un número"));
  for (let i = 1; i <= numero; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
      console.log("FizzBuzz");
    } else if (i % 3 === 0) {
      console.log("Fizz");
    } else if (i % 5 === 0) {
      console.log("Buzz");
    } else {
      console.log(i);
    }
  }
}

function ejercicio5() {
  let numero = parseInt(prompt("Ejercicio 5: ingrese un número"));
  let cantidad = 0;
  for (let i = 1; i <= numero; i++) {
    if (i % 2 === 0) {
      console.log(i);
      cantidad++;
    }
  }
  console.log("Cantidad de números pares: " + cantidad);
}

function esPrimo(numero) {
  if (numero < 2) {
    return false;
  }
  for (let i = 2; i * i <= numero; i++) {
    if (numero % i === 0) {
      return false;
    }
  }
  return true;
}

function ejercicio6() {
  let numero = parseInt(prompt("Ejercicio 6: ingrese un número"));
  if (esPrimo(numero)) {
    console.log(numero + " es un número primo");
  } else {
    console.log(numero + " no es un número primo");
  }
}

function ejercicio7() {
  let inicio = parseInt(prompt("Ejercicio 7: ingrese el primer número"));
  let fin = parseInt(prompt("Ejercicio 7: ingrese el segundo número"));
  if (inicio > fin) {
    let auxiliar = inicio;
    inicio = fin;
    fin = auxiliar;
  }
  for (let i = inicio; i <= fin; i++) {
    console.log(i);
  }
}

function contarVocales(texto) {
  let vocales = "aeiouáéíóúü";
  let total = 0;
  for (let i = 0; i < texto.length; i++) {
    if (vocales.includes(texto[i].toLowerCase())) {
      total++;
    }
  }
  return total;
}

function ejercicio8() {
  let texto = prompt("Ejercicio 8: ingrese un texto");
  console.log("Cantidad de vocales: " + contarVocales(texto));
}

function encontrarMayor(arreglo) {
  let mayor = arreglo[0];
  for (let i = 1; i < arreglo.length; i++) {
    if (arreglo[i] > mayor) {
      mayor = arreglo[i];
    }
  }
  return mayor;
}

function ejercicio9() {
  let numeros = [12, 45, 7, 89, 23, 56, 3];
  console.log("Arreglo: " + numeros);
  console.log("Número mayor: " + encontrarMayor(numeros));
}

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b === 0) {
    return "No se puede dividir entre cero";
  }
  return a / b;
}

function ejercicio10() {
  let a = parseFloat(prompt("Ejercicio 10: ingrese el primer número"));
  let b = parseFloat(prompt("Ejercicio 10: ingrese el segundo número"));
  let operacion = prompt("Ingrese la operación (sumar, restar, multiplicar, dividir)").toLowerCase();
  let resultado;
  if (operacion === "sumar") {
    resultado = sumar(a, b);
  } else if (operacion === "restar") {
    resultado = restar(a, b);
  } else if (operacion === "multiplicar") {
    resultado = multiplicar(a, b);
  } else if (operacion === "dividir") {
    resultado = dividir(a, b);
  } else {
    resultado = "Operación no válida";
  }
  console.log("Resultado: " + resultado);
}

ejercicio4();
ejercicio5();
ejercicio6();
ejercicio7();
ejercicio8();
ejercicio9();
ejercicio10();
