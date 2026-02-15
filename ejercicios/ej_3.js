/*
Ejercicio 3: BMI (Índice de Masa Corporal)
Fórmula: peso / altura^2
Retorna la categoría según el valor calculado.
*/

function bmi(peso, altura) {
    // Calcular el valor numérico del BMI
    const indice = peso / (altura ** 2);

    // Clasificar (Escalera lógica)
    if (indice < 18.5) {
        return "Bajo de peso";
    } else if (indice >= 18.5 && indice <= 24.9) {
        return "Normal";
    } else if (indice >= 25 && indice <= 29.9) {
        return "Sobrepeso";
    } else {
        // Si no es ninguno de los anteriores, debe ser >= 30
        return "Obeso";
    }
}


console.log("--- Ejercicio 3 ---");
console.log(bmi(65, 1.8));  // Normal (aprox 20.06)
console.log(bmi(72, 1.6));  // Sobrepeso (aprox 28.12)
console.log(bmi(52, 1.75)); // Bajo de peso (aprox 16.97)
console.log(bmi(135, 1.7)); // Obeso (aprox 46.71)