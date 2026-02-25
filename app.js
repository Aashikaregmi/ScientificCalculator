// app.js

const display = document.querySelector('input');
let pendingOp = null;
let firstOperand = null;

// Handle button clicks
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    let value = button.innerText.trim();

    switch (value) {
      case 'C':
        clearDisplay();
        break;
      case '=':
        calculate();
        break;
      case 'sin':
        display.value = Math.sin(toRadians(display.value));
        break;
      case 'cos':
        display.value = Math.cos(toRadians(display.value));
        break;
      case 'tan':
        display.value = Math.tan(toRadians(display.value));
        break;
      case 'log':
        display.value = Math.log10(display.value);
        break;
      case 'ln':
        display.value = Math.log(display.value);
        break;
      case '√':
        display.value = Math.sqrt(display.value);
        break;
      case 'x²':
        display.value = Math.pow(display.value, 2);
        break;
      case 'π':
        appendToDisplay(Math.PI);
        break;
      case 'e':
        appendToDisplay(Math.E);
        break;
      case '^':
        appendToDisplay('**');
        break;
      case '±':
        display.value = display.value * -1;
        break;
      case '%':
        display.value = display.value / 100;
        break;
      case '1/x':
        display.value = 1 / display.value;
        break;
      case '|x|':
        display.value = Math.abs(display.value);
        break;
      case 'exp':
        display.value = Math.exp(display.value);
        break;
      case 'asin':
        display.value = toDegrees(Math.asin(parseFloat(display.value)));
        break;
      case 'acos':
        display.value = toDegrees(Math.acos(parseFloat(display.value)));
        break;
      case 'atan':
        display.value = toDegrees(Math.atan(parseFloat(display.value)));
        break;
      case 'sinh':
        display.value = Math.sinh(parseFloat(display.value));
        break;
      case 'cosh':
        display.value = Math.cosh(parseFloat(display.value));
        break;
      case 'tanh':
        display.value = Math.tanh(parseFloat(display.value));
        break;
      case 'n!':
        display.value = factorial(parseInt(display.value));
        break;
      case 'x³':
        display.value = Math.pow(parseFloat(display.value), 3);
        break;
      case 'nPr':
        firstOperand = parseInt(display.value);
        pendingOp = 'nPr';
        display.value = '0';
        break;
      case 'nCr':
        firstOperand = parseInt(display.value);
        pendingOp = 'nCr';
        display.value = '0';
        break;
      case '⌫':
      case '⌫':
        backspace();
        break;
      default:
        appendToDisplay(value);
    }
  });
});

// Helper functions
function appendToDisplay(value) {
  if (display.value === '0') {
    display.value = value;
  } else {
    display.value += value;
  }
}

function clearDisplay() {
  display.value = '0';
}

function backspace() {
  if (display.value.length > 1) {
    display.value = display.value.slice(0, -1);
  } else {
    display.value = '0';
  }
}

function calculate() {
  try {
    if (pendingOp === 'nPr') {
      display.value = permutation(firstOperand, parseInt(display.value));
      pendingOp = null;
      firstOperand = null;
    } else if (pendingOp === 'nCr') {
      display.value = combination(firstOperand, parseInt(display.value));
      pendingOp = null;
      firstOperand = null;
    } else {
      display.value = eval(display.value);
    }
  } catch (error) {
    display.value = 'Error';
  }
}

function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

