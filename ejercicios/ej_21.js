/* Ejercicio 21: Números Pares
   Retorna un nuevo arreglo solo con los números pares.
*/

function pares(numeros) {
    let resultado = []; // Arreglo nuevo donde guardaremos los elegidos

    for (let i = 0; i < numeros.length; i++) {
        let numero = numeros[i];

        // ¿Es divisible entre 2?
        if (numero % 2 === 0) {
            resultado.push(numero);
        }
    }

    return resultado;
}

console.log("--- Ejercicio 21 ---");
console.log(pares([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
console.log(pares([10, 15, 20, 25]));   // [10, 20]
console.log(pares([1, 3, 5]));           // []
console.log(pares([2, 4, 6]));           // [2, 4, 6]
console.log(pares([-2, -1, 0, 1, 2])); // [-2, 0, 2]
console.log(pares([0]));                 // [0]
console.log(pares([]));                 // []