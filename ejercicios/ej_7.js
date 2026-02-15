/* Ejercicio 7: Contar Rango
   Cuenta cuántos números hay entre a y b (excluyéndolos).
*/

function contarRango(inicio, fin) {
    let contador = 0;
    
    // Se incia en (inicio + 1) porque excluimos el primero
    // Terminamos antes de llegar a 'fin' (< fin) porque se excluye el último
    for (let i = inicio + 1; i < fin; i++) {
        contador++; 
    }
    
    return contador;
}

console.log("--- Ejercicio 7 ---");
console.log(contarRango(1, 9));       // 7
console.log(contarRango(1332, 8743)); // 7410
console.log(contarRango(5, 6));       // 0 (No hay nada en medio)