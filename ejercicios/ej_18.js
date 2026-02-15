/* Ejercicio 18: Encontrar el Máximo
   Retorna el número más grande del arreglo.
*/

function max(numeros) {
    // Asumimos que el primero es el rey
    let maximo = numeros[0];

    // Empezamos a comparar desde el segundo (i=1)
    for (let i = 1; i < numeros.length; i++) {
        // Si el retador es mayor que el rey actual...
        if (numeros[i] > maximo) {
            maximo = numeros[i]; // ...tenemos nuevo rey
        }
    }

    return maximo;
}

console.log("--- Ejercicio 18 ---");
console.log(max([3, 9, 6]));            // 9
console.log(max([67, 35, 54, 26]));     // 67
console.log(max([5, 9, 2, 4, 5, 7]));   // 9
console.log(max([-8, 25, -99, 102, 1255])) //1255