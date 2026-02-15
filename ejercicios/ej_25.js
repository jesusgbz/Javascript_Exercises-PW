/* Ejercicio 25: Terminan con S
   Retorna un nuevo arreglo con palabras que finalicen en "s" o "S".
*/

function terminanConS(arreglo) {
    let resultado = [];

    for (let i = 0; i < arreglo.length; i++) {
        let palabra = arreglo[i];
        
        // Protegemos por si viene un string vacío
        if (palabra.length === 0) continue;

        // Extraemos la última letra y la normalizamos a minúscula
        let ultimaLetra = palabra[palabra.length - 1].toLowerCase();

        // Validamos
        if (ultimaLetra === 's') {
            resultado.push(palabra);
        }
    }

    return resultado;
}

console.log("--- Ejercicio 25 ---");
console.log(terminanConS(["pruebas", "arroz", "árbol", "tokens"])); // ["pruebas", "tokens"]
console.log(terminanConS(["beta", "delta", "gama"]));               // []
console.log(terminanConS(["Alfa", "alfa", "ALFAS"]));               // ["ALFAS"]
console.log(terminanConS(["a", "A", "b", "c", "s"]));                // ["s"]
console.log(terminanConS(["Javascript"])); // []
console.log(terminanConS(["apples", "bananas", "grapes", "peach"])); // ["apples", "bananas", "grapes"] 
console.log(terminanConS([]));                                      // []