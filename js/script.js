let output = document.getElementById('output')
let Buttons = document.querySelectorAll('.btn-calc')
let history = document.getElementById('history')
let Result = false

Buttons.forEach(btn => {
    btn.addEventListener('click', () => {
        if (btn.dataset.num) {
            // number
            if (Result) {
                output.textContent = btn.dataset.num
                Result = false
            } else if (output.textContent === '0') {
                output.textContent = btn.dataset.num
            } else {
                output.textContent += btn.dataset.num
            }
        }
        // action
        else if (btn.dataset.action) {
            let action = btn.dataset.action

            if (action === 'clear') {
                output.textContent = '0'
            } else if (action === 'back') {
                output.textContent = output.textContent.slice(0, -1) || '0'
            } else if (action === '=') {
                try {
                    let result = eval(output.textContent)
                    history.textContent += result + ' '
                    output.textContent = result
                    Result = true
                }
                catch {
                    output.textContent = 'Error'
                    Result = true
                }
            } else {
                output.textContent += action
            }
        }
    })
})

