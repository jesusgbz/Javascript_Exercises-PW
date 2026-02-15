/* Ejercicio 12: Multiplicar Arreglo
   Multiplica todos los elementos numéricos de un arreglo.
*/

function multiplicarArreglo(arreglo) {
    let total = 1; // Empezamos en 1, no en 0

    for (let i = 0; i < arreglo.length; i++) {
        total *= arreglo[i]; 
    }
    
    // Si el arreglo viene vacío, devolvemos 1 (neutro) o lo que pida el cliente/usuario.
    // El ejercicio pide que si es [], retorne 1 según el ejemplo.
    return total;
}

console.log("--- Ejercicio 12 ---");
console.log(multiplicarArreglo([4, 1, 2, 3])); // 24
console.log(multiplicarArreglo([1, 2, 3, 4, 5, 6, 7, 8])); // 40320
console.log(multiplicarArreglo([-1, -2, -3])); // -6
console.log(multiplicarArreglo([0, 1, 2])); // 0
console.log(multiplicarArreglo([1.5, 2, 3])); // 9
console.log(multiplicarArreglo([-1.5, 2, 3])); // -9
console.log(multiplicarArreglo([]));           // 1