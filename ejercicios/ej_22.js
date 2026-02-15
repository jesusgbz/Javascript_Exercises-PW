/* Ejercicio 22: Posiciones de Pares
   Retorna un arreglo con los ÍNDICES de los números pares.
*/

function posiciones(arreglo) {
    let resultado = [];

    for (let i = 0; i < arreglo.length; i++) {
        let numero = arreglo[i];

        // Si es par...
        if (numero % 2 === 0) {
            // ...guardamos 'i' (la posición), no el número
            resultado.push(i);
        }
    }

    return resultado;
}

console.log("--- Ejercicio 22 ---");
console.log(posiciones([1, 2, 3, 4, 5, 6])); // [1, 3, 5] (Los índices donde están el 2, 4 y 6)
console.log(posiciones([10, 15, 20, 25]));   // [0, 2] (Los índices donde están el 10 y el 20)
console.log(posiciones([1, 3, 5]));           // [] (No hay pares, no hay índices)
console.log(posiciones([245, 9482, 65748, -74516]));   // [1, 2, 3] (Los índices donde están el 9482, el 65748 y el -74516)
console.log(posiciones([-2, -1, 0, 1, 2])); // [0, 2, 4] (Los índices donde están el -2, el 0 y el 2)
console.log(posiciones([]));                 // []