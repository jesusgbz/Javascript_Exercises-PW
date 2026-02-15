/* Ejercicio 4: Imprimir Arreglo
   Imprimir cada elemento en una línea separada.
*/

function imprimirArreglo(arreglo) {
    // i es el índice que comienza en 0, y se incrementa hasta el final del arreglo.
    for (let i = 0; i < arreglo.length; i++) {
        console.log(arreglo[i]);
    }
}

console.log("--- Ejercicio 4 ---");
imprimirArreglo([1, "Jesús", 2, "Alfonso", 3, "González", 4, "Baltazar"]);
