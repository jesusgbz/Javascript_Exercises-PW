/* Ejercicio 14: Sumar Arreglo (Rango)
   Suma los elementos de un arreglo entre dos posiciones específicas.
*/

function sumarArreglo2(arreglo, inicio, fin) {
    let suma = 0;

    // El ciclo ya no es de 0 a length, sino controlado por los parámetros
    for (let i = inicio; i <= fin; i++) {
        suma += arreglo[i];
    }

    return suma;
}

console.log("--- Ejercicio 14 ---");
console.log(sumarArreglo2([1, 2, 3], 1, 2)); // Suma posiciones 1 y 2 (2 + 3) = 5
console.log(sumarArreglo2([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], 3, 6)); // 4+5+6+7 = 22
console.log(sumarArreglo2([7, 8, 9], 0, 0)); // Suma posición 0 hasta 0 (7) = 7
console.log(sumarArreglo2([7, 8, 9], 0, 1)); // Suma posición 0 hasta 1 (7 + 8) = 15