const valueInput = document.getElementById('value-input');
const fromUnitSelect = document.getElementById('from-unit');
const toUnitSelect = document.getElementById('to-unit');
const convertButton = document.getElementById('convert-button');
const resultDisplay = document.getElementById('result');

function hasValidInput() {
  return valueInput.value.trim() !== '' && fromUnitSelect.value !== '' && toUnitSelect.value !== '';
}

function updateButtonState() {
  convertButton.disabled = !hasValidInput();
}

function roundValue(value) {
  return Number.isInteger(value) ? value : Number(value.toFixed(2));
}

function convertTemperature(value, fromUnit, toUnit) {
  const numericValue = Number(value);
  if (Number.isNaN(numericValue)) {
    return null;
  }

  const toKelvin = {
    celsius: v => v + 273.15,
    fahrenheit: v => (v + 459.67) * (5 / 9),
    kelvin: v => v,
    rankine: v => v * (5 / 9)
  };

  const fromKelvin = {
    celsius: v => v - 273.15,
    fahrenheit: v => v * (9 / 5) - 459.67,
    kelvin: v => v,
    rankine: v => v * (9 / 5)
  };

  const kelvinValue = toKelvin[fromUnit](numericValue);
  return fromKelvin[toUnit](kelvinValue);
}

function getUnitLabel(unit) {
  const labels = {
    celsius: '°C',
    fahrenheit: '°F',
    kelvin: 'K',
    rankine: '°R'
  };
  return labels[unit] || unit;
}

function showResult() {
  const converted = convertTemperature(valueInput.value, fromUnitSelect.value, toUnitSelect.value);
  if (converted === null) {
    resultDisplay.textContent = 'Please enter a valid number.';
    return;
  }

  const rounded = roundValue(converted);
  const sourceLabel = getUnitLabel(fromUnitSelect.value);
  const targetLabel = getUnitLabel(toUnitSelect.value);

  resultDisplay.textContent = `${valueInput.value.trim()} ${sourceLabel} = ${rounded} ${targetLabel}`;
}

valueInput.addEventListener('input', updateButtonState);
fromUnitSelect.addEventListener('change', updateButtonState);
toUnitSelect.addEventListener('change', updateButtonState);

const form = document.getElementById('converter-form');
form.addEventListener('submit', event => {
  event.preventDefault();
  if (hasValidInput()) {
    showResult();
  }
});

updateButtonState();
