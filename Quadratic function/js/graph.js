// js/graph.js

export function initGraph() {
    const canvas = document.getElementById('graphCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    // DOM Elements
    const sliderA = document.getElementById('slider-a');
    const sliderB = document.getElementById('slider-b');
    const sliderC = document.getElementById('slider-c');

    const valA = document.getElementById('val-a');
    const valB = document.getElementById('val-b');
    const valC = document.getElementById('val-c');

    const dispA = document.getElementById('display-a');
    const dispB = document.getElementById('display-b');
    const dispC = document.getElementById('display-c');
    const dispBSign = document.getElementById('display-b-sign');
    const dispCSign = document.getElementById('display-c-sign');

    const propVertex = document.getElementById('prop-vertex');
    const propAxis = document.getElementById('prop-axis');
    const propYInt = document.getElementById('prop-yint');

    let a = 1, b = 0, c = 0;

    // Graph Settings
    const scale = 25; // pixels per unit
    const originX = canvas.width / 2;
    const originY = canvas.height / 2;

    // Add event listeners to sliders
    [sliderA, sliderB, sliderC].forEach(slider => {
        slider.addEventListener('input', updateGraph);
    });

    // Initial draw
    updateGraph();

    function updateGraph() {
        // Get values
        a = parseFloat(sliderA.value);
        b = parseFloat(sliderB.value);
        c = parseFloat(sliderC.value);

        // Update UI text
        valA.textContent = a;
        valB.textContent = b;
        valC.textContent = c;

        dispA.textContent = a === 1 ? '' : (a === -1 ? '-' : a);

        // Handle signs
        if (b < 0) {
            dispBSign.textContent = '-';
            dispB.textContent = Math.abs(b);
        } else {
            dispBSign.textContent = '+';
            dispB.textContent = b;
        }

        if (c < 0) {
            dispCSign.textContent = '-';
            dispC.textContent = Math.abs(c);
        } else {
            dispCSign.textContent = '+';
            dispC.textContent = c;
        }

        // Mathematical calculations
        const h = a !== 0 ? -b / (2 * a) : 0;
        const k = a * h * h + b * h + c;

        // Format to 2 decimal places if needed
        const formatNum = (num) => Number.isInteger(num) ? num : parseFloat(num.toFixed(2));

        let vertexText = 'Undefined (a=0)';
        let axisText = 'Undefined';
        if (a !== 0) {
            vertexText = `(${formatNum(h)}, ${formatNum(k)})`;
            axisText = `x = ${formatNum(h)}`;
        }

        propVertex.textContent = vertexText;
        propAxis.textContent = axisText;
        propYInt.textContent = `(0, ${c})`;

        // Draw graph
        drawGraph();
    }

    function drawGraph() {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Draw grid and axes
        drawGrid();

        if (a === 0) return; // Not a quadratic function

        // Draw parabola
        ctx.beginPath();
        ctx.strokeStyle = '#ec4899'; // Pink accent
        ctx.lineWidth = 3;

        // Draw curve from left to right
        for (let px = 0; px <= canvas.width; px++) {
            // Convert pixel X to mathematical X
            const mathX = (px - originX) / scale;

            // Calculate mathematical Y: f(x) = ax^2 + bx + c
            const mathY = a * mathX * mathX + b * mathX + c;

            // Convert mathematical Y to pixel Y (inverted because canvas Y goes down)
            const py = originY - (mathY * scale);

            if (px === 0) {
                ctx.moveTo(px, py);
            } else {
                ctx.lineTo(px, py);
            }
        }
        ctx.stroke();

        // Draw vertex point
        const h = -b / (2 * a);
        const k = a * h * h + b * h + c;
        const vertexPx = originX + (h * scale);
        const vertexPy = originY - (k * scale);

        // Fill and stroke Vertex
        ctx.beginPath();
        ctx.arc(vertexPx, vertexPy, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#10b981'; // Success Green
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw axis of symmetry
        ctx.beginPath();
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
        ctx.lineWidth = 1;
        ctx.moveTo(vertexPx, 0);
        ctx.lineTo(vertexPx, canvas.height);
        ctx.stroke();
        ctx.setLineDash([]); // Reset dash for future strokes
    }

    function drawGrid() {
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1;

        // Vertical lines
        for (let x = originX % scale; x <= canvas.width; x += scale) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, canvas.height);
            ctx.stroke();
        }

        // Horizontal lines
        for (let y = originY % scale; y <= canvas.height; y += scale) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(canvas.width, y);
            ctx.stroke();
        }

        // X and Y axes
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
        ctx.lineWidth = 2;

        // X axis
        ctx.beginPath();
        ctx.moveTo(0, originY);
        ctx.lineTo(canvas.width, originY);
        ctx.stroke();

        // Y axis
        ctx.beginPath();
        ctx.moveTo(originX, 0);
        ctx.lineTo(originX, canvas.height);
        ctx.stroke();

        // Axis markings (ticks)
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.font = '10px sans-serif';
        // X axis ticks
        for (let x = originX % scale; x <= canvas.width; x += scale) {
            if (Math.abs(x - originX) > 1) { // avoid 0
                const val = Math.round((x - originX) / scale);
                ctx.fillText(val, x - 3, originY + 15);
            }
        }
        // Y axis ticks
        for (let y = originY % scale; y <= canvas.height; y += scale) {
            if (Math.abs(y - originY) > 1) { // avoid 0
                const val = Math.round(-(y - originY) / scale);
                if (val !== 0) ctx.fillText(val, originX + 5, y + 3);
            }
        }
    }
}
