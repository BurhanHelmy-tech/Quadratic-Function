// js/solver.js

export function initSolver() {
    const solveBtn = document.getElementById('solve-btn');
    if (!solveBtn) return;

    solveBtn.addEventListener('click', handleSolve);
}

function handleSolve() {
    const a = parseFloat(document.getElementById('input-a').value);
    const b = parseFloat(document.getElementById('input-b').value);
    const c = parseFloat(document.getElementById('input-c').value);

    const solverOutput = document.getElementById('solver-output');

    // Step 1: Understand
    const step1 = document.getElementById('solver-step-1');
    step1.innerHTML = `We are given a quadratic equation in the form 𝑓(x) = ax² + bx + c = 0.<br>
                       Here, the coefficients are <strong>a = ${a}</strong>, <strong>b = ${b}</strong>, and <strong>c = ${c}</strong>.<br>
                       Our goal is to find the roots (x-intercepts) where 𝑓(x) = 0.`;

    // Step 3 & 4 Math setup
    const step3 = document.getElementById('solver-step-3');
    const step4 = document.getElementById('solver-step-4');

    if (a === 0) {
        step3.innerHTML = '<p class="error">This is not a quadratic equation because a = 0. We cannot use the quadratic formula.</p>';
        step4.innerHTML = '<p>Please enter a non-zero value for <em>a</em>.</p>';
        solverOutput.classList.remove('hidden');
        return;
    }

    let step3Content = '<p>Substitute the values into the formula:</p>';

    // Format variables to handle negative numbers nicely
    const formatB = b < 0 ? `(${b})` : b;
    const formatA = a < 0 ? `(${a})` : a;
    const formatC = c < 0 ? `(${c})` : c;
    const minusB = -b;
    const twoA = 2 * a;
    const bSquared = b * b;
    const fourAC = 4 * a * c;
    const discriminant = bSquared - fourAC;

    step3Content += `
        <div class="formula-box">
            $$x = \\frac{-${formatB} \\pm \\sqrt{${formatB}^2 - 4${formatA}${formatC}}}{2${formatA}}$$
        </div>
        <p>Simplify the expression under the square root (the discriminant):</p>
        <div class="formula-box">
            $$x = \\frac{${minusB} \\pm \\sqrt{${bSquared} - (${fourAC})}}{${twoA}}$$
            <br>
            $$x = \\frac{${minusB} \\pm \\sqrt{${discriminant}}}{${twoA}}$$
        </div>
    `;

    let step4Content = '';

    if (discriminant > 0) {
        const root1 = (minusB + Math.sqrt(discriminant)) / twoA;
        const root2 = (minusB - Math.sqrt(discriminant)) / twoA;

        step3Content += `
            <p>Since the discriminant (${discriminant}) is positive, there are <strong>two real roots</strong>:</p>
            <div class="formula-box">
                $$x_1 = \\frac{${minusB} + \\sqrt{${discriminant}}}{${twoA}} \\approx ${root1.toFixed(3)}$$
                <br>
                $$x_2 = \\frac{${minusB} - \\sqrt{${discriminant}}}{${twoA}} \\approx ${root2.toFixed(3)}$$
            </div>
        `;
        step4Content = `<p>We found two distinct roots: <br><br> <span class="math-ans">x = ${root1.toFixed(3)}</span> and <span class="math-ans">x = ${root2.toFixed(3)}</span>.</p>
                        <p>Graphically, this means the parabola crosses the x-axis at two separate points.</p>`;
    } else if (discriminant === 0) {
        const root = minusB / twoA;
        step3Content += `
            <p>Since the discriminant is exactly 0, there is <strong>one real root</strong> (a repeated root):</p>
            <div class="formula-box">
                $$x = \\frac{${minusB} \\pm 0}{${twoA}} = ${root.toFixed(3)}$$
            </div>
        `;
        step4Content = `<p>We found one repeated root: <br><br> <span class="math-ans">x = ${root.toFixed(3)}</span>.</p>
                        <p>Graphically, the vertex of the parabola sits exactly on the x-axis.</p>`;
    } else {
        // discriminant < 0
        step3Content += `
            <p>Since the discriminant (${discriminant}) is negative, we cannot take its square root in the real numbers.</p>
            <p>Therefore, there are <strong>no real roots</strong> (the roots are complex numbers, which is beyond the scope of this solver).</p>
        `;
        step4Content = `<p>There are <strong>no real roots</strong>.</p>
                        <p>Graphically, this means the parabola never touches or crosses the x-axis (it "floats" entirely above or below it).</p>`;
    }

    step3.innerHTML = step3Content;
    step4.innerHTML = step4Content;

    // Show output
    solverOutput.classList.remove('hidden');

    // Trigger MathJax re-render for dynamically added math
    if (window.MathJax) {
        MathJax.typesetPromise([solverOutput]).catch((err) => console.log('MathJax error: ', err.message));
    }
}
