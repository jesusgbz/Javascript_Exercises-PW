/* Ejercicio 20: Password (Leet Speak)
   Transforma texto a estilo hacker.
   1. Todo a minúsculas.
   2. Quitar espacios.
   3. Reemplazar vocales por números.
*/

function password(str) {
    // Convertir todo a minúsculas para simplificar
    let texto = str.toLowerCase();
    let resultado = "";

    // Recorrer letra por letra
    for (let i = 0; i < texto.length; i++) {
        let letra = texto[i];

        if (letra === " ") {
            // Si es espacio, lo saltamos/eliminamos
            continue; 
        } else if (letra === "a") {
            resultado += "4";
        } else if (letra === "e") {
            resultado += "3";
        } else if (letra === "i") {
            resultado += "1";
        } else if (letra === "o") {
            resultado += "0";
        } else {
            // Cualquier otra letra se queda igual
            resultado += letra;
        }
    }

    return resultado;
}

console.log("--- Ejercicio 20 ---");
console.log(password("hola"));               // "h014"
console.log(password("esta es una prueba")); // "3st43sun4pru3b4"
console.log(password("Javascript se parece más a Python que a Java")) // "j4v4scr1ptsepar3c3m4s4pyth0nqu34j4v4"
console.log(password(""));                   // ""