const display = document.getElementById("display");
const historyList = document.getElementById("history");

let memory = 0;

function appendValue(value) {
  display.value += value;
}

function appendFunction(func) {
  if (func === "sin") {
    display.value += "Math.sin(";
  } else if (func === "cos") {
    display.value += "Math.cos(";
  } else if (func === "tan") {
    display.value += "Math.tan(";
  } else if (func === "log") {
    display.value += "Math.log10(";
  } else if (func === "sqrt") {
    display.value += "Math.sqrt(";
  }
}

function clearDisplay() {
  display.value = "";
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    let expression = display.value;

    expression = expression.replace(/%/g, "/100");

    let result = eval(expression);

    addToHistory(display.value + " = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function factorial() {
  try {
    let number = Number(display.value);

    if (number < 0) {
      display.value = "Error";
      return;
    }

    let result = 1;

    for (let i = 1; i <= number; i++) {
      result *= i;
    }

    addToHistory(number + "! = " + result);
    display.value = result;
  } catch {
    display.value = "Error";
  }
}

function memoryAdd() {
  memory += Number(display.value) || 0;
}

function memorySubtract() {
  memory -= Number(display.value) || 0;
}

function memoryRecall() {
  display.value += memory;
}

function memoryClear() {
  memory = 0;
}

function toggleTheme() {
  document.body.classList.toggle("light");
}

function toScientific() {
  try {
    let number = Number(display.value);
    display.value = number.toExponential();
  } catch {
    display.value = "Error";
  }
}

function addToHistory(item) {
  const li = document.createElement("li");
  li.textContent = item;
  historyList.prepend(li);
}

/* Keyboard Support */
document.addEventListener("keydown", function(event) {
  const key = event.key;

  if (!isNaN(key) || key === "." || key === "+" || key === "-" || key === "*" || key === "/" || key === "(" || key === ")") {
    appendValue(key);
  } else if (key === "Enter") {
    calculate();
  } else if (key === "Backspace") {
    deleteLast();
  } else if (key === "Escape") {
    clearDisplay();
  } else if (key === "%") {
    appendValue("%");
  }
});