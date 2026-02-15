/* Ejercicio 13: Remover Ceros
   Retorna una copia del arreglo sin los números cero.
*/

function removerCeros(arreglo) {
    let resultado = []; // Arreglo limpio

    for (let i = 0; i < arreglo.length; i++) {
        // Si el número no es cero, lo guardamos
        if (arreglo[i] !== 0) {
            resultado.push(arreglo[i]);
        }
    }

    return resultado;
}

console.log("--- Ejercicio 13 ---");
console.log(removerCeros([0, 1, 0, 2, 0, 3])); // [1, 2, 3]
console.log(removerCeros([9, 3, 6, 4]));       // [9, 3, 6, 4]
console.log(removerCeros([0, 0, 0, 0]));    // []
console.log(removerCeros([0, 0, 1, 0, 0])); // [1]
console.log(removerCeros([0, 2.5, 0, 4.9, 0])); // [2.5, 4.9]
console.log(removerCeros([0, 0, 0]));          // []