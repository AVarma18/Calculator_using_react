
export function computeResult(numStr1, numStr2, op) {
    const number1 = Number(numStr1);
    const number2 = Number(numStr2);

    let result;

    if (op === "+") {
        result = number1 + number2;
    }
    else if (op === "-") {
        result = number1 - number2;
    }
    else if (op === "*") {
        result = number1 * number2;
    }
    else if (op === "/") {
        if (number2 === 0) {
            return "Cannot divide by 0";
        }

        result = number1 / number2;
    }
    else {
        return number2;
    }

    return Number(result.toFixed(10));
}
