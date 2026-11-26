const THEME_KEY = "pixoraTheme";

const THEMES = {
    Dark: {
        window: "#353535", titlebar: "#2b2b2b", panel: "#2b2929",
        panelHeader: "#323232", workspace: "#2a2a2a", border: "#232323",
        borderLight: "#4d4d4d", button: "#1d1d1d", buttonHover: "#525252",
        active: "#2d4a63", text: "#d6d6d6", textDim: "#9a9a9a", highlight: "#3b8fc9"
    },
    Light: {
        window: "#e6e6e6", titlebar: "#d0d0d0", panel: "#f2f2f2",
        panelHeader: "#dcdcdc", workspace: "#cfcfcf", border: "#b5b5b5",
        borderLight: "#c8c8c8", button: "#ffffff", buttonHover: "#e0e0e0",
        active: "#bcd7f0", text: "#222222", textDim: "#666666", highlight: "#1f7acb"
    },
    Ocean: {
        window: "#0f2a3d", titlebar: "#0a1f2e", panel: "#12354d",
        panelHeader: "#184563", workspace: "#0c2233", border: "#07151f",
        borderLight: "#2a5f80", button: "#0d2b40", buttonHover: "#1f5c82",
        active: "#1b6f9a", text: "#d4ecf7", textDim: "#7fb0cc", highlight: "#35c4ff"
    },
    Forest: {
        window: "#2b3a2b", titlebar: "#1f2b1f", panel: "#243324",
        panelHeader: "#2e422e", workspace: "#1b261b", border: "#121a12",
        borderLight: "#44614a", button: "#1a261a", buttonHover: "#3f6a45",
        active: "#3a7a47", text: "#dcefd8", textDim: "#92b08f", highlight: "#6fdc6f"
    },
    Sunset: {
        window: "#3a2530", titlebar: "#2a1722", panel: "#43283a",
        panelHeader: "#55304a", workspace: "#2a1822", border: "#1c0f16",
        borderLight: "#7a4560", button: "#2f1a27", buttonHover: "#8a4a5e",
        active: "#b4513f", text: "#ffe6d6", textDim: "#d4a08c", highlight: "#ff9a4d"
    }
};

const THEME_LABELS = {
    window: "Window",
    titlebar: "Title bar",
    panel: "Toolbars & panels",
    panelHeader: "Panel headers",
    workspace: "Canvas background",
    border: "Borders",
    borderLight: "Dividers",
    button: "Buttons",
    buttonHover: "Button hover",
    active: "Selected tool",
    text: "Text",
    textDim: "Dim text",
    highlight: "Highlight"
};

const STORAGE_KEY = "pixelDrawerSave";
const MAX_HISTORY = 50;

const grid = document.getElementById("grid");
const colorPicker = document.getElementById("colorPicker");
const paletteBox = document.getElementById("palette");
const sizeSelect = document.getElementById("sizeSelect");
const gridToggle = document.getElementById("gridToggle");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const toolButtons = document.querySelectorAll("[data-tool]");
const actionButtons = document.querySelectorAll("[data-action]");
const brushSelect = document.getElementById("brushSelect");
const canvasArea = document.querySelector(".canvas-area");
const SHAPE_TOOLS = ["rect", "circle", "triangle"];
const pixelCanvas = document.getElementById("pixelCanvas");
const pixelCtx = pixelCanvas.getContext("2d");
const cellHighlight = document.getElementById("cellHighlight");
const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const themeList = document.getElementById

let size = 16;
let pixels = [];
let tool = "draw";
let isDrawing = false;
let undoStack = [];
let redoStack = [];
let panX = 0;
let panY = 0;
let spaceDown = false;
let isPanning = false;
let lastX = 0;
let lastY = 0;
let cellDev = 1;
let autoFit = true;
let hoverX = null;
let hoverY = null;
let shapeStart = null;
let shapeBase = null;
let previewCells = [];

function blankPixels() {
    return new Array(size * size).fill(null);
}

function buildGrid() {
    pixelCanvas.width = size;
    pixelCanvas.height = size;
}

function renderCell(i) {
    const x = i % size;
    const y = Math.floor(i / size);
    if (pixels[i]) {
        pixelCtx.fillStyle = pixels[i];
        pixelCtx.fillRect(x, y, 1, 1);
    } else {
        pixelCtx.clearRect(x, y, 1, 1);
    }
}

function render() {
    const image = pixelCtx.createImageData(size, size);
    const data = image.data;
    console.log(data, pixels);
    const copy = pixels.map((p, i) => ({ i: i, color: p !== null }));
    console.log(copy);
    for (let i = 0; i < pixels.length; i++) {
        const color = pixels[i];
        if (!color) continue;
        const n = i * 4;
        data[n] = parseInt(color.slice(1, 3), 16);
        data[n + 1] = parseInt(color.slice(3, 5), 16);
        data[n + 2] = parseInt(color.slice(5, 7), 16);
        data[n + 3] = 255;
    }
    pixelCtx.putImageData(image, 0, 0);
}

function save() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ size, pixels }));
    } catch (error) {
        console.error("Could not save:", error);
    }
}

function load() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
        if (data && data.size * data.size === data.pixels.length) {
            size = data.size;
            pixels = data.pixels;
            return;
        }
    } catch (error) {
        console.error("Could not load:", error);
    }
    pixels = blankPixels();
}

function updateHistoryButtons() {
    undoBtn.disabled = undoStack.length === 0;
    redoBtn.disabled = redoStack.length === 0;
}

function pushUndo() {
    undoStack.push(pixels.slice());
    if (undoStack.length > MAX_HISTORY) undoStack.shift();
    redoStack = [];
    updateHistoryButtons();
}

function undo() {
    if (undoStack.length === 0) return;
    redoStack.push(pixels.slice());
    pixels = undoStack.pop();
    render();
    save();
    updateHistoryButtons();
}

function redo() {
    if (redoStack.length === 0) return;
    undoStack.push(pixels.slice());
    pixels = redoStack.pop();
    render();
    save();
    updateHistoryButtons();
}

function setTool(name) {
    tool = name;
    toolButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === name);
    });
}

function setColor(color) {
    colorPicker.value = color;
    if (tool === "erase" || tool === "pick") setTool("draw");
}

function indexFromPoint(x, y) {
    const rect = pixelCanvas.getBoundingClientRect();
    const col = Math.floor(((x - rect.left) / rect.width) * size);
    const row = Math.floor(((y - rect.top) / rect.height) * size);
    if (col < 0 || row < 0 || col >= size || row >= size) return null;
    return row * size + col;
}

function setPixel(i, value) {
    if (pixels[i] === value) return;
    pixels[i] = value;
    renderCell(i);
}

function paintPixel(i) {
    const value = tool === "erase" ? null : colorPicker.value;
    const brush = parseInt(brushSelect.value);
    const row = Math.floor(i / size);
    const col = i % size;

    for (let dr = 0; dr < brush; dr++) {
        for (let dc = 0; dc < brush; dc++) {
            const r = row + dr;
            const c = col + dc;
            if (r >= size || c >= size) continue;
            setPixel(r * size + c, value);
        }
    }
}

function floodFill(start) {
    const target = pixels[start];
    const replacement = colorPicker.value;
    if (target === replacement) return;

    const stack = [start];
    while (stack.length > 0) {
        const i = stack.pop();
        if (pixels[i] !== target) continue;
        pixels[i] = replacement;

        const x = i % size;
        const y = Math.floor(i / size);
        if (x > 0) stack.push(i - 1);
        if (x < size - 1) stack.push(i + 1);
        if (y > 0) stack.push(i - size);
        if (y < size - 1) stack.push(i + size);
    }
}

function linePoints(r0, c0, r1, c1) {
    const points = [];
    const dr = Math.abs(r1 - r0);
    const dc = Math.abs(c1 - c0);
    const sr = r0 < r1 ? 1 : -1;
    const sc = c0 < c1 ? 1 : -1;
    let err = dc - dr;

    while (true) {
        points.push([r0, c0]);
        if (r0 === r1 && c0 === c1) break;
        const e2 = 2 * err;
        if (e2 > -dr) { err -= dr; c0 += sc; }
        if (e2 < dc) { err += dc; r0 += sr; }
    }
    return points;
}

function rectPoints(r0, c0, r1, c1) {
    const top = Math.min(r0, r1);
    const bottom = Math.max(r0, r1);
    const left = Math.min(c0, c1);
    const right = Math.max(c0, c1);
    const points = [];

    for (let c = left; c <= right; c++) {
        points.push([top, c], [bottom, c]);
    }
    for (let r = top; r <= bottom; r++) {
        points.push([r, left], [r, right]);
    }
    return points;
}

function circlePoints(r0, c0, r1, c1) {
    const radius = Math.round(Math.hypot(r1 - r0, c1 - c0));
    const points = [];
    let x = radius;
    let y = 0;
    let err = 1 - radius;

    while (x >= y) {
        points.push(
            [r0 + y, c0 + x], [r0 + x, c0 + y],
            [r0 + x, c0 - y], [r0 + y, c0 - x],
            [r0 - y, c0 - x], [r0 - x, c0 - y],
            [r0 - x, c0 + y], [r0 - y, c0 + x]
        );
        y++;
        if (err < 0) {
            err += 2 * y + 1;
        } else {
            x--;
            err += 2 * (y - x) + 1;
        }
    }
    return points;
}

function trianglePoints(r0, c0, r1, c1) {
    const mid = Math.round((c0 + c1) / 2);
    const left = Math.min(c0, c1);
    const right = Math.max(c0, c1);

    return [
        ...linePoints(r0, mid, r1, left),
        ...linePoints(r0, mid, r1, right),
        ...linePoints(r1, left, r1, right)
    ];
}

function shapePoints(start, end) {
    const r0 = Math.floor(start / size);
    const c0 = start % size;
    const r1 = Math.floor(end / size);
    const c1 = end % size;

    let points = [];
    if (tool === "rect") points = rectPoints(r0, c0, r1, c1);
    if (tool === "circle") points = circlePoints(r0, c0, r1, c1);
    if (tool === "triangle") points = trianglePoints(r0, c0, r1, c1);

    return points
        .filter(([r, c]) => r >= 0 && r < size && c >= 0 && c < size)
        .map(([r, c]) => r * size + c);
}

function drawShape(end) {
    for (const i of previewCells) {
        pixels[i] = shapeBase[i];
        renderCell(i);
    }

    previewCells = shapePoints(shapeStart, end);

    for (const i of previewCells) {
        pixels[i] = colorPicker.value;
        renderCell(i);
    }
}

function transform(mapper) {
    pushUndo();
    const next = blankPixels();
    for (let r = 0; r < size; r++) {
        for (let c = 0; c < size; c++) {
            const [newRow, newCol] = mapper(r, c);
            next[newRow * size + newCol] = pixels[r * size + c];
        }
    }
    pixels = next;
    render();
    save();
}

function shift(dr, dc) {
    transform((r, c) => [(r + dr + size) % size, (c + dc + size) % size]);
}

const actions = {
    rotateRight: () => transform((r, c) => [c, size - 1 - r]),
    rotateLeft: () => transform((r, c) => [size - 1 - c, r]),
    flipH: () => transform((r, c) => [r, size - 1 - c]),
    flipV: () => transform((r, c) => [size - 1 - r, c])
};

grid.addEventListener("pointerdown", (e) => {
    if (spaceDown) return;
    const i = indexFromPoint(e.clientX, e.clientY);
    if (i === null) return;
    e.preventDefault();

    if (tool === "pick") {
        if (pixels[i]) setColor(pixels[i]);
        setTool("draw");
        return;
    }

    pushUndo();

    if (tool === "fill") {
        floodFill(i);
        render();
        save();
        return;
    }

    if (SHAPE_TOOLS.includes(tool)) {
        shapeStart = i;
        shapeBase = pixels.slice();
        previewCells = [];
        drawShape(i);
        return;
    }

    isDrawing = true;
    paintPixel(i);
});

window.addEventListener("pointerup", () => {
    if (shapeStart !== null) {
        shapeStart = null;
        shapeBase = null;
        previewCells = [];
        save();
    }

    if (isDrawing) {
        isDrawing = false;
        save();
    }
});

window.addEventListener("pointercancel", () => {
    shapeStart = null;
    isDrawing = false;
    isPanning = false;
});

toolButtons.forEach((btn) => {
    btn.addEventListener("click", () => setTool(btn.dataset.tool));
});

actionButtons.forEach((btn) => {
    btn.addEventListener("click", () => actions[btn.dataset.action]());
});

undoBtn.addEventListener("click", undo);
redoBtn.addEventListener("click", redo);

clearBtn.addEventListener("click", () => {
    pushUndo();
    pixels = blankPixels();
    render();
    save();
});

gridToggle.addEventListener("change", applyView);

sizeSelect.addEventListener("change", () => {
    const hasDrawing = pixels.some((p) => p !== null);
    if (hasDrawing && !confirm("Changing the size will clear your drawing. Continue?")) {
        sizeSelect.value = size;
        return;
    }
    size = parseInt(sizeSelect.value);
    pixels = blankPixels();
    undoStack = [];
    redoStack = [];
    buildGrid();
    render();
    resetView();
    save();
    updateHistoryButtons();
});

saveBtn.addEventListener("click", () => {
    const scale = Math.max(1, Math.floor(640 / size));
    const canvas = document.createElement("canvas");
    canvas.width = size * scale;
    canvas.height = size * scale;
    const ctx = canvas.getContext("2d");

    pixels.forEach((color, i) => {
        if (!color) return;
        const x = (i % size) * scale;
        const y = Math.floor(i / size) * scale;
        ctx.fillStyle = color;
        ctx.fillRect(x, y, scale, scale);
    });

    const link = document.createElement("a");
    link.download = "pixel-art.png";
    link.href = canvas.toDataURL("image/png");
    link.click();
});

document.addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT") return;
    if (!settingsModal.hidden) {
        if (e.key === "Escape") closeSettings();
        return;
    }

    const key = e.key.toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;

    if (e.code === "Space") {
        e.preventDefault();
        spaceDown = true;
        canvasArea.classList.add("panning");
    }

    if (e.key === "ArrowUp") { e.preventDefault(); shift(-1, 0); }
    if (e.key === "ArrowDown") { e.preventDefault(); shift(1, 0); }
    if (e.key === "ArrowLeft") { e.preventDefault(); shift(0, -1); }
    if (e.key === "ArrowRight") { e.preventDefault(); shift(0, 1); }

    if (ctrl && key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
    } else if (ctrl && key === "y") {
        e.preventDefault();
        redo();
    } else if (!ctrl) {
        if (key === "d") setTool("draw");
        if (key === "e") setTool("erase");
        if (key === "f") setTool("fill");
        if (key === "p") setTool("pick");
        if (key === "r") setTool("rect");
        if (key === "c") setTool("circle");
        if (key === "t") setTool("triangle");
        if (key === "0") resetView();
    }
});

function fitCellDev() {
    const dpr = window.devicePixelRatio || 1;
    const style = getComputedStyle(canvasArea);
    const availW = canvasArea.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    const availH = canvasArea.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const narrow = window.matchMedia("(max-width: 760px)").matches;
    const limits = [availW, 640];
    if (!narrow) limits.push(availH);
    const avail = Math.max(1, Math.min(...limits));
    return Math.max(1, Math.floor((avail * dpr) / size));
}

function minCellDev() {
    return Math.max(1, Math.floor(fitCellDev() / 4));
}

function maxCellDev() {
    const dpr = window.devicePixelRatio || 1;
    return Math.max(fitCellDev(), Math.floor((8192 * dpr) / size));
}

function applyView() {
    const dpr = window.devicePixelRatio || 1;
    const cellCss = cellDev / dpr;
    const fullCss = size * cellCss;
    const offsetX = Math.round(panX * dpr) / dpr;
    const offsetY = Math.round(panY * dpr) / dpr;
    const lineCss = 1 / dpr;
    const outlineCss = (cellDev >= 8 ? 2 : 1) / dpr;

    grid.style.width = `${fullCss}px`;
    grid.style.height = `${fullCss}px`;
    grid.style.transform = `translate(${offsetX}px, ${offsetY}px)`;
    grid.style.setProperty("--cell", `${cellCss}px`);
    grid.style.setProperty("--line", `${lineCss}px`);
    grid.style.setProperty("--hl", `${outlineCss}px`);
    grid.classList.toggle("lines", gridToggle.checked && cellDev >= 4);
    refreshHighlight();
}

function resetView() {
    panX = 0;
    panY = 0;
    autoFit = true;
    cellDev = fitCellDev();
    applyView();
}

function refreshHighlight() {
    if (hoverX === null) {
        showHighlight(null);
        return;
    }
    showHighlight(indexFromPoint(hoverX, hoverY));
}

function showHighlight(i) {
    if (i === null) {
        cellHighlight.style.display = "none";
        return;
    }
    const dpr = window.devicePixelRatio || 1;
    const cellCss = cellDev / dpr;
    const row = Math.floor(i / size);
    const col = i % size;
    cellHighlight.style.display = "block";
    cellHighlight.style.width = `${cellCss}px`;
    cellHighlight.style.height = `${cellCss}px`;
    cellHighlight.style.left = `${col * cellCss}px`;
    cellHighlight.style.top = `${row * cellCss}px`;
}

canvasArea.addEventListener("wheel", (e) => {
    e.preventDefault();
    autoFit = false;
    if (e.deltaY < 0) {
        cellDev = Math.min(maxCellDev(), Math.max(cellDev + 1, Math.round(cellDev * 1.15)));
    } else {
        cellDev = Math.max(minCellDev(), Math.min(cellDev - 1, Math.round(cellDev / 1.15)));
    }
    applyView();
}, { passive: false });

canvasArea.addEventListener("pointerdown", (e) => {
    if (!spaceDown) return;
    e.preventDefault();
    isPanning = true;
    lastX = e.clientX;
    lastY = e.clientY;
});

grid.addEventListener("pointermove", (e) => {
    hoverX = e.clientX;
    hoverY = e.clientY;
    const i = indexFromPoint(e.clientX, e.clientY);
    showHighlight(i);
    if (i === null) return;

    if (shapeStart !== null) {
        drawShape(i);
        return;
    }

    if (isDrawing) paintPixel(i);
});

grid.addEventListener("pointerleave", () => {
    hoverX = null;
    hoverY = null;
    showHighlight(null);
});

window.addEventListener("resize", () => {
    if (autoFit) cellDev = fitCellDev();
    applyView();
});

window.addEventListener("pointermove", (e) => {
    if (!isPanning) return;
    panX += e.clientX - lastX;
    panY += e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    applyView();
});

window.addEventListener("pointerup", () => {
    isPanning = false;
});

document.addEventListener("keyup", (e) => {
    if (e.code === "Space") {
        e.preventDefault();
        spaceDown = false;
        canvasArea.classList.remove("panning");
    }
});

function openSettings() {
    settingsModal.hidden = false;
}

function closeSettings() {
    settingsModal.hidden = true;
}

settingsBtn.addEventListener("click", openSettings);
closeSettingsBtn.addEventListener("click", closeSettings);

settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) closeSettings();
});

PALETTE.forEach((color) => {
    const swatch = document.createElement("button");
    swatch.classList.add("swatch");
    swatch.style.background = color;
    swatch.title = color;
    swatch.addEventListener("click", () => setColor(color));
    paletteBox.appendChild(swatch);
});

load();
sizeSelect.value = size;
buildGrid();
render();
resetView();
updateHistoryButtons();