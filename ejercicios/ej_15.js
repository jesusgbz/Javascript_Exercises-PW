/* Ejercicio 15: Transcribir ADN a ARN
   G -> C
   C -> G
   T -> A
   A -> U
*/

function transcribir(adn) {
    let arn = ""; // Aquí construiremos la nueva cadena

    for (let i = 0; i < adn.length; i++) {
        let letra = adn[i];

        if (letra === 'G') {
            arn += 'C';
        } else if (letra === 'C') {
            arn += 'G';
        } else if (letra === 'T') {
            arn += 'A';
        } else if (letra === 'A') {
            arn += 'U';
        } else {
            // Si llega algo más, lo dejamos igual o lo ignoramos
            arn += letra; 
        }
    }

    return arn;
}

console.log("--- Ejercicio 15 ---");
console.log(transcribir("ACGT"));         // "UGCA"
console.log(transcribir("ACGTGGTCTTAA")); // "UGCACCAGAAUU"
console.log(transcribir(""));             // ""
console.log(transcribir("AGCTAGCTAGCT")); // "UCGAUCGAUCGA"
console.log(transcribir("XYZ"));          // "XYZ" (letras no reconocidas se mantienen)
console.log(transcribir("AAAACCCGGGTTT")); // "UUUUGGGCCCAAA"