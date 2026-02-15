/* Ejercicio 31: Distancia (Hamming)
   Calcula la cantidad de diferencias posición por posición entre dos strings.
*/

function distancia(str1, str2) {
    let diferencias = 0;

    // Como miden lo mismo, el length de cualquiera de los dos nos sirve
    for (let i = 0; i < str1.length; i++) {
        // Comparamos los caracteres en la misma posición
        if (str1[i] !== str2[i]) {
            diferencias++;
        }
    }

    return diferencias;
}

console.log("--- Ejercicio 31 ---");
console.log(distancia("hola", "hola"));     // 0 (Son idénticas)
console.log(distancia("sol", "tol"));       // 1 (La 's' y la 't')
console.log(distancia("carro", "correr"));  // 3 (Posiciones 1, 3 y 4 son diferentes)
console.log(distancia("abcde", "fghij"));  // 5 (Todas las posiciones son diferentes)
console.log(distancia("12345", "12354"));  // 2 (Posiciones 3 y 4 son diferentes)
console.log(distancia("aaaaa", "aaaab"));  // 1 (Solo la última posición es diferente)
console.log(distancia("kitten", "sitting")); // 3 (Posiciones 0, 4 y 5 son diferentes)
console.log(distancia("Javascript", "Python"));     // 6 (Todas las posiciones son diferentes)