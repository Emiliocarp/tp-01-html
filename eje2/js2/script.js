// Ejercicio 2: Receta

// 1. Seleccionar la imagen principal
let imagen = document.querySelector("#imagenPizza");

// 2. Consultar los atributos src y alt
console.log(imagen.getAttribute("src"));
console.log(imagen.getAttribute("alt"));

// 3. Modificar la imagen utilizando setAttribute()
imagen.setAttribute("src", "pizza.jpg");

// 4. Seleccionar las recomendaciones y modificar su contenido
let consejos = document.querySelector("#consejos");

consejos.innerHTML = "<h2>Recomendaciones y consejos</h2><p>Es importante utilizar ingredientes frescos y respetar los tiempos de preparación y cocción.</p>";

// 5. Seleccionar la lista de ingredientes y agregar una clase CSS
let ingredientes = document.querySelector("#ingredientes ul");

ingredientes.classList.add("ingredientes");