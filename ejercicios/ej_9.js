/* Ejercicio 9: Número de Aes
   Cuenta cuántas letras "a" hay en un string.
*/

function numeroDeAes(texto) {
    let contador = 0;

    // Recorremos letra por letra
    for (let i = 0; i < texto.length; i++) {
        // Si la letra actual es 'a', sumamos 1
        if (texto[i] === 'a') {
            contador++;
        }
    }

    return contador;
}

console.log("--- Ejercicio 9 ---");
console.log(numeroDeAes("avadakedrabra")); // 5
console.log(numeroDeAes("David Lynch")); // 1
console.log(numeroDeAes("Twin Peaks")); // 1
console.log(numeroDeAes("King Gizzard and the Lizzard Wizzard")); // 5
console.log(numeroDeAes("Jesus Alfonso Gonzalez Baltazar")); // 5
console.log(numeroDeAes("")); // 0