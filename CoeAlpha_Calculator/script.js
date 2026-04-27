class Calculator {
    constructor(previousOperandTextElement, currentOperandTextElement) {
        this.previousOperandTextElement = previousOperandTextElement;
        this.currentOperandTextElement = currentOperandTextElement;
        this.clear();
    }
    clear() {
        this.currentOperand = '0';
        this.previousOperand = '';
        this.operation = undefined;
        this.shouldResetScreen = false;
    }
    delete() {
        // Don't delete if we just finished a calculation unless we want to remove the result digit by digit
        if (this.shouldResetScreen) {
            this.currentOperand = '0';
            this.shouldResetScreen = false;
            return;
        }

        if (this.currentOperand === '0') return;

        if (this.currentOperand === 'Error') {
            this.clear();
            return;
        }
        if (this.currentOperand.length === 1 ||
            (this.currentOperand.length === 2 && this.currentOperand.startsWith('-'))) {
            this.currentOperand = '0';
        } else {
            this.currentOperand = this.currentOperand.toString().slice(0, -1);
        }
    }
    appendNumber(number) {
        if (this.currentOperand === 'Error') this.clear();

        if (this.shouldResetScreen) {
            this.currentOperand = '';
            this.shouldResetScreen = false;
        }
        if (number === '.' && this.currentOperand.includes('.')) return;

        // Prevent multiple leading zeros
        if (this.currentOperand === '0' && number !== '.') {
            this.currentOperand = number.toString();
        } else {
            this.currentOperand = this.currentOperand.toString() + number.toString();
        }

        // Limit digit length to keep display clean
        if (this.currentOperand.length > 15) {
            this.currentOperand = this.currentOperand.slice(0, 15);
        }
    }
    chooseOperation(operation) {
        if (this.currentOperand === 'Error') this.clear();
        // Special operations (Percentage)
        if (operation === 'percent') {
            if (this.currentOperand === '') return;
            const current = parseFloat(this.currentOperand);
            if (isNaN(current)) return;
            this.currentOperand = (current / 100).toString();
            return;
        }
        if (this.currentOperand === '') {
            // Allow changing operation if one is already selected
            if (this.previousOperand !== '') {
                this.operation = operation;
            }
            return;
        }
        if (this.previousOperand !== '') {
            this.compute();
        }
        this.operation = operation;
        this.previousOperand = this.currentOperand;
        this.currentOperand = '';
    }
    compute() {
        let computation;
        const prev = parseFloat(this.previousOperand);
        const current = parseFloat(this.currentOperand);

        if (isNaN(prev) || isNaN(current)) return;
        switch (this.operation) {
            case 'add':
                computation = prev + current;
                break;
            case 'subtract':
                computation = prev - current;
                break;
            case 'multiply':
                computation = prev * current;
                break;
            case 'divide':
                if (current === 0) {
                    this.triggerError();
                    return;
                }
                computation = prev / current;
                break;
            default:
                return;
        }
        // Handle floating point precision issues (e.g. 0.1 + 0.2 = 0.3)
        computation = Math.round(computation * 100000000) / 100000000;

        this.currentOperand = computation.toString();

        // If result is too long, use exponential notation
        if (this.currentOperand.length > 12) {
            if (computation > 999999999999 || computation < -999999999999) {
                this.currentOperand = computation.toExponential(6);
            }
        }

        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;
    }
    triggerError() {
        this.currentOperand = 'Error';
        this.operation = undefined;
        this.previousOperand = '';
        this.shouldResetScreen = true;

        // Visual physical feedback
        const display = document.querySelector('.display');
        display.classList.add('error-shake');
        setTimeout(() => display.classList.remove('error-shake'), 400);
    }
    getDisplayNumber(number) {
        if (number === 'Error' || number === '-') return number;

        const stringNumber = number.toString();
        const integerDigits = parseFloat(stringNumber.split('.')[0]);
        const decimalDigits = stringNumber.split('.')[1];

        let integerDisplay;
        if (isNaN(integerDigits)) {
            integerDisplay = '';
        } else {
            // Add commas for thousands to increase readability
            integerDisplay = integerDigits.toLocaleString('en', {
                maximumFractionDigits: 0
            });
        }
        if (decimalDigits != null) {
            return `${integerDisplay}.${decimalDigits}`;
        } else {
            return integerDisplay;
        }
    }
    updateDisplay() {
        this.currentOperandTextElement.innerText = this.getDisplayNumber(this.currentOperand);

        if (this.operation != null) {
            let opSymbol = '';
            switch (this.operation) {
                case 'add': opSymbol = '+'; break;
                case 'subtract': opSymbol = '-'; break;
                case 'multiply': opSymbol = '×'; break;
                case 'divide': opSymbol = '÷'; break;
            }
            this.previousOperandTextElement.innerText =
                `${this.getDisplayNumber(this.previousOperand)} ${opSymbol}`;
        } else {
            this.previousOperandTextElement.innerText = '';
        }
    }
}
// Ensure the DOM is fully loaded before referencing elements
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const previousOperandTextElement = document.getElementById('previous-operand');
    const currentOperandTextElement = document.getElementById('current-operand');
    const numberButtons = document.querySelectorAll('[data-number]');
    const operatorButtons = document.querySelectorAll('[data-action]');
    const calculator = new Calculator(previousOperandTextElement, currentOperandTextElement);
    // Event Listeners for Clicks
    numberButtons.forEach(button => {
        button.addEventListener('click', () => {
            calculator.appendNumber(button.dataset.number);
            calculator.updateDisplay();

            // Remove keyboard focus to avoid repeated inputs with the Space key
            button.blur();
        });
    });
    operatorButtons.forEach(button => {
        button.addEventListener('click', () => {
            const action = button.dataset.action;

            if (action === 'clear') {
                calculator.clear();
            } else if (action === 'delete') {
                calculator.delete();
            } else if (action === 'calculate') {
                calculator.compute();
            } else {
                calculator.chooseOperation(action);
            }

            calculator.updateDisplay();
            button.blur();
        });
    });
    // Keyboard Support
    document.addEventListener('keydown', e => {
        // Prevent default actions for standard calculator keys to avoid scrolling
        if (e.key === 'Enter' || e.key === 'Backspace' || e.key === 'Escape' || e.key === ' ') {
            if (e.key === ' ') return; // Just ignore space
            e.preventDefault();
        }
        if (/[0-9\.]/.test(e.key)) {
            calculator.appendNumber(e.key);
            calculator.updateDisplay();
            highlightButton(`[data-number="${e.key}"]`);
        } else if (e.key === '+' || e.key === '-') {
            const action = e.key === '+' ? 'add' : 'subtract';
            calculator.chooseOperation(action);
            calculator.updateDisplay();
            highlightButton(`[data-action="${action}"]`);
        } else if (e.key === '*' || e.key === 'x') {
            calculator.chooseOperation('multiply');
            calculator.updateDisplay();
            highlightButton(`[data-action="multiply"]`);
        } else if (e.key === '/') {
            e.preventDefault(); // Prevent 'Quick Find' in Firefox
            calculator.chooseOperation('divide');
            calculator.updateDisplay();
            highlightButton(`[data-action="divide"]`);
        } else if (e.key === '%') {
            calculator.chooseOperation('percent');
            calculator.updateDisplay();
            highlightButton(`[data-action="percent"]`);
        } else if (e.key === 'Enter' || e.key === '=') {
            calculator.compute();
            calculator.updateDisplay();
            highlightButton(`[data-action="calculate"]`);
        } else if (e.key === 'Backspace') {
            calculator.delete();
            calculator.updateDisplay();
            highlightButton(`[data-action="delete"]`);
        } else if (e.key === 'Escape' || e.key.toLowerCase() === 'c') {
            calculator.clear();
            calculator.updateDisplay();
            highlightButton(`[data-action="clear"]`);
        }
    });
    // Helper for keyboard visual feedback
    // Helper for keyboard visual feedback
    function highlightButton(selector) {
        const button = document.querySelector(selector);
        if (button) {
            button.classList.add('active');
            
            setTimeout(() => {
                button.classList.remove('active');
            }, 100);
        }
    }
});
