const code128B = {
    ' ': [2,1,2,2,2,2], '!': [2,2,2,1,2,2], '"': [2,2,2,2,2,1], '#': [1,2,1,2,2,3],
    '$': [1,2,1,3,2,2], '%': [1,3,1,2,2,2], '&': [1,2,2,2,1,3], "'": [1,2,2,3,1,2],
    '(': [1,3,2,2,1,2], ')': [2,2,1,2,1,3], '*': [2,2,1,3,1,2], '+': [2,3,1,2,1,2],
    ',': [1,1,2,2,3,2], '-': [1,2,2,1,3,2], '.': [1,2,2,2,3,1], '/': [1,1,3,2,2,2],
    '0': [1,2,3,1,2,2], '1': [1,2,3,2,2,1], '2': [2,2,3,2,1,1], '3': [2,2,1,1,3,2],
    '4': [2,2,1,2,3,1], '5': [2,1,3,2,1,2], '6': [2,2,3,1,1,2], '7': [3,1,2,1,3,1],
    '8': [3,1,1,2,2,2], '9': [3,2,1,1,2,2], ':': [3,2,1,2,2,1], ';': [3,1,2,2,1,2],
    '<': [3,2,2,1,1,2], '=': [3,2,2,2,1,1], '>': [2,1,2,1,2,3], '?': [2,1,2,3,2,1],
    '@': [2,3,2,1,2,1], 'A': [1,1,1,3,2,3], 'B': [1,3,1,1,2,3], 'C': [1,3,1,3,2,1],
    'D': [1,1,2,3,1,3], 'E': [1,3,2,1,1,3], 'F': [1,3,2,3,1,1], 'G': [2,1,1,3,1,3],
    'H': [2,3,1,1,1,3], 'I': [2,3,1,3,1,1], 'J': [1,1,2,1,3,3], 'K': [1,1,2,3,3,1],
    'L': [1,3,2,1,3,1], 'M': [1,1,1,1,2,3], 'N': [1,1,1,3,2,1], 'O': [1,3,1,1,2,1],
    'P': [3,3,1,1,2,1], 'Q': [3,1,3,1,2,1], 'R': [2,1,1,1,3,3], 'S': [2,1,1,3,3,1],
    'T': [2,3,1,1,3,1], 'U': [2,1,3,1,1,3], 'V': [2,1,3,3,1,1], 'W': [2,1,3,1,3,1],
    'X': [3,1,1,1,2,3], 'Y': [3,1,1,3,2,1], 'Z': [3,3,1,1,2,1], '[': [3,1,2,1,1,3],
    '\\': [3,1,2,3,1,1], ']': [3,3,2,1,1,1], '^': [3,1,4,1,1,1], '_': [2,2,1,4,1,1],
    'a': [1,1,3,2,2,2], 'b': [1,2,3,1,2,2], 'c': [1,2,3,2,2,1], 'd': [2,2,3,2,1,1],
    'e': [2,2,1,1,3,2], 'f': [2,2,1,2,3,1], 'g': [2,1,3,2,1,2], 'h': [2,2,3,1,1,2],
    'i': [3,1,2,1,3,1], 'j': [3,1,1,2,2,2], 'k': [3,2,1,1,2,2], 'l': [3,2,1,2,2,1],
    'm': [3,1,2,2,1,2], 'n': [3,2,2,1,1,2], 'o': [3,2,2,2,1,1], 'p': [2,1,2,1,2,3],
    'q': [2,1,2,3,2,1], 'r': [2,3,2,1,2,1], 's': [1,1,1,3,2,3], 't': [1,3,1,1,2,3],
    'u': [1,3,1,3,2,1], 'v': [1,1,2,3,1,3], 'w': [1,3,2,1,1,3], 'x': [1,3,2,3,1,1],
    'y': [2,1,1,3,1,3], 'z': [2,3,1,1,1,3], '{': [2,3,1,3,1,1], '|': [1,1,2,1,3,3],
    '}': [1,1,2,3,3,1], '~': [1,3,2,1,3,1]
};

const START_CODE_B = [2,1,1,2,1,4];
const STOP_CODE = [2,3,3,1,1,1,2];
const CHAR_ORDER = " !\"#$%&'()*+,-./0123456789:;<=>?@ABCDEFGHIJKLMNOPQRSTUVWXYZ[\\]^_`abcdefghijklmnopqrstuvwxyz{|}~";

function generateBarcode() {
    const textInput = document.getElementById('textInput');
    const text = textInput.value;
    const barcodeDiv = document.getElementById('barcode');
    const barcodeTextDiv = document.getElementById('barcodeText');
    const errorDiv = document.getElementById('errorMessage');
    const downloadBtn = document.getElementById('downloardBtn');

    barcodeDiv.innerHTML = '';
    barcodeTextDiv.textContent = '';
    errorDiv.textContent = '';
    if(downloadBtn) downloadBtn.style.display = 'none';

    if (!text.trim()) {
        errorDiv.textContent = 'Please enter some text!';
        return;
    }

    try {
        const canvas = createSimpleBarcode(text);
        barcodeDiv.appendChild(canvas);
        barcodeTextDiv.textContent = text;
        if(downloadBtn) downloadBtn.style.display = 'inline-block';
    } catch (e) {
        errorDiv.textContent = 'Error: ' + e.message;
    }
}

function createSimpleBarcode(text) {
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const barWidth = 2;
    const barHeight = 80;

    let checksum = 104;
    for (let i = 0; i < text.length; i++) {
        const charIndex = CHAR_ORDER.indexOf(text[i]);
        if (charIndex === -1) throw new Error("Unsupported character: " + text[i]);
        checksum += charIndex * (i + 1);
    }
    const checksumIndex = checksum % 103;
    const checksumPattern = code128B[CHAR_ORDER[checksumIndex]];

    const totalUnits = (text.length + 3) * 11 + 2; 
    canvas.width = (totalUnits * barWidth) + 40; 
    canvas.height = barHeight + 20;

    ctx.fillStyle = 'white';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let currentX = 20; // Start offset
    ctx.fillStyle = 'black';

    const drawPattern = (pattern) => {
        pattern.forEach((widthMultiplier, index) => {
            const width = widthMultiplier * barWidth;
            if (index % 2 === 0) {
                ctx.fillRect(currentX, 10, width, barHeight);
            }
            currentX += width; // Move pointer forward
        });
    };


    drawPattern(START_CODE_B);
    for (let char of text) {
        drawPattern(code128B[char]);
    }
    drawPattern(checksumPattern);
    drawPattern(STOP_CODE);

    return canvas;
}

function downloadBarcode() {
    const canvas = document.querySelector('#barcode canvas');
    if (canvas) {
        const link = document.createElement('a');
        link.download = `barcode_${Date.now()}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
    }
}

document.getElementById('textInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') generateBarcode();
});