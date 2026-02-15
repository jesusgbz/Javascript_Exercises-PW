/* Ejercicio 26: Imprimir Matriz
   Recorre un arreglo de arreglos e imprime cada elemento.
*/

function imprimirMatriz(matriz) {
    // Recorremos el arreglo principal (las filas)
    for (let i = 0; i < matriz.length; i++) {
        
        let filaActual = matriz[i]; // Esto es un arreglo, ej: [1, 2, 3]

        // Recorremos el arreglo interno (las columnas)
        for (let j = 0; j < filaActual.length; j++) {
            
            // Imprimimos el elemento específico
            console.log(filaActual[j]);
        }
    }
}

console.log("--- Ejercicio 26 ---");
imprimirMatriz([
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
]);
