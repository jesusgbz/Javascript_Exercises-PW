/* Ejercicio 28: Palabras a Números
   Convierte palabras a sus dígitos correspondientes. Si no existe, retorna -1.
*/

function palabrasANumeros(arreglo) {
    const diccionario = ["cero", "uno", "dos", "tres", "cuatro", "cinco", "seis", "siete", "ocho", "nueve"];
    let resultado = [];

    for (let i = 0; i < arreglo.length; i++) {
        let palabra = arreglo[i];
        
        // indexOf busca la palabra en el diccionario.
        // Si "uno" está en la posición 1, devuelve 1. 
        // Si "what?" no existe, devuelve -1 automáticamente.
        let numeroTraducido = diccionario.indexOf(palabra);
        
        resultado.push(numeroTraducido);
    }

    return resultado;
}

console.log("--- Ejercicio 28 ---");
console.log(palabrasANumeros(["cero", "uno", "dos", "tres", "what?", "cuatro"])); // [0, 1, 2, 3, -1, 4]
console.log(palabrasANumeros(["cinco", "seis", "siete", "ocho", "nueve"]));       // [5, 6, 7, 8, 9]