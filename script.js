// Función para renderizar matemáticas con KaTeX
function renderMath(elementId, latex, displayMode = true) {
    const element = document.getElementById(elementId);
    katex.render(latex, element, {
        displayMode: displayMode,
        throwOnError: false,
        output: 'html'
    });
}

function calcular() {
    // Obtener valores de entrada
    const P0 = parseFloat(document.getElementById('p0').value);
    const t1 = parseFloat(document.getElementById('t1').value);
    const percentage = parseFloat(document.getElementById('percentage').value);
    const t2 = parseFloat(document.getElementById('t2').value);
    
    // Validar entradas
    if (isNaN(P0) || isNaN(t1) || isNaN(percentage) || isNaN(t2)) {
        alert('Por favor, ingresa valores numéricos válidos');
        return;
    }
    
    // Calcular P1 (población después del tiempo t1)
    const P1 = P0 * (1 + percentage / 100);
    
    // Calcular la constante k
    const k = Math.log(P1 / P0) / t1;
    
    // Calcular la población en t2
    const P_t2 = P0 * Math.exp(k * t2);
    
    // Calcular la velocidad de crecimiento en t2
    const velocity_t2 = k * P_t2;
    
    // Mostrar resultados
    document.getElementById('results').style.display = 'block';
    
    // PASO 1: Modelo matemático
    renderMath('edo-model', '\\frac{dP}{dt} = kP', true);
    
    // PASO 2: Separación de variables
    const separationHTML = `
        <div class="math-display">
            $$\\frac{dP}{dt} = kP$$
        </div>
        <p style="text-align: center; margin: 10px 0;">Pasamos $P$ dividiendo:</p>
        <div class="math-display">
            $$\\frac{dP}{P} = k \\, dt$$
        </div>
    `;
    document.getElementById('separation-steps').innerHTML = separationHTML;
    
    // PASO 3: Integración
    const integrationHTML = `
        <div class="math-display">
            $$\\int \\frac{dP}{P} = \\int k \\, dt$$
        </div>
    `;
    document.getElementById('integration-steps').innerHTML = integrationHTML;
    
    // PASO 4: Solución de la integral
    const integrationSolutionHTML = `
        <p>Resolvemos cada integral:</p>
        <div class="math-display">
            $$\\int \\frac{dP}{P} = \\ln|P| + C_1$$
        </div>
        <div class="math-display">
            $$\\int k \\, dt = kt + C_2$$
        </div>
        <p style="text-align: center; margin: 15px 0;">Igualando y combinando constantes ($C = C_2 - C_1$):</p>
        <div class="math-display">
            $$\\ln|P| = kt + C$$
        </div>
    `;
    document.getElementById('integration-solution').innerHTML = integrationSolutionHTML;
    
    // PASO 5: Despejar P(t)
    const solveForPHTML = `
        <p>Aplicamos exponencial a ambos lados:</p>
        <div class="math-display">
            $$e^{\\ln|P|} = e^{kt + C}$$
        </div>
        <div class="math-display">
            $$P = e^{kt + C} = e^C \\cdot e^{kt}$$
        </div>
        <p style="text-align: center; margin: 15px 0;">Como $e^C$ es una constante positiva, la llamamos $A$:</p>
        <div class="math-display">
            $$P(t) = A e^{kt}$$
        </div>
    `;
    document.getElementById('solve-for-p').innerHTML = solveForPHTML;
    
    // PASO 6: Aplicar condición inicial
    renderMath('initial-condition', `P(0) = ${P0}`, false);
    const applyInitialHTML = `
        <div class="math-display">
            $$P(0) = A e^{k \\cdot 0} = A e^0 = A$$
        </div>
        <p style="text-align: center; margin: 15px 0;">Por lo tanto:</p>
        <div class="math-display">
            $$A = ${P0}$$
        </div>
    `;
    document.getElementById('apply-initial').innerHTML = applyInitialHTML;
    
    // PASO 7: Solución general
    renderMath('general-solution', `P(t) = P_0 e^{kt} = ${P0} e^{kt}`, true);
    
    // PASO 8: Determinar k
    const kCalculationHTML = `
        <p>Usamos la segunda condición: cuando $t = ${t1}$ años, la población aumentó ${percentage}%</p>
        <div class="math-display">
            $$P(${t1}) = ${P0} + ${percentage}\\% \\text{ de } ${P0} = ${P0} \\times ${(1 + percentage/100).toFixed(2)} = ${P1.toFixed(2)}$$
        </div>
        <p style="margin: 15px 0;">Sustituimos en la ecuación:</p>
        <div class="math-display">
            $$${P1.toFixed(2)} = ${P0} e^{${t1}k}$$
        </div>
        <p style="text-align: center; margin: 15px 0;">Dividimos entre ${P0}:</p>
        <div class="math-display">
            $$\\frac{${P1.toFixed(2)}}{${P0}} = e^{${t1}k}$$
        </div>
        <div class="math-display">
            $$${(P1/P0).toFixed(4)} = e^{${t1}k}$$
        </div>
        <p style="text-align: center; margin: 15px 0;">Aplicamos logaritmo natural a ambos lados:</p>
        <div class="math-display">
            $$\\ln(${(P1/P0).toFixed(4)}) = \\ln(e^{${t1}k})$$
        </div>
        <div class="math-display">
            $$${Math.log(P1/P0).toFixed(6)} = ${t1}k$$
        </div>
        <p style="text-align: center; margin: 15px 0;">Despejamos $k$:</p>
        <div class="math-display">
            $$k = \\frac{${Math.log(P1/P0).toFixed(6)}}{${t1}} = ${k.toFixed(6)} \\text{ por año}$$
        </div>
    `;
    document.getElementById('k-calculation').innerHTML = kCalculationHTML;
    
    // PASO 9: Ecuación particular
    renderMath('particular-equation', `P(t) = ${P0} e^{${k.toFixed(6)}t}`, true);
    
    // RESPUESTAS
    renderMath('time-target', `t = ${t2}`, false);
    renderMath('time-target2', `t = ${t2}`, false);
    
    // Respuesta a - Cálculo detallado
    const populationCalcHTML = `
        <p style="margin: 10px 0;">Sustituimos $t = ${t2}$ en la ecuación particular:</p>
        <div class="math-display">
            $$P(${t2}) = ${P0} \\cdot e^{${k.toFixed(6)} \\times ${t2}}$$
        </div>
        <div class="math-display">
            $$P(${t2}) = ${P0} \\cdot e^{${(k * t2).toFixed(6)}}$$
        </div>
        <div class="math-display">
            $$P(${t2}) = ${P0} \\times ${Math.exp(k * t2).toFixed(6)}$$
        </div>
    `;
    document.getElementById('population-calculation').innerHTML = populationCalcHTML;
    
    const populationLatex = `P(${t2}) = ${P_t2.toFixed(2)} \\text{ habitantes}`;
    renderMath('population-answer', `\\boxed{${populationLatex}}`, true);
    
    // Respuesta b - Cálculo detallado
    const rateCalcHTML = `
        <div class="math-display">
            $$\\frac{dP}{dt}\\Bigg|_{t=${t2}} = k \\cdot P(${t2})$$
        </div>
        <div class="math-display">
            $$= ${k.toFixed(6)} \\times ${P_t2.toFixed(2)}$$
        </div>
        <div class="math-display">
            $$= ${velocity_t2.toFixed(6)}$$
        </div>
    `;
    document.getElementById('rate-calculation').innerHTML = rateCalcHTML;
    
    const rateLatex = `\\frac{dP}{dt}\\Bigg|_{t=${t2}} = ${velocity_t2.toFixed(2)} \\text{ habitantes/año}`;
    renderMath('rate-answer', `\\boxed{${rateLatex}}`, true);
    
    // Verificación
    const verificationHTML = `
        <div class="math-step">
            <p><strong>Comprobamos que la solución es correcta:</strong></p>
        </div>
        <div class="math-step">
            <p><strong>1.</strong> En $t = 0$:</p>
            <div class="math-display">
                $$P(0) = ${P0} \\cdot e^{0} = ${P0} \\cdot 1 = ${P0} \\text{ habitantes} \\quad ✓$$
            </div>
        </div>
        <div class="math-step">
            <p><strong>2.</strong> En $t = ${t1}$ años:</p>
            <div class="math-display">
                $$P(${t1}) = ${P0} \\cdot e^{${k.toFixed(6)} \\times ${t1}} \\approx ${P1.toFixed(2)} \\text{ habitantes} \\quad ✓$$
            </div>
        </div>
        <div class="math-step">
            <p><strong>3.</strong> Verificamos el aumento porcentual:</p>
            <div class="math-display">
                $$\\frac{P(${t1}) - P(0)}{P(0)} \\times 100\\% = \\frac{${P1.toFixed(2)} - ${P0}}{${P0}} \\times 100\\% \\approx ${percentage.toFixed(2)}\\% \\quad ✓$$
            </div>
        </div>
    `;
    document.getElementById('verification-text').innerHTML = verificationHTML;
    
    // Renderizar todas las fórmulas inline con $...$
    renderMathInDocument();
    
    // Scroll suave a los resultados
    setTimeout(() => {
        document.getElementById('results').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
}

// Función para renderizar todas las fórmulas inline en el documento
function renderMathInDocument() {
    renderMathInElement(document.body, {
        delimiters: [
            {left: "$$", right: "$$", display: true},
            {left: "$", right: "$", display: false}
        ],
        throwOnError: false
    });
}

// Permitir calcular con Enter
document.addEventListener('DOMContentLoaded', function() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => {
        input.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calcular();
            }
        });
    });
});