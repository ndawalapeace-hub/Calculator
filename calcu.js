function live(value) { const live = document.getElementById('Calc').value += value; }

function clearDisplay() { document.getElementById('Calc').value = ''; }

function calculate() {
    try{
        let lit = document.getElementById('Calc').value;

        lit = lit.replace(/×/g, '*');
        lit = lit.replace(/÷/g, '/')
        lit = lit.replace(/\^/g, '**');
        lit = lit.replace(/√(\d+)/g, function(match, number) {
            return 'Math.sqrt(' + number + ')';
        });

        let result = eval(lit);
        document.getElementById('Calc').value = result;
    } 
    
    catch {
        document.getElementById('Calc').value = 'Error';
    }
}


