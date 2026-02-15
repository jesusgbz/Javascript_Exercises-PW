/* Ejercicio 23: Duplicar
   Retorna un nuevo arreglo con cada número multiplicado por 2.
*/

function duplicar(arreglo) {
    let resultado = [];

    for (let i = 0; i < arreglo.length; i++) {
        // Tomamos el valor, lo operamos y lo guardamos
        resultado.push(arreglo[i] * 2);
    }

    return resultado;
}

console.log("--- Ejercicio 23 ---");
console.log(duplicar([1, 2, 3])); // [2, 4, 6]
console.log(duplicar([0, -1, -2])); // [0, -2, -4]
console.log(duplicar([5])); // [10]
console.log(duplicar([10, 20, 30])); // [20, 40, 60]
console.log(duplicar([-5, 0, 5])); // [-10, 0, 10]
console.log(duplicar([1145, 25541, -69874]));   // [2290, 51082, -139748]
console.log(duplicar([]));        // []