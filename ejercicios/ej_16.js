/* Ejercicio 16: Capitalizar
   Capitaliza la primera letra de un string.
*/

function capitalizar(str) {
    // Validación: si el string está vacío, lo devolvemos igual o lo que pida el cliente/usuario.
    if (str === "") {
        return "";
    }

    // str[0] es la primera letra.
    // .slice(1) corta desde la segunda letra hasta el final.
    return str[0].toUpperCase() + str.slice(1);
}

console.log("--- Ejercicio 16 ---");
console.log(capitalizar("jesus"));      // "Jesus"
console.log(capitalizar("hola mundo")); // "Hola mundo" (Solo la primera)
console.log(capitalizar("javaScript")); // "JavaScript"
console.log(capitalizar("a"));          // "A"
console.log(capitalizar("1hola"));     // "1hola" (No cambia el número)
console.log(capitalizar("!exclamacion")); // "!exclamacion" (No cambia el símbolo)
console.log(capitalizar(""));           // ""