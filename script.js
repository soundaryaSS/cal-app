let display = document.getElementById('display');
let currentValue = '0';
let previousValue = '';
let operator = '';
let shouldResetDisplay = false;
let displayText = '0';

function updateDisplay() {
    display.value = displayText;
}

function appendNumber(num) {
    if (shouldResetDisplay) {
        currentValue = num;
        displayText = num;
        shouldResetDisplay = false;
    } else {
        if (currentValue === '0' && num !== '0') {
            currentValue = num;
            displayText = num;
        } else if (currentValue === '0' && num === '0') {
            currentValue = '0';
            displayText = '0';
        } else {
            currentValue += num;
            displayText = operator ? `${previousValue}${operator}${currentValue}` : currentValue;
        }
    }
    updateDisplay();
}

function appendOperator(op) {
    if (operator && !shouldResetDisplay) {
        calculate();
        previousValue = currentValue;
        operator = op;
        displayText = `${previousValue}${operator}`;
        shouldResetDisplay = true;
        return;
    }

    previousValue = currentValue;
    operator = op;
    displayText = `${previousValue}${operator}`;
    shouldResetDisplay = true;
    updateDisplay();
}

function appendDecimal() {
    if (shouldResetDisplay) {
        currentValue = '0.';
        displayText = '0.';
        shouldResetDisplay = false;
    } else if (!currentValue.includes('.')) {
        currentValue += '.';
        displayText = operator ? `${previousValue}${operator}${currentValue}` : currentValue;
    }
    updateDisplay();
}

function toggleSign() {
    if (currentValue !== '0') {
        currentValue = currentValue.startsWith('-')
            ? currentValue.slice(1)
            : '-' + currentValue;
        displayText = operator ? `${previousValue}${operator}${currentValue}` : currentValue;
        updateDisplay();
    }
}

function clearDisplay() {
    currentValue = '0';
    previousValue = '';
    operator = '';
    shouldResetDisplay = false;
    displayText = '0';
    updateDisplay();
}

function calculate() {
    if (!operator || !previousValue) return;

    let result;
    const prev = parseFloat(previousValue);
    const current = parseFloat(currentValue);

    switch (operator) {
        case '+':
            result = prev + current;
            break;
        case '-':
            result = prev - current;
            break;
        case '*':
            result = prev * current;
            break;
        case '/':
            result = current !== 0 ? prev / current : 0;
            break;
        default:
            return;
    }

    currentValue = result.toString();
    operator = '';
    previousValue = '';
    displayText = currentValue;
    shouldResetDisplay = true;
    updateDisplay();
}

// Initialize display
updateDisplay();
