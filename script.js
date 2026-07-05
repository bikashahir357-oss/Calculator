const display = document.getElementById("display");
const buttons = document.querySelectorAll(".buttons button");

buttons.forEach((button) => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        switch (value) {

            case "C":
                display.value = "";
                break;

            case "back":
                display.value = display.value.slice(0, -1);
                break;

            case "=":
                try {
                    display.value = eval(display.value);
                } catch {
                    display.value = "Error";

                    setTimeout(() => {
                        display.value = "";
                    }, 1500);
                }
                break;

            case "%":
                if (display.value !== "") {
                    display.value = display.value / 100;
                }
                break;

            default:
                display.value += value;
        }

    });

});