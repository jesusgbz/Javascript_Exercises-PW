/* Ejercicio 5: Likes
   Formatear números a K (miles) y M (millones).
*/

function likes(numero) {
    if (numero < 1000) {
        // Se convierte a string automáticamente al retornar
        return String(numero);
    } else if (numero < 1000000) {
        // Dividimos entre 1000 y quitamos decimales
        return Math.floor(numero / 1000) + "K";
    } else {
        // Millones
        return Math.floor(numero / 1000000) + "M";
    }
}

console.log("--- Ejercicio 5 ---");
console.log(likes(983));       // "983"
console.log(likes(1900));      // "1K"
console.log(likes(54000));     // "54K"
console.log(likes(120800));    // "120K"
console.log(likes(25222444));  // "25M"