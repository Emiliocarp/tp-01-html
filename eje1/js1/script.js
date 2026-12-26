// Ejercicio 1: Curriculum

// 1. Seleccionar el titulo principal y modificar su contenido
let titulo = document.querySelector("h1");

titulo.textContent = "Curriculum Vitae de Emilio Gonzalo Yapura";

// 2. Consultar el titulo del documento
console.log(document.title);

// 3. Consultar la direccion URL del documento
console.log(document.URL);

// 4. Seleccionar el nombre y agregar una clase CSS
let nombre = document.querySelector("h1");

nombre.classList.add("nombre");

// 5. Modificar los estilos del titulo principal
titulo.style.color = "blue";
titulo.style.fontSize = "30px";
titulo.style.textAlign = "center";