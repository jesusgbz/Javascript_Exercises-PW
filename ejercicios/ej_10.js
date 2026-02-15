/* Ejercicio 10: Número de Caracteres
   Cuenta cuántas veces aparece un caracter específico en un string.
   Parametros: string (texto), caracter (letra a buscar)
*/

function numeroDeCaracteres(string, caracter) {
    let contador = 0; // Inicializamos el contador

    // Recorremos el string letra por letra
    for (let i = 0; i < string.length; i++) {
        // Si la letra actual es igual a la que buscamos
        if (string[i] === caracter) {
            contador++; // Sumamos uno
        }
    }

    return contador;
}

console.log("--- Ejercicio 10 ---");
console.log(numeroDeCaracteres("Veni vidi vici", "i")); // 5
console.log(numeroDeCaracteres("MMMMM", "m"));      // 0 (Distingue mayúsculas)
console.log(numeroDeCaracteres("eeee", "e"));       // 4
console.log(numeroDeCaracteres("Programación Web, Practica 3, Javascript", "o")); // 4
console.log(numeroDeCaracteres("Programación Web, Practica 3, Javascript", "a")); // 5
console.log(numeroDeCaracteres("Programación Web, Practica 3, Javascript", "z")); // 0