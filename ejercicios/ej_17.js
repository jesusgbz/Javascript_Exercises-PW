/* Ejercicio 17: Capitalizar Todas las Palabras
*/

function capitalizarTodas(frase) {
    if (frase === "") return "";

    // Convertimos el string en arreglo separando por espacios
    let palabras = frase.split(" "); 
    // palabras será ["hola", "mundo"]

    let resultado = [];

    // Recorremos palabra por palabra
    for (let i = 0; i < palabras.length; i++) {
        let palabra = palabras[i];
        // Capitalizamos la palabra actual
        let palabraCapitalizada = palabra[0].toUpperCase() + palabra.slice(1);
        
        resultado.push(palabraCapitalizada);
    }

    // Unimos el arreglo de vuelta a un string con espacios
    return resultado.join(" ");
}

console.log("--- Ejercicio 17 ---");
console.log(capitalizarTodas("hola mundo"));   // "Hola Mundo"
console.log(capitalizarTodas("make it real")); // "Make It Real"
console.log(capitalizarTodas("javaScript is fun")); // "JavaScript Is Fun"
console.log(capitalizarTodas("javascript se parece más a Python que a java")) // "Javascript Se Parece Más A Python Que A Java"
console.log(capitalizarTodas("a b c d e")); // "A B C D E"
console.log(capitalizarTodas(""));             // ""