function convertTemp() {
  const input = parseFloat(document.getElementById('tempInput').value);
  const type = document.getElementById('tempType').value;
  const result = document.getElementById('tempResult');

  if (isNaN(input)) {
    result.textContent = "Por favor, ingrese un número válido.";
    return;
  }

  if (type === "fToC") {
    const celsius = (input - 32) * 5 / 9;
    result.textContent = `${input}°F = ${celsius.toFixed(2)}°C`;
  } else {
    const fahrenheit = (input * 9 / 5) + 32;
    result.textContent = `${input}°C = ${fahrenheit.toFixed(2)}°F`;
  }
}

function convertLength() {
  const input = parseFloat(document.getElementById('lengthInput').value);
  const type = document.getElementById('lengthType').value;
  const result = document.getElementById('lengthResult');

  if (isNaN(input)) {
    result.textContent = "Por favor, ingrese un número válido.";
    return;
  }

  if (type === "cmToM") {
    const meters = input / 100;
    result.textContent = `${input} cm = ${meters.toFixed(2)} m`;
  } else {
    const centimeters = input * 100;
    result.textContent = `${input} m = ${centimeters.toFixed(2)} cm`;
  }
}
