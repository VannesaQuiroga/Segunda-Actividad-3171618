const readline = require("readline");
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("=== Conversor de unidades ===");
console.log("Opciones:");
console.log("1. Celsius a Fahrenheit");
console.log("2. Fahrenheit a Celsius");
console.log("3. Metros a Kilómetros");
console.log("4. Kilómetros a Metros");

rl.question("Elige una opción (1-4): ", (opcion) => {
  rl.question("Ingresa el valor a convertir: ", (valor) => {
    const num = Number(valor);
    if (isNaN(num) || num < 0) {
      console.log("❌ Error: Ingresa un número válido mayor o igual a 0.");
      rl.close();
      return;
    }

    let resultado;
    switch (opcion) {
      case "1":
        resultado = (num * 9/5) + 32;
        console.log(`${num} °C = ${resultado.toFixed(2)} °F`);
        break;
      case "2":
        resultado = (num - 32) * 5/9;
        console.log(`${num} °F = ${resultado.toFixed(2)} °C`);
        break;
      case "3":
        resultado = num / 1000;
        console.log(`${num} m = ${resultado.toFixed(2)} km`);
        break;
      case "4":
        resultado = num * 1000;
        console.log(`${num} km = ${resultado.toFixed(2)} m`);
        break;
      default:
        console.log("❌ Opción no válida.");
    }

    rl.close();
  });
});
