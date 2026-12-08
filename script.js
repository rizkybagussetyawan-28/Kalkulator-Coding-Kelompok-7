const display = document.getElementById("display");

        function appendValue(value) {
            if (display.value === "Error") {
                display.value = "0";
            }

            if (display.value === "0" && value !== ".") {
                display.value = "";
            }

            display.value += value;
        }

        function clearDisplay() {
            display.value = "0";
        }

        function deleteNumber() {
            display.value = display.value.slice(0, -1);

            if (display.value === "") {
                display.value = "0";
            }
        }

        function calculate() {
            try {
                let expression = display.value;

                if (!/^[0-9+\-*/%.() ]+$/.test(expression)) {
                    throw new Error("Input tidak valid");
                }

                expression = expression.replace(
                    /(\d+(?:\.\d+)?)%/g,
                    "($1/100)"
                );

                let result = Function(
                    '"use strict"; return (' + expression + ')'
                )();

                if (!Number.isFinite(result)) {
                    throw new Error("Hasil tidak valid");
                }

                display.value = Number(result.toPrecision(12)).toString();

            } catch (error) {
                display.value = "Error";
            }
        }