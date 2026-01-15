const display = document.getElementById("display");
const operators = ["+", "-", "*", "/"];

function append(value) {
    let current = display.value;
    let lastChar = current.slice(-1);

    // start mein operator allow nahi
    if (current === "" && operators.includes(value)) return;

    // double operator allow nahi
    if (operators.includes(lastChar) && operators.includes(value)) return;

    // double dot allow nahi
    if (value === "." && lastChar === ".") return;

    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    let value = display.value;

    // agar last operator ho to hata do
    if (operators.includes(value.slice(-1))) {
        value = value.slice(0, -1);
    }


    try {
        display.value = eval(value);
    } catch {
        display.value = "Error";
    }
}
