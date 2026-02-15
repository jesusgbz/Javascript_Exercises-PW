/* Ejercicio 30: Número de Asteriscos (Matriz)
   Cuenta la cantidad de '*' en un arreglo de arreglos.
*/

function numAsteriscosMatriz(matriz) {
    let contador = 0;

    // Recorremos las filas
    for (let i = 0; i < matriz.length; i++) {
        let filaActual = matriz[i];

        // Recorremos las columnas de esa fila
        for (let j = 0; j < filaActual.length; j++) {
            if (filaActual[j] === '*') {
                contador++;
            }
        }
    }

    return contador;
}

console.log("--- Ejercicio 30 ---");
console.log(numAsteriscosMatriz([
  ['*', '', '*'],
  ['', '*', ''],
  ['*', '', '*']
])); 

