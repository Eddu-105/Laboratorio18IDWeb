import { sumar, restar } from "./ejercicio7SumaResta.js";
import multiplicar, { dividir } from "./ejercicio7MultiplicacionDivision.js";

const a = 10;
const b = 0; 

const resultadoSuma = sumar(a, b);
const resultadoResta = restar(a, b);
const resultadoMultiplicacion = multiplicar(a, b);

console.log("Suma:", resultadoSuma);
console.log("Resta:", resultadoResta);
console.log("Multiplicación:", resultadoMultiplicacion);

try {
    const resultadoDivision = dividir(a, b);
    console.log("División:", resultadoDivision);
} catch (error) {
    console.log(`Error en división: ${error.message}`);
}