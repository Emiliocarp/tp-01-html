// Ejercicio 4: EMILIO3D

// 1. Seleccionar el contenedor principal del producto
let producto = document.querySelector("#producto");

// 2. Crear un nuevo elemento
let nuevoProducto = document.createElement("p");

// 3. Agregar contenido al nuevo elemento
nuevoProducto.textContent = "También realizamos figuras y adornos personalizados en 3D.";

// 4. Agregar una clase CSS
nuevoProducto.classList.add("producto-nuevo");

// 5. Agregar el nuevo elemento a la página
producto.appendChild(nuevoProducto);

// 6. Eliminar el precio del producto
let precio = producto.querySelector("strong");
precio.remove();