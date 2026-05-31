const display = document.getElementById("display");
const historyList = document.getElementById("historyList");

let input = "";

/* BUTTON EVENTS */
document.querySelectorAll("button").forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.getAttribute("data-value");
    handle(value);
  });
});

/* KEYBOARD SUPPORT */
document.addEventListener("keydown", (e) => {
  if (!isNaN(e.key) || "+-*/().".includes(e.key)) {
    handle(e.key);
  } else if (e.key === "Enter") handle("=");
  else if (e.key === "Backspace") handle("←");
  else if (e.key === "Escape") handle("C");
});

/* MAIN LOGIC */
function handle(value) {

  if (!value) return;

  if (value === "C") input = "";

  else if (value === "←") input = input.slice(0, -1);

  else if (value === "=") input = calculate(input);

  else if (value === "pi") input += Math.PI;

  else if (value === "e") input += Math.E;

  else input += value;

  display.value = input;
}

/* CALCULATOR */
function calculate(expr) {
  try {
    let original = expr;

    expr = expr.replace(/sin\(/g, "Math.sin(");
    expr = expr.replace(/cos\(/g, "Math.cos(");
    expr = expr.replace(/tan\(/g, "Math.tan(");
    expr = expr.replace(/log\(/g, "Math.log10(");
    expr = expr.replace(/sqrt\(/g, "Math.sqrt(");
    expr = expr.replace(/\^/g, "**");

    let result = Function("return " + expr)();

    if (!isFinite(result)) return "Error";

    addHistory(original, result);

    return result.toString();

  } catch {
    return "Error";
  }
}

/* HISTORY */
function addHistory(exp, res) {
  const li = document.createElement("li");
  li.textContent = `${exp} = ${res}`;

  li.onclick = () => {
    input = res.toString();
    display.value = input;
  };

  historyList.prepend(li);
}

/* CLEAR HISTORY */
function clearHistory() {
  historyList.innerHTML = "";
}