/*
Ejercicio 2: Calcular Impuestos
Retorna el 40% de ingresos si edad >= 18 Y ingresos >= 1000.
*/

function calcularImpuestos(edad, ingresos) {
    // La condición estricta: AMBAS deben ser verdad
    if (edad >= 18 && ingresos >= 1000) {
        return ingresos * 0.40;
    } else {
        return 0;
    }
}


console.log("--- Ejercicio 2 ---");
console.log(calcularImpuestos(18, 1000));  // 400
console.log(calcularImpuestos(40, 10000)); // 4000
console.log(calcularImpuestos(17, 5000));  // 0 (Menor de edad)
console.log(calcularImpuestos(30, 500));   // 0 (Ingresos bajos)