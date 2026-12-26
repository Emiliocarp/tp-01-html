// Ejercicio 5: Formulario

// 1. Modificar el titulo principal
let titulo = document.querySelector("h1");
titulo.textContent = "Inscripcion a cursos - EMILIO3D";

// 2. Seleccionar todos los campos del formulario
let campos = document.querySelectorAll("input, select, textarea");

// 3. Mostrar la cantidad de campos
console.log("Cantidad de campos:", campos.length);

// 4. Recorrer los campos y agregar una clase CSS
campos.forEach(function(campo) {
    campo.classList.add("campo");
});

// 5. Crear una nueva seccion de informacion
let informacion = document.createElement("section");

// 6. Agregar contenido
informacion.textContent = "Recordá completar todos los datos antes de inscribirte.";

// 7. Agregar una clase CSS
informacion.classList.add("condiciones");

// 8. Agregar la seccion a la pagina
let formulario = document.querySelector("form");
formulario.appendChild(informacion);

// 9. Modificar el texto de ayuda del nombre
let nombre = document.querySelector("#nombre");
nombre.setAttribute("placeholder", "Escribí tu nombre completo");

// 10. Agregar una clase a las condiciones
let condiciones = document.querySelector("#condiciones");
condiciones.classList.add("condiciones");