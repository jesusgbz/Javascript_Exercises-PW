/* Ejercicio 1: Contraseña Valida
Función que retorna true si el string coincide con las contraseñas maestras.
*/

function contrasenaValida(password) {
    // Usamos el operador || (OR)
    if (password === "2Fj(jjbFsuj" || password === "eoZiugBf&g9") {
        return true;
    } else {
        return false;
    }
}


console.log("--- Ejercicio 1 ---");
console.log(contrasenaValida("2Fj(jjbFsuj")); // true
console.log(contrasenaValida("eoZiugBf&g9")); // true
console.log(contrasenaValida("Javascript se parece más a Python que a Java"));        // false
console.log(contrasenaValida(""));            // false