document.addEventListener('DOMContentLoaded', function () {
    const display = document.getElementById('display');
    const buttons = document.querySelectorAll('.buttons .btn');
    const equalsBtn = document.getElementById('equals');
    const clearBtn = document.getElementById('clear');

    // Append values for buttons that have a data-value attribute
    buttons.forEach(btn => {
        const val = btn.getAttribute('data-value');
        if (val !== null) {
            btn.addEventListener('click', () => {
                display.value += val;
            });
        }
    });

    // Clear display
    if (clearBtn) {
        clearBtn.addEventListener('click', () => {
            display.value = '';
        });
    }

    // Evaluate expression when '=' clicked
    if (equalsBtn) {
        equalsBtn.addEventListener('click', () => {
            const expr = (display.value || '').trim();
            // Basic validation: only allow digits, operators, parentheses, decimals and spaces
            if (!/^[0-9+\-*/().\s]+$/.test(expr) || expr === '') {
                display.value = 'Error';
                return;
            }

            try {
                // Use Function to evaluate in a safer scope than direct eval
                const result = Function('\"use strict\"; return (' + expr + ')')();
                display.value = result;
            } catch (e) {
                display.value = 'Error';
            }
        });
    }
});