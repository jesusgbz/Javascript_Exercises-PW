/* Ejercicio 8: Sumar Rango
   Suma todos los números desde inicio hasta fin (incluyéndolos).
*/

function sumarRango(inicio, fin) {
    let suma = 0; // Nuestra alcancía empieza vacía

    // Aquí usamos <= porque SÍ queremos incluir el número final
    for (let i = inicio; i <= fin; i++) {
        suma += i; // suma = suma + i
    }

    return suma;
}

console.log("--- Ejercicio 8 ---");
console.log(sumarRango(0, 10));  // 55
console.log(sumarRango(12, 14)); // 12 + 13 + 14 = 39
console.log(sumarRango(5, 5));   // 5