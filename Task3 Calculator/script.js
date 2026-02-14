const screen = document.getElementById("screen");
const keys = document.querySelectorAll("button");

let input = "";

keys.forEach(function (key) {
    key.addEventListener("click", function () {
        let value = key.innerText;

        if (value === "AC") {
            input = "";
            screen.value = "";
        } 
        else if (value === "=") {
            if (input !== "") {
                screen.value = calculate(input);
                input = screen.value;
            }
        } 
        else {
            input += value;
            screen.value = input;
        }
    });
});

function calculate(exp) {
    try {
        return eval(exp);
    } catch {
        return "Error";
    }
}
