
import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { computeResult } from "./utils/calculator";
import "./App.css";

function App() {
    const [value, setValue] = useState("0");
    const [history, setHistory] = useState("");
    const [storedValue, setStoredValue] = useState(null);
    const [operator, setOperator] = useState(null);
    const [waiting, setWaiting] = useState(false);
    const [calculated, setCalculated] = useState(false);

    function handleDigit(digit) {
        if (value === "ERROR not divisible by 0") {
            setValue(digit);
            setHistory("");
            setStoredValue(null);
            setOperator(null);
            setWaiting(false);
            setCalculated(false);
            return;
        }

        if (calculated && !operator) {
            setValue(digit);
            setHistory("");
            setCalculated(false);
            return;
        }

        if (waiting) {
            setValue(digit);
            setWaiting(false);
        } else {
            setValue(value === "0" ? digit : value + digit);
        }

        setCalculated(false);
    }

    function handleDecimal() {
        if (value === "Cannot divide by 0") {
            setValue("0.");
            setHistory("");
            setStoredValue(null);
            setOperator(null);
            setWaiting(false);
            setCalculated(false);
            return;
        }

        if (calculated && !operator) {
            setValue("0.");
            setHistory("");
            setCalculated(false);
            return;
        }

        if (waiting) {
            setValue("0.");
            setWaiting(false);
        } else if (!value.includes(".")) {
            setValue(value + ".");
        }

        setCalculated(false);
    }

    function handleOperator(nextOperator) {
        if (value === "Cannot divide by 0") return;

        if (operator && !waiting) {
            const result = computeResult(
                storedValue,
                value,
                operator
            );

            if (result === "Cannot divide by 0") {
                setValue(result);
                setHistory("");
                setStoredValue(null);
                setOperator(null);
                setWaiting(true);
                return;
            }

            setValue(String(result));
            setStoredValue(result);
            setOperator(nextOperator);
            setHistory(result + " " + nextOperator);
            setWaiting(true);
        } else {
            setStoredValue(Number(value));
            setOperator(nextOperator);
            setHistory(value + " " + nextOperator);
            setWaiting(true);
        }

        setCalculated(false);
    }

    function handleEquals() {
        if (!operator || storedValue === null || waiting) {
            return;
        }

        const result = computeResult(
            storedValue,
            value,
            operator
        );

        setHistory(
            storedValue + " " + operator + " " + value + " ="
        );

        setValue(String(result));
        setStoredValue(null);
        setOperator(null);
        setWaiting(true);
        setCalculated(true);
    }

    function handleClear() {
        setValue("0");
        setHistory("");
        setStoredValue(null);
        setOperator(null);
        setWaiting(false);
        setCalculated(false);
    }

    function handleDelete() {
        if (value === "Cannot divide by 0") {
            handleClear();
            return;
        }

        if (waiting && operator) {
            setOperator(null);
            setStoredValue(null);
            setHistory("");
            setWaiting(false);
            setCalculated(false);
            return;
        }

        if (calculated) {
            setHistory("");
            setCalculated(false);
        }

        if (
            value.length <= 1 ||
            (value.length === 2 && value.startsWith("-"))
        ) {
            setValue("0");
        } else {
            setValue(value.slice(0, -1));
        }
    }

    function handleButton(label) {
        if (label >= "0" && label <= "9") {
            handleDigit(label);
        } else if (label === ".") {
            handleDecimal();
        } else if (label === "C") {
            handleClear();
        } else if (label === "DEL") {
            handleDelete();
        } else if (label === "=") {
            handleEquals();
        } else {
            handleOperator(label);
        }
    }

    return (
        <main className="page">
            <section className="calculator">
                <h1>Calculator</h1>

                <Display
                    history={history}
                    value={value}
                />

                <Keypad
                    onButtonClick={handleButton}
                />
            </section>
        </main>
    );
}

export default App;
