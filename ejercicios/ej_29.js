/* Ejercicio 29: Número de Asteriscos (Arreglo)
   Cuenta la cantidad de '*' en un arreglo simple.
*/

function numAsteriscos(arreglo) {
    // Protección: si el arreglo es nulo o viene sin datos
    if (!arreglo || arreglo.length === 0) return 0;

    let contador = 0;

    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] === '*') {
            contador++;
        }
    }

    return contador;
}

console.log("--- Ejercicio 29 ---");
console.log(numAsteriscos(['', '', '', '*'])); // 1 
console.log(numAsteriscos(['*', '*', '*']));   // 3
console.log(numAsteriscos(['', '', '']));      // 0
console.log(numAsteriscos(['*', '', '*', '', '*', '*', 'a', '*'])); // 5
console.log(numAsteriscos([]));                // 0