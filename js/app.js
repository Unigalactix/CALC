// Main App Controller

const calculator = new Calculator();
const converter = new UnitConverter();

// State
let history = [];
let isDarkTheme = true;

function updateDisplay() {
    const display = document.querySelector('#display');
    const value = calculator.displayValue;

    if (value.length > 9) {
        display.style.fontSize = '50px';
    } else {
        display.style.fontSize = '70px';
    }
    display.innerText = value;
}

// Converter UI Functions
function initConverter() {
    const categorySel = document.getElementById('conv-category');
    const fromSel = document.getElementById('conv-from');
    const toSel = document.getElementById('conv-to');
    const inputVal = document.getElementById('conv-input');
    const resultBox = document.getElementById('conv-result');

    const updateUnits = () => {
        const cat = categorySel.value;
        const units = converter.getUnitNames(cat);

        fromSel.innerHTML = '';
        toSel.innerHTML = '';

        units.forEach(u => {
            fromSel.add(new Option(u, u));
            toSel.add(new Option(u, u));
        });

        // Default different units
        if (units.length > 1) toSel.selectedIndex = 1;
        runConversion();
    };

    const runConversion = () => {
        const val = inputVal.value;
        const from = fromSel.value;
        const to = toSel.value;
        const cat = categorySel.value;

        const res = converter.convert(val, from, to, cat);

        // Format Result
        let displayRes = parseFloat(res.toFixed(6)); // Avoid long decimals
        if (String(displayRes).length > 10) displayRes = res.toExponential(4);

        resultBox.innerText = displayRes;
    };

    categorySel.addEventListener('change', updateUnits);
    fromSel.addEventListener('change', runConversion);
    toSel.addEventListener('change', runConversion);
    inputVal.addEventListener('input', runConversion);

    // Init
    updateUnits();
}


document.addEventListener('DOMContentLoaded', () => {
    updateDisplay();
    initConverter(); // Initialize converter listeners

    // Keypad Logic
    const body = document.querySelector('.calc-body');
    body.addEventListener('click', (event) => {
        const { target } = event;
        if (!target.matches('button')) return;

        if (target.dataset.func) {
            const func = target.dataset.func;
            if (func === 'deg' || func === 'rad') {
                calculator.toggleUnit();
                target.innerText = calculator.unit === 'deg' ? 'Deg' : 'Rad';
            } else {
                calculator.handleScientific(func);
                updateDisplay();
            }
            return;
        }

        if (target.classList.contains('orange')) {
            if (target.dataset.action === 'operator') {
                calculator.handleOperator(target.dataset.op);
                updateDisplay();
                return;
            }
            if (target.dataset.action === 'calculate') {
                calculator.handleOperator('=');
                updateDisplay();
                return;
            }
        }

        if (target.classList.contains('light-gray')) {
            if (target.dataset.action === 'clear') {
                calculator.resetCalculator();
                target.innerText = 'AC';
                updateDisplay();
                return;
            }
            if (target.dataset.action === 'invert') {
                calculator.toggleSign();
                updateDisplay();
                return;
            }
            if (target.dataset.action === 'percent') {
                calculator.percentage();
                updateDisplay();
                return;
            }
        }

        if (target.dataset.action === 'decimal') {
            calculator.inputDecimal(target.innerText);
            updateDisplay();
            return;
        }

        if (target.dataset.num !== undefined) {
            calculator.inputDigit(target.dataset.num);
            const clearBtn = document.querySelector('[data-action="clear"]');
            if (clearBtn) clearBtn.innerText = 'C';
            updateDisplay();
        }
    });

    // Toggles
    const sciBtn = document.getElementById('toggle-scientific');
    const calcContainer = document.getElementById('calculator');

    sciBtn.addEventListener('click', () => {
        calcContainer.classList.toggle('expanded');
        // Toggle text/state
        if (calcContainer.classList.contains('expanded')) {
            sciBtn.innerText = 'Basic';
            sciBtn.style.background = 'rgba(255,255,255,0.3)';
        } else {
            sciBtn.innerText = 'Scientific';
            sciBtn.style.background = '';
        }
    });

    const convBtn = document.getElementById('toggle-converter');
    const modal = document.getElementById('unit-converter');
    const closeBtn = document.getElementById('close-converter');

    convBtn.addEventListener('click', () => {
        modal.classList.add('visible');
    });

    closeBtn.addEventListener('click', () => {
        modal.classList.remove('visible');
    });

    // Close modal on outside click
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.remove('visible');
    });

    // History Callback Integration
    calculator.setHistoryCallback((equation, result) => {
        const entry = { eq: equation, res: result, id: Date.now() };
        history.unshift(entry); // Add to top
        renderHistory();
    });

    const renderHistory = () => {
        const list = document.getElementById('history-list');
        list.innerHTML = '';

        if (history.length === 0) {
            list.innerHTML = '<div class="history-empty">No history yet</div>';
            return;
        }

        history.forEach(item => {
            const el = document.createElement('div');
            el.className = 'history-item';
            el.innerHTML = `
                <div class="history-eq">${item.eq}</div>
                <div class="history-res">= ${item.res}</div>
            `;
            // Click to restore result (optional feature)
            el.addEventListener('click', () => {
                calculator.displayValue = String(item.res);
                calculator.firstOperand = item.res;
                calculator.waitingForSecondOperand = false;
                calculator.operator = null;
                updateDisplay();
            });
            list.appendChild(el);
        });
    };

    // UI Toggles
    const histBtn = document.getElementById('toggle-history');
    const histDrawer = document.getElementById('history-drawer');
    const closeHist = document.getElementById('close-history');
    const clearHist = document.getElementById('clear-history');

    histBtn.addEventListener('click', () => histDrawer.classList.add('open'));
    closeHist.addEventListener('click', () => histDrawer.classList.remove('open'));

    clearHist.addEventListener('click', () => {
        history = [];
        renderHistory();
    });

    const themeBtn = document.getElementById('toggle-theme');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        isDarkTheme = !isDarkTheme;
        themeBtn.innerText = isDarkTheme ? '☀' : '☾';
    });


    // Info/Docs Modal Logic
    const infoBtn = document.getElementById('toggle-info');
    const infoModal = document.getElementById('info-modal');
    const closeInfo = document.getElementById('close-info');

    infoBtn.addEventListener('click', () => infoModal.classList.add('visible'));
    closeInfo.addEventListener('click', () => infoModal.classList.remove('visible'));

    // Tabs Logic
    const tabs = document.querySelectorAll('.tab-btn');
    const contents = document.querySelectorAll('.doc-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Reset
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.add('hidden'));

            // Activate
            tab.classList.add('active');
            const targetId = `doc-${tab.dataset.tab}`;
            document.getElementById(targetId).classList.remove('hidden');
        });
    });

    // Close modal when clicking outside
    infoModal.addEventListener('click', (e) => {
        if (e.target === infoModal) infoModal.classList.remove('visible');
    });
});
