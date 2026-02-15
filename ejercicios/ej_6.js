/* Ejercicio 6: FizzBuzz
   Múltiplos de 3: fizz
   Múltiplos de 5: buzz
   Múltiplos de ambos: fizzbuzz
*/

function fizzBuzz(numero) {
    // El operador % (módulo) nos da el residuo de una división.
    // Si el residuo es 0, es múltiplo.
    
    // Verificar la condición más estricta primero (3 Y 5)
    if (numero % 3 === 0 && numero % 5 === 0) {
        return "fizzbuzz";
    } else if (numero % 3 === 0) {
        return "fizz";
    } else if (numero % 5 === 0) {
        return "buzz";
    } else {
        return numero;
    }
}

console.log("--- Ejercicio 6 ---");
console.log(fizzBuzz(6));  // fizz
console.log(fizzBuzz(20)); // buzz
console.log(fizzBuzz(30)); // fizzbuzz
console.log(fizzBuzz(8));  // 8