/* Ejercicio 24: Empiezan con A
   Retorna las palabras que inician con "a" o "A".
*/

function empiezanConA(arreglo) {
    let resultado = [];

    for (let i = 0; i < arreglo.length; i++) {
        let palabra = arreglo[i];
        
        // Convertimos la primera letra a minúscula para comparar solo una vez
        if (palabra[0].toLowerCase() === 'a') {
            resultado.push(palabra);
        }
    }

    return resultado;
}

console.log("--- Ejercicio 24 ---");
console.log(empiezanConA(["beta", "alfa", "Arbol", "gama"])); // ["alfa", "Arbol"]
console.log(empiezanConA(["beta", "delta", "gama"]));         // []
console.log(empiezanConA(["Alfa", "alfa", "ALFA"]));         // ["Alfa", "alfa", "ALFA"]
console.log(empiezanConA(["a", "A", "b", "c"]));              // ["a", "A"] 
console.log(empiezanConA(["Javascript"])); // []
console.log(empiezanConA(["apple", "banana", "avocado", "grape"])); // ["apple", "avocado"]
console.log(empiezanConA([]));                                // []