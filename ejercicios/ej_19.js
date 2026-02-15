/* Ejercicio 19: Encontrar el Mínimo
   Retorna el número más pequeño del arreglo.
*/

function min(numeros) {
    // Validación por si el arreglo viene vacío
    if (numeros.length === 0) return undefined; 

    // Asumimos que el primero es el más pequeño
    let minimo = numeros[0];

    // Recorremos desde el segundo
    for (let i = 1; i < numeros.length; i++) {
        // Si encontramos uno más chico...
        if (numeros[i] < minimo) {
            minimo = numeros[i]; // ...actualizamos
        }
    }

    return minimo;
}

console.log("--- Ejercicio 19 ---");
console.log(min([3, 9, 6]));            // 3
console.log(min([67, 35, 54, 26]));     // 26
console.log(min([5, 9, 2, 4, 5, 7]));   // 2
console.log(min([-8, 25, -99, 102, 1255])) // -99
