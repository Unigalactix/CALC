// Calculator Math Logic

class Calculator {
    constructor() {
        this.displayValue = '0';
        this.firstOperand = null;
        this.waitingForSecondOperand = false;
        this.operator = null;
        this.unit = 'deg'; // 'deg' or 'rad'
    }

    inputDigit(digit) {
        if (this.waitingForSecondOperand) {
            this.displayValue = String(digit);
            this.waitingForSecondOperand = false;
        } else {
            this.displayValue = this.displayValue === '0' ? String(digit) : this.displayValue + digit;
        }
    }

    inputDecimal(dot) {
        if (this.waitingForSecondOperand) {
            this.displayValue = '0.';
            this.waitingForSecondOperand = false;
            return;
        }

        if (!this.displayValue.includes(dot)) {
            this.displayValue += dot;
        }
    }

    handleOperator(nextOperator) {
        const inputValue = parseFloat(this.displayValue);

        if (this.operator && this.waitingForSecondOperand) {
            this.operator = nextOperator;
            return;
        }

        if (this.firstOperand === null) {
            this.firstOperand = inputValue;
        } else if (this.operator) {
            const currentValue = this.firstOperand || 0;
            const result = this.performCalculation(this.operator, currentValue, inputValue);

            // History Logging Hook
            if (this.onHistoryLog && !isNaN(result)) {
                const eq = `${currentValue} ${this.operator} ${inputValue}`;
                this.onHistoryLog(eq, result);
            }

            this.displayValue = String(result);
            this.firstOperand = result;
        }

        this.waitingForSecondOperand = true;
        this.operator = nextOperator;
    }

    // Set callback for history
    setHistoryCallback(fn) {
        this.onHistoryLog = fn;
    }

    performCalculation(operator, firstOperand, secondOperand) {
        switch (operator) {
            case '+': return firstOperand + secondOperand;
            case '-': return firstOperand - secondOperand;
            case '*': return firstOperand * secondOperand;
            case '/': return firstOperand / secondOperand;
            case '=': return secondOperand;
            default: return secondOperand;
        }
    }

    // Scientific Functions
    handleScientific(func) {
        let current = parseFloat(this.displayValue);
        let result = current;

        switch (func) {
            case 'sin':
                result = Math.sin(this.toRad(current));
                break;
            case 'cos':
                result = Math.cos(this.toRad(current));
                break;
            case 'tan':
                result = Math.tan(this.toRad(current));
                break;
            case 'log':
                result = Math.log10(current);
                break;
            case 'ln':
                result = Math.log(current);
                break;
            case 'sqrt':
                result = Math.sqrt(current);
                break;
            case 'pow2':
                result = Math.pow(current, 2);
                break;
            case 'pow3':
                result = Math.pow(current, 3);
                break;
            case 'exp':
                result = Math.exp(current);
                break;
            case 'abs':
                result = Math.abs(current);
                break;
            case 'pi':
                result = Math.PI;
                break;
            case 'e':
                result = Math.E;
                break;
            case 'rand':
                result = Math.random();
                break;
            default:
                return;
        }

        this.displayValue = String(result);
        this.waitingForSecondOperand = true; // Acts like a result, so next number resets
    }

    toRad(num) {
        return this.unit === 'deg' ? (num * Math.PI / 180) : num;
    }

    toggleUnit() {
        this.unit = this.unit === 'deg' ? 'rad' : 'deg';
    }

    resetCalculator() {
        this.displayValue = '0';
        this.firstOperand = null;
        this.waitingForSecondOperand = false;
        this.operator = null;
    }

    toggleSign() {
        this.displayValue = this.displayValue.startsWith('-')
            ? this.displayValue.slice(1)
            : '-' + this.displayValue;
    }

    percentage() {
        const currentValue = parseFloat(this.displayValue);
        if (currentValue === 0) return;
        this.displayValue = String(currentValue / 100);
    }
}
