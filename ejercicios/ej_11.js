/* Ejercicio 11: Sumar Arreglo
   Suma todos los elementos numéricos de un arreglo.
*/

function sumarArreglo(arreglo) {
    let suma = 0; 

    // Recorremos cada elemento del arreglo
    for (let i = 0; i < arreglo.length; i++) {
        suma += arreglo[i]; // Agregamos el valor actual a la suma
    }

    return suma;
}

console.log("--- Ejercicio 11 ---");
console.log(sumarArreglo([5, 3, 1, 2]));               // 11
console.log(sumarArreglo([1, 2, 3, 4, 5, 6, 7, 8, 9, 10])); // 55
console.log(sumarArreglo([-1, -2, -3]));          // -6
console.log(sumarArreglo([0, 0, 0]));             // 0
console.log(sumarArreglo([100, 200, 300]));     // 600
console.log(sumarArreglo([1.5, 2.5, 3.5]));   // 7.5
console.log(sumarArreglo([-1.5, -2.5, -3.5])); // -7.5
console.log(sumarArreglo([1, -1, 2, -2, 3, -3])); // 0
console.log(sumarArreglo([10]));              // 10
console.log(sumarArreglo([1455, 6287, 5502, 87961]));                // 101105
console.log(sumarArreglo([]));                      // 0