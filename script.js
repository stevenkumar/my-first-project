let display = document.getElementById('display');
let isResultDisplayed = false; // Flag to track if result is shown

function appendToDisplay(value) {
  if (isResultDisplayed) {
    display.value = ''; // Clear display before new input
    isResultDisplayed = false;
  }
  display.value += value;
}

function clearDisplay() {
  display.value = '';
  isResultDisplayed = false; // Reset flag
}

function backspace() {
  display.value = display.value.slice(0, -1);
  isResultDisplayed = false; // Reset flag
}

function calculate() {
  try {
    display.value = eval(display.value);
    isResultDisplayed = true; // Set flag after evaluation
  } catch (error) {
    display.value = 'Error';
    isResultDisplayed = true; // Set flag even on error
  }
}