/**
 * SISTEMA DE COTIZACIONES - SEGUROS TK-U
 */

// 1. Definición de Constantes Globales
const PRECIO_BASE = 2000;

// Porcentajes de recargo por edad
const RECARGO_18 = 0.10; // 10%
const RECARGO_25 = 0.20; // 20%
const RECARGO_50 = 0.30; // 30%

// Porcentaje de recargo por hijo
const RECARGO_HIJOS = 0.20; // 20% por cada hijo

/**
 * Función Principal para calcular la cotización
 */
function calcularCotizacion() {
  
  // --- MÓDULO: Captura de Datos ---
  // En un entorno real, estos datos vendrían de un formulario HTML o prompt
  let edadAsegurado = parseInt(prompt("Ingrese la edad del asegurado:"));

  // REQUERIMIENTO 1: Validación de mayoría de edad
  if (edadAsegurado < 18) {
    console.error("Lo sentimos, el asegurado debe ser mayor de edad.");
    return;
  }

  let tieneConyuge = prompt("¿Tiene cónyuge? (si/no)").toLowerCase() === "si";
  let edadConyuge = 0;
  if (tieneConyuge) {
    edadConyuge = parseInt(prompt("Ingrese la edad del cónyuge:"));
  }

  let cantidadHijos = parseInt(prompt("¿Cuántos hijos tiene?"));
  if (isNaN(cantidadHijos)) cantidadHijos = 0;

  // --- MÓDULO: Lógica de Cálculos ---
  
  let recargoTotal = 0;

  // REQUERIMIENTO 2a y 3a-c: Recargo por edad del Asegurado
  recargoTotal += calcularRecargoPorEdad(edadAsegurado);

  // REQUERIMIENTO 2b: Recargo por edad del Cónyuge
  if (tieneConyuge) {
    recargoTotal += calcularRecargoPorEdad(edadConyuge);
  }

  // REQUERIMIENTO 2c y 4: Recargo por cantidad de hijos
  // 20% del precio base por cada hijo
  let recargoHijos = (PRECIO_BASE * RECARGO_HIJOS) * cantidadHijos;
  recargoTotal += recargoHijos;

  // --- MÓDULO: Resultado Final ---
  let precioFinal = PRECIO_BASE + recargoTotal;

  console.log("--- Resumen de Cotización TK-U ---");
  console.log(`Precio Base: Q.${PRECIO_BASE}`);
  console.log(`Total Recargos: Q.${recargoTotal}`);
  console.log(`Precio Total: Q.${precioFinal}`);
  alert(`El precio final de su cotización es: Q.${precioFinal}`);
}

/**
 * MÓDULO: Lógica de Rangos de Edad
 * Determina el monto del recargo según los tramos definidos
 */
function calcularRecargoPorEdad(edad) {
  let recargo = 0;
  
  if (edad >= 18 && edad <= 24) {
    recargo = PRECIO_BASE * RECARGO_18;
  } else if (edad >= 25 && edad <= 49) {
    recargo = PRECIO_BASE * RECARGO_25;
  } else if (edad >= 50) {
    recargo = PRECIO_BASE * RECARGO_50;
  }
  
  return recargo;
}

// Ejecución del programa
calcularCotizacion();