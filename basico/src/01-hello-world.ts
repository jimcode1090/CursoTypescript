// Definimos que 'nombre' DEBE ser un string
let nombre: string = "Mundo como estas";

function saludar(persona: string) {
  return "Hola, " + persona;
}

console.log(saludar(nombre));

// ¡Intenta añadir esta línea y mira cómo se queja VS Code!
// console.log(saludar(42)); // Error: El argumento de tipo 'number' no es asignable...