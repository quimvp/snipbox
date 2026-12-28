# Debounce de funciones

Lenguaje: JavaScript  
Etiquetas: utilidades, eventos, rendimiento  
Favorito: sí

```JavaScript
// Espera a que termine la secuencia de eventos
function debounce(fn, delay = 300) {
  let timer;

  return function (...args) {
    clearTimeout(timer);
    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}

// Ejemplo de uso
const buscar = debounce((texto) => {
  console.log("Buscando:", texto);
}, 500);

buscar("Hola mundo");
```
