// Ejercicio 3: Cine

// 1. Seleccionar todas las peliculas
let peliculas = document.querySelectorAll(".pelicula");

// 2. Mostrar la cantidad de peliculas
console.log("Cantidad de peliculas:", peliculas.length);

// 3. Recorrer las peliculas y mostrar cada una
peliculas.forEach(function(pelicula) {
    console.log(pelicula.textContent);
});

// 4. Agregar una clase CSS a todas las peliculas
peliculas.forEach(function(pelicula) {
    pelicula.classList.add("destacada");
});

// 5. Modificar una pelicula
peliculas[0].textContent = "Aventura espacial - Estreno";