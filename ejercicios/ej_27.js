/* Ejercicio 27: Números a Palabras
   Convierte números enteros a su representación en string.
*/

function numerosAPalabras(numeros) {
    // "Tabla de Búsqueda"
    // La posición 0 tiene "cero", la 1 tiene "uno", etc.
    const diccionario = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    
    let resultado = [];

    for (let i = 0; i < numeros.length; i++) {
        let numeroActual = numeros[i];
        
        // Usamos el número entrante como llave para buscar en nuestro diccionario
        let palabraTraducida = diccionario[numeroActual];
        
        resultado.push(palabraTraducida);
    }

    return resultado;
}

console.log("--- Ejercicio 27 ---");
console.log(numerosAPalabras([0, 1, 2, 3, 4])); // ["cero", "uno", "dos", "tres", "cuatro"]
console.log(numerosAPalabras([5, 6, 7, 8, 9])); // ["cinco", "seis", "siete", "ocho", "nueve"]