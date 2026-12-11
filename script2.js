const PALETTE = [
    "#000000", "#ffffff", "#7f7f7f", "#c3c3c3",
    "#ff0055", "#ff6a00", "#ffd800", "#4cff00",
    "#00c853", "#00e5ff", "#0066ff", "#6a00ff",
    "#b200ff", "#ff66c4", "#8b5a2b", "#ffc8a2"
];

const STORAGE_KEY = "pixelDrawerSave";
const RECENT_KEY = "pixoraRecent";
const KEYS_KEY = "pixoraKeys";
const THEME_KEY = "pixoraTheme";
const MAX_HISTORY = 50;
const MAX_HISTORY_BIG = 15;
const BIG_SIZE = 256;
const MAX_RECENT = 8;
const SAVE_DELAY = 400;

const DEFAULT_KEYS = {
    draw: "d",
    erase: "e",
    fill: "f",
    pick: "p",
    rect: "r",
    circle: "c",
    triangle: "t",
    select: "s",
    line: "l",
    fillrect: "w",
    fillcircle: "o",
    replace: "x",
    shade: "h",
    resetView: "0"
};

const KEY_LABELS = {
    draw: "Draw",
    erase: "Erase",
    fill: "Fill",
    pick: "Pick color",
    rect: "Square outline",
    circle: "Circle outline",
    triangle: "Triangle outline",
    select: "Select & move",
    line: "Line",
    fillrect: "Filled square",
    fillcircle: "Filled circle",
    replace: "Replace color",
    shade: "Shade (hold Shift to darken)",
    resetView: "Reset view"
};

const THEMES = {
    Dark: {
        window: "#353535", titlebar: "#2b2b2b", panel: "#2b2929",
        panelHeader: "#323232", workspace: "#2a2a2a", border: "#232323",
        borderLight: "#4d4d4d", button: "#1d1d1d", buttonHover: "#525252",
        buttonPressed: "#383636",
        active: "#2d4a63", text: "#d6d6d6", textDim: "#9a9a9a", highlight: "#3b8fc9"
    },
    Light: {
        window: "#e6e6e6", titlebar: "#d0d0d0", panel: "#f2f2f2",
        panelHeader: "#dcdcdc", workspace: "#cfcfcf", border: "#b5b5b5",
        borderLight: "#c8c8c8", button: "#ffffff", buttonHover: "#e0e0e0",
        buttonPressed: "#c8c8c8",
        active: "#bcd7f0", text: "#222222", textDim: "#666666", highlight: "#1f7acb"
    },
    Ocean: {
        window: "#0f2a3d", titlebar: "#0a1f2e", panel: "#12354d",
        panelHeader: "#184563", workspace: "#0c2233", border: "#07151f",
        borderLight: "#2a5f80", button: "#0d2b40", buttonHover: "#1f5c82",
        buttonPressed: "#16445f",
        active: "#1b6f9a", text: "#d4ecf7", textDim: "#7fb0cc", highlight: "#35c4ff"
    },
    Forest: {
        window: "#2b3a2b", titlebar: "#1f2b1f", panel: "#243324",
        panelHeader: "#2e422e", workspace: "#1b261b", border: "#121a12",
        borderLight: "#44614a", button: "#1a261a", buttonHover: "#3f6a45",
        buttonPressed: "#2d4d32",
        active: "#3a7a47", text: "#dcefd8", textDim: "#92b08f", highlight: "#6fdc6f"
    },
    Sunset: {
        window: "#3a2530", titlebar: "#2a1722", panel: "#43283a",
        panelHeader: "#55304a", workspace: "#2a1822", border: "#1c0f16",
        borderLight: "#7a4560", button: "#2f1a27", buttonHover: "#8a4a5e",
        buttonPressed: "#5e3342",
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
    buttonPressed: "Button pressed",
    active: "Selected tool",
    text: "Text",
    textDim: "Dim text",
    highlight: "Highlight"
};

const grid = document.getElementById("grid");
const colorPicker = document.getElementById("colorPicker");
const paletteBox = document.getElementById("palette");
const recentBox = document.getElementById("recent");
const sizeSelect = document.getElementById("sizeSelect");
const gridToggle = document.getElementById("gridToggle");
const undoBtn = document.getElementById("undoBtn");
const redoBtn = document.getElementById("redoBtn");
const clearBtn = document.getElementById("clearBtn");
const saveBtn = document.getElementById("saveBtn");
const toolButtons = document.querySelectorAll("[data-tool]");
const actionButtons = document.querySelectorAll("[data-action]");
const brushSelect = document.getElementById("brushSelect");
const mirrorSelect = document.getElementById("mirrorSelect");
const canvasArea = document.querySelector(".canvas-area");
const SHAPE_TOOLS = ["rect", "circle", "triangle", "line", "fillrect", "fillcircle"];
const pixelCanvas = document.getElementById("pixelCanvas");
const pixelCtx = pixelCanvas.getContext("2d");
const cellHighlight = document.getElementById("cellHighlight");
const settingsBtn = document.getElementById("settingsBtn");
const settingsModal = document.getElementById("settingsModal");
const closeSettingsBtn = document.getElementById("closeSettingsBtn");
const selectionBox = document.getElementById("selectionBox");
const keybindList = document.getElementById("keybindList");
const resetKeysBtn = document.getElementById("resetKeysBtn");
const themeList = document.getElementById("themeList");
const themeColors = document.getElementById("themeColors");
const resetThemeBtn = document.getElementById("resetThemeBtn");
const subModals = document.querySelectorAll(".modal.sub");
const openButtons = document.querySelectorAll("[data-open]");
const saveFileBtn = document.getElementById("saveFileBtn");
const openFileBtn = document.getElementById("openFileBtn");
const fileInput = document.getElementById("fileInput");
const importBtn = document.getElementById("importBtn");
const imageInput = document.getElementById("imageInput");
const frameStrip = document.getElementById("frameStrip");
const addFrameBtn = document.getElementById("addFrameBtn");
const dupFrameBtn = document.getElementById("dupFrameBtn");
const delFrameBtn = document.getElementById("delFrameBtn");
const delAllFramesBtn = document.getElementById("delAllFramesBtn");
const fpsSelect = document.getElementById("fpsSelect");
const gifBtn = document.getElementById("gifBtn");
const toast = document.getElementById("toast");
const pngScaleSelect = document.getElementById("pngScale");
const playBtn = document.getElementById("playBtn");
const pixelInfo = document.getElementById("pixelInfo");
const opacitySlider = document.getElementById("opacitySlider");
const opacityValue = document.getElementById("opacityValue");
const zoomValue = document.getElementById("zoomValue");
const zoomInBtn = document.getElementById("zoomInBtn");
const zoomOutBtn = document.getElementById("zoomOutBtn");
const zoomFitBtn = document.getElementById("zoomFitBtn");
const colorCache = new Map();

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
let selection = null;
let selDrag = null;
let clipboard = null;
let floatBase = null;
let floatContent = null;
let recentColors = [];
let keybinds = { ...DEFAULT_KEYS };
let rebinding = null;
let theme = { ...THEMES.Dark };
let frames = [];
let currentFrame = 0;
let thumbCanvases = [];
let lastCell = null;
let shadeDirection = 1;
let shadeTouched = new Set();
let saveTimer = null;
let toastTimer = null;
let playing = false;
let playTimer = null;
let playIndex = 0;

function showToast(message) {
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        toast.hidden = true;
    }, 4000);
}

function colorBytes(color) {
    let rgb = colorCache.get(color);
    if (!rgb) {
        rgb = [
            parseInt(color.slice(1, 3), 16),
            parseInt(color.slice(3, 5), 16),
            parseInt(color.slice(5, 7), 16),
            color.length === 9 ? parseInt(color.slice(7, 9), 16) : 255
        ];
        colorCache.set(color, rgb);
    }
    return rgb;
}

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
    pixelCtx.clearRect(x, y, 1, 1);
    if (pixels[i]) {
        pixelCtx.fillStyle = pixels[i];
        pixelCtx.fillRect(x, y, 1, 1);
    }
}

function render(source = pixels) {
    const image = pixelCtx.createImageData(size, size);
    const data = image.data;
    for (let i = 0; i < source.length; i++) {
        const color = source[i];
        if (!color) continue;
        const n = i * 4;
        const rgb = colorBytes(color);
        data[n] = rgb[0];
        data[n + 1] = rgb[1];
        data[n + 2] = rgb[2];
        data[n + 3] = rgb[3];
    }
    pixelCtx.putImageData(image, 0, 0);
}

function save() {
    frames[currentFrame] = pixels;
    updateThumb();
    clearTimeout(saveTimer);
    saveTimer = setTimeout(storeNow, SAVE_DELAY);
}

function storeNow() {
    clearTimeout(saveTimer);
    frames[currentFrame] = pixels;
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ size, frames, current: currentFrame }));
    } catch (error) {
        console.error("Could not save:", error);
        showToast("Could not auto-save. The drawing may be too big for the browser. Use Save file.");
    }
}

function validData(data) {
    const sizes = [...sizeSelect.options].map((option) => parseInt(option.value));
    return data && sizes.includes(data.size) &&
        Array.isArray(data.frames) &&
        data.frames.length > 0 &&
        data.frames.every((f) => Array.isArray(f) &&
            f.length === data.size * data.size &&
            f.every(isValidColor));
}

function load() {
    try {
        const data = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (validData(data)) {
            size = data.size;
            frames = data.frames;
            currentFrame = clamp(Number.isInteger(data.current) ? data.current : 0, 0, frames.length - 1);
            pixels = frames[currentFrame];
            return;
        }

        if (data && validData({ size: data.size, frames: [data.pixels] })) {
            size = data.size;
            pixels = data.pixels;
            frames = [pixels];
            currentFrame = 0;
            return;
        }
    } catch (error) {
        console.error("Could not load:", error);
    }
    pixels = blankPixels();
    frames = [pixels];
    currentFrame = 0;
}

function saveRecent() {
    try {
        localStorage.setItem(RECENT_KEY, JSON.stringify(recentColors));
    } catch (error) {
        console.error("Could not save recent colors:", error);
    }
}

function loadRecent() {
    try {
        const data = JSON.parse(localStorage.getItem(RECENT_KEY));
        if (Array.isArray(data)) {
            recentColors = data.filter((c) => typeof c === "string").slice(0, MAX_RECENT);
        }
    } catch (error) {
        console.error("Could not load recent colors:", error);
    }
}

function saveKeybinds() {
    try {
        localStorage.setItem(KEYS_KEY, JSON.stringify(keybinds));
    } catch (error) {
        console.error("Could not save keybinds:", error);
    }
}

function loadKeybinds() {
    try {
        const data = JSON.parse(localStorage.getItem(KEYS_KEY));
        if (!data) return;
        for (const name in DEFAULT_KEYS) {
            if (typeof data[name] === "string" && data[name].length === 1) {
                keybinds[name] = data[name];
            }
        }
    } catch (error) {
        console.error("Could not load keybinds:", error);
    }
}

function cssName(key) {
    return "--" + key.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase());
}

function isLight(hex) {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return (r * 299 + g * 587 + b * 114) / 1000 > 140;
}

function applyTheme() {
    const root = document.documentElement;
    for (const key in theme) {
        root.style.setProperty(cssName(key), theme[key]);
    }
    root.style.colorScheme = isLight(theme.window) ? "light" : "dark";
}

function saveTheme() {
    try {
        localStorage.setItem(THEME_KEY, JSON.stringify(theme));
    } catch (error) {
        console.error("Could not save theme:", error);
    }
}

function loadTheme() {
    try {
        const data = JSON.parse(localStorage.getItem(THEME_KEY));
        if (!data) return;
        for (const key in THEMES.Dark) {
            if (/^#[0-9a-f]{6}$/i.test(data[key])) theme[key] = data[key];
        }
    } catch (error) {
        console.error("Could not load theme:", error);
    }
}

function renderThemeUI() {
    themeList.innerHTML = "";
    for (const name in THEMES) {
        const btn = document.createElement("button");
        btn.textContent = name;
        btn.addEventListener("click", () => {
            theme = { ...THEMES[name] };
            applyTheme();
            saveTheme();
            renderThemeUI();
        });
        themeList.appendChild(btn);
    }

    themeColors.innerHTML = "";
    for (const key in THEME_LABELS) {
        const row = document.createElement("label");
        row.classList.add("row");

        const text = document.createElement("span");
        text.textContent = THEME_LABELS[key];

        const input = document.createElement("input");
        input.type = "color";
        input.classList.add("theme-color");
        input.value = theme[key];
        input.addEventListener("input", () => {
            theme[key] = input.value;
            applyTheme();
        });
        input.addEventListener("change", saveTheme);

        row.append(text, input);
        themeColors.appendChild(row);
    }
}

function addRecent(color) {
    recentColors = recentColors.filter((c) => c !== color);
    recentColors.unshift(color);
    if (recentColors.length > MAX_RECENT) recentColors.pop();
    renderRecent();
    saveRecent();
}

function renderRecent() {
    recentBox.innerHTML = "";
    recentColors.forEach((color) => {
        const swatch = document.createElement("button");
        swatch.classList.add("swatch");
        swatch.style.background = color;
        swatch.title = color;
        swatch.addEventListener("click", () => setColor(color));
        recentBox.appendChild(swatch);
    });
}

function updateToolTitles() {
    toolButtons.forEach((btn) => {
        const name = btn.dataset.tool;
        btn.title = `${KEY_LABELS[name]} (${keybinds[name].toUpperCase()})`;
    });
}

function renderKeybinds() {
    keybindList.innerHTML = "";
    for (const name in KEY_LABELS) {
        const row = document.createElement("div");
        row.classList.add("row");

        const label = document.createElement("span");
        label.textContent = KEY_LABELS[name];

        const btn = document.createElement("button");
        btn.classList.add("keybind-btn");
        btn.textContent = rebinding === name ? "Press a key..." : keybinds[name].toUpperCase();
        btn.addEventListener("click", () => {
            rebinding = name;
            renderKeybinds();
        });

        row.append(label, btn);
        keybindList.appendChild(row);
    }
}

function captureKey(e) {
    e.preventDefault();

    if (e.key === "Escape") {
        rebinding = null;
        renderKeybinds();
        return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key.length !== 1 || e.key === " ") return;

    const key = e.key.toLowerCase();
    for (const name in keybinds) {
        if (name !== rebinding && keybinds[name] === key) {
            keybinds[name] = keybinds[rebinding];
        }
    }
    keybinds[rebinding] = key;
    rebinding = null;
    saveKeybinds();
    renderKeybinds();
    updateToolTitles();
}

function updateHistoryButtons() {
    undoBtn.disabled = undoStack.length === 0;
    redoBtn.disabled = redoStack.length === 0;
}

function pushUndo() {
    undoStack.push(pixels.slice());
    const limit = size >= BIG_SIZE ? MAX_HISTORY_BIG : MAX_HISTORY;
    while (undoStack.length > limit) undoStack.shift();
    redoStack = [];
    updateHistoryButtons();
}

function undo() {
    if (undoStack.length === 0) return;
    redoStack.push(pixels.slice());
    pixels = undoStack.pop();
    clearSelection();
    render();
    save();
    updateHistoryButtons();
}

function redo() {
    if (redoStack.length === 0) return;
    undoStack.push(pixels.slice());
    pixels = redoStack.pop();
    clearSelection();
    render();
    save();
    updateHistoryButtons();
}

function setTool(name) {
    tool = name;
    if (name !== "select") clearSelection();
    toolButtons.forEach((btn) => {
        btn.classList.toggle("active", btn.dataset.tool === name);
    });
}

function setColor(color) {
    colorPicker.value = color;
    if (tool === "erase" || tool === "pick") setTool("draw");
}

function updateOpacityLabel() {
    opacityValue.textContent = opacitySlider.value + "%";
}

function setOpacity(percent) {
    opacitySlider.value = percent;
    updateOpacityLabel();
}

function currentColor() {
    const alpha = Math.round((parseInt(opacitySlider.value) / 100) * 255);
    if (alpha >= 255) return colorPicker.value;
    return colorPicker.value + toHex(alpha);
}

function pickColor(color) {
    colorPicker.value = color.slice(0, 7);
    setOpacity(color.length === 9 ? Math.round((parseInt(color.slice(7, 9), 16) / 255) * 100) : 100);
}

function indexFromPoint(x, y) {
    const rect = pixelCanvas.getBoundingClientRect();
    const col = Math.floor(((x - rect.left) / rect.width) * size);
    const row = Math.floor(((y - rect.top) / rect.height) * size);
    if (col < 0 || row < 0 || col >= size || row >= size) return null;
    return row * size + col;
}

function mirrorIndexes(i) {
    const r = Math.floor(i / size);
    const c = i % size;
    const mode = mirrorSelect.value;
    const horizontal = mode === "h" || mode === "both";
    const vertical = mode === "v" || mode === "both";
    const list = [i];

    if (horizontal) list.push(r * size + (size - 1 - c));
    if (vertical) list.push((size - 1 - r) * size + c);
    if (horizontal && vertical) list.push((size - 1 - r) * size + (size - 1 - c));

    return list;
}

function setPixel(i, value) {
    if (pixels[i] === value) return;
    pixels[i] = value;
    renderCell(i);
}

function paintPixel(i) {
    const value = tool === "erase" ? null : currentColor();
    const brush = parseInt(brushSelect.value);
    const row = Math.floor(i / size);
    const col = i % size;

    for (let dr = 0; dr < brush; dr++) {
        for (let dc = 0; dc < brush; dc++) {
            const r = row + dr;
            const c = col + dc;
            if (r >= size || c >= size) continue;
            for (const j of mirrorIndexes(r * size + c)) {
                if (tool === "shade") shadePixel(j);
                else setPixel(j, value);
            }
        }
    }
}

function paintStroke(i) {
    if (lastCell === null) {
        paintPixel(i);
    } else if (lastCell !== i) {
        const r0 = Math.floor(lastCell / size);
        const c0 = lastCell % size;
        const r1 = Math.floor(i / size);
        const c1 = i % size;
        for (const [r, c] of linePoints(r0, c0, r1, c1)) {
            paintPixel(r * size + c);
        }
    }
    lastCell = i;
}

function floodFill(start) {
    const target = pixels[start];
    const replacement = currentColor();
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

function shadeColor(hex, amount) {
    const rgb = colorBytes(hex);
    return "#" + rgb.slice(0, 3).map((v) => toHex(clamp(v + amount, 0, 255))).join("") + hex.slice(7);
}

function shadePixel(i) {
    if (!pixels[i] || shadeTouched.has(i)) return;
    shadeTouched.add(i);
    setPixel(i, shadeColor(pixels[i], shadeDirection * 24));
}

function replaceColor(start) {
    const target = pixels[start];
    const replacement = currentColor();
    if (target === replacement) return;

    for (let i = 0; i < pixels.length; i++) {
        if (pixels[i] === target) pixels[i] = replacement;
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

function filledRectPoints(r0, c0, r1, c1) {
    const points = [];
    for (let r = Math.min(r0, r1); r <= Math.max(r0, r1); r++) {
        for (let c = Math.min(c0, c1); c <= Math.max(c0, c1); c++) {
            points.push([r, c]);
        }
    }
    return points;
}

function filledCirclePoints(r0, c0, r1, c1) {
    const radius = Math.round(Math.hypot(r1 - r0, c1 - c0));
    const limit = radius * radius + radius;
    const points = [];
    for (let r = Math.max(0, r0 - radius); r <= Math.min(size - 1, r0 + radius); r++) {
        for (let c = Math.max(0, c0 - radius); c <= Math.min(size - 1, c0 + radius); c++) {
            if ((r - r0) ** 2 + (c - c0) ** 2 <= limit) points.push([r, c]);
        }
    }
    return points;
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
    if (tool === "line") points = linePoints(r0, c0, r1, c1);
    if (tool === "fillrect") points = filledRectPoints(r0, c0, r1, c1);
    if (tool === "fillcircle") points = filledCirclePoints(r0, c0, r1, c1);

    return points
        .filter(([r, c]) => r >= 0 && r < size && c >= 0 && c < size)
        .map(([r, c]) => r * size + c);
}

function drawShape(end) {
    for (const i of previewCells) {
        pixels[i] = shapeBase[i];
        renderCell(i);
    }

    previewCells = shapePoints(shapeStart, end).flatMap(mirrorIndexes);
    const color = currentColor();

    for (const i of previewCells) {
        pixels[i] = color;
        renderCell(i);
    }
}

function clamp(v, lo, hi) {
    return Math.max(lo, Math.min(hi, v));
}

function inSelection(r, c) {
    return selection &&
        r >= selection.r && r < selection.r + selection.h &&
        c >= selection.c && c < selection.c + selection.w;
}

function getBlock(sel) {
    const block = [];
    for (let r = sel.r; r < sel.r + sel.h; r++) {
        for (let c = sel.c; c < sel.c + sel.w; c++) {
            block.push(pixels[r * size + c]);
        }
    }
    return block;
}

function clearBlock(sel, target = pixels) {
    for (let r = sel.r; r < sel.r + sel.h; r++) {
        for (let c = sel.c; c < sel.c + sel.w; c++) {
            target[r * size + c] = null;
        }
    }
}

function placeBlock(content, r0, c0, w, h) {
    for (let r = 0; r < h; r++) {
        for (let c = 0; c < w; c++) {
            const color = content[r * w + c];
            if (!color) continue;
            if (r0 + r >= size || c0 + c >= size) continue;
            pixels[(r0 + r) * size + (c0 + c)] = color;
        }
    }
}

function showSelection() {
    if (!selection) {
        selectionBox.style.display = "none";
        return;
    }
    const cellCss = cellDev / (window.devicePixelRatio || 1);
    selectionBox.style.display = "block";
    selectionBox.style.left = `${selection.c * cellCss}px`;
    selectionBox.style.top = `${selection.r * cellCss}px`;
    selectionBox.style.width = `${selection.w * cellCss}px`;
    selectionBox.style.height = `${selection.h * cellCss}px`;
}

function clearSelection() {
    selection = null;
    selDrag = null;
    floatBase = null;
    floatContent = null;
    showSelection();
}

function startSelDrag(i) {
    const r = Math.floor(i / size);
    const c = i % size;

    if (inSelection(r, c)) {
        if (floatBase) {
            selDrag = {
                mode: "move", r, c,
                origR: selection.r, origC: selection.c
            };
        } else {
            pushUndo();
            const base = pixels.slice();
            clearBlock(selection, base);
            selDrag = {
                mode: "move", r, c,
                origR: selection.r, origC: selection.c,
                content: getBlock(selection), base
            };
        }
    } else {
        floatBase = null;
        floatContent = null;
        selDrag = { mode: "new", r, c };
        selection = { r, c, w: 1, h: 1 };
    }
    showSelection();
}

function updateSelDrag(i) {
    const r = Math.floor(i / size);
    const c = i % size;

    if (selDrag.mode === "new") {
        selection = {
            r: Math.min(selDrag.r, r),
            c: Math.min(selDrag.c, c),
            w: Math.abs(c - selDrag.c) + 1,
            h: Math.abs(r - selDrag.r) + 1
        };
    } else {
        const nr = clamp(selDrag.origR + r - selDrag.r, 0, size - selection.h);
        const nc = clamp(selDrag.origC + c - selDrag.c, 0, size - selection.w);
        if (floatBase) {
            pixels = floatBase.slice();
            placeBlock(floatContent, nr, nc, selection.w, selection.h);
        } else {
            pixels = selDrag.base.slice();
            placeBlock(selDrag.content, nr, nc, selection.w, selection.h);
        }
        selection.r = nr;
        selection.c = nc;
        render();
    }
    showSelection();
}

function moveSelection(dr, dc) {
    if (floatBase) {
        selection.r = clamp(selection.r + dr, 0, size - selection.h);
        selection.c = clamp(selection.c + dc, 0, size - selection.w);
        pixels = floatBase.slice();
        placeBlock(floatContent, selection.r, selection.c, selection.w, selection.h);
        render();
        save();
        showSelection();
        return;
    }

    pushUndo();
    const content = getBlock(selection);
    clearBlock(selection);
    selection.r = clamp(selection.r + dr, 0, size - selection.h);
    selection.c = clamp(selection.c + dc, 0, size - selection.w);
    placeBlock(content, selection.r, selection.c, selection.w, selection.h);
    render();
    save();
    showSelection();
}

function deleteSelection() {
    if (floatBase) {
        pixels = floatBase.slice();
        clearSelection();
        render();
        save();
        return;
    }

    pushUndo();
    clearBlock(selection);
    render();
    save();
}

function transform(mapper) {
    clearSelection();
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
    if (e.button !== 0) return;
    const i = indexFromPoint(e.clientX, e.clientY);
    if (i === null) return;
    e.preventDefault();

    if (tool === "pick") {
        if (pixels[i]) pickColor(pixels[i]);
        setTool("draw");
        return;
    }

    if (tool === "select") {
        startSelDrag(i);
        return;
    }

    pushUndo();

    if (tool !== "erase" && tool !== "shade") addRecent(colorPicker.value);

    if (tool === "fill") {
        floodFill(i);
        render();
        save();
        return;
    }

    if (tool === "replace") {
        replaceColor(i);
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
    lastCell = null;
    shadeTouched = new Set();
    shadeDirection = e.shiftKey ? -1 : 1;
    paintStroke(i);
});

window.addEventListener("pointerup", () => {
    lastCell = null;

    if (selDrag !== null) {
        if (selDrag.mode === "move") save();
        selDrag = null;
    }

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
    selDrag = null;
    isDrawing = false;
    isPanning = false;
    lastCell = null;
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
    clearSelection();
    pushUndo();
    pixels = blankPixels();
    render();
    save();
});

gridToggle.addEventListener("change", applyView);

opacitySlider.addEventListener("input", updateOpacityLabel);
opacitySlider.addEventListener("pointerup", () => opacitySlider.blur());

zoomInBtn.addEventListener("click", () => zoomCenter(1.25));
zoomOutBtn.addEventListener("click", () => zoomCenter(1 / 1.25));
zoomFitBtn.addEventListener("click", resetView);

brushSelect.addEventListener("change", () => brushSelect.blur());
mirrorSelect.addEventListener("change", () => mirrorSelect.blur());

sizeSelect.addEventListener("change", () => {
    syncFrame();
    const hasDrawing = frames.some((f) => f.some((p) => p !== null));
    if (hasDrawing && !confirm("Changing the size will clear all your frames. Continue?")) {
        sizeSelect.value = size;
        return;
    }
    size = parseInt(sizeSelect.value);
    clearSelection();
    sizeSelect.blur();
    pixels = blankPixels();
    frames = [pixels];
    currentFrame = 0;
    undoStack = [];
    redoStack = [];
    buildGrid();
    renderFrames();
    render();
    resetView();
    save();
    updateHistoryButtons();
});

function copyPixels() {
    if (floatBase) {
        clipboard = { w: selection.w, h: selection.h, content: floatContent.slice() };
        return;
    }

    let area = selection;

    if (!area) {
        let top = size;
        let left = size;
        let bottom = -1;
        let right = -1;
        for (let i = 0; i < pixels.length; i++) {
            if (!pixels[i]) continue;
            const r = Math.floor(i / size);
            const c = i % size;
            top = Math.min(top, r);
            bottom = Math.max(bottom, r);
            left = Math.min(left, c);
            right = Math.max(right, c);
        }
        if (bottom === -1) return;
        area = { r: top, c: left, w: right - left + 1, h: bottom - top + 1 };
    }

    clipboard = { w: area.w, h: area.h, content: getBlock(area) };
}

function pastePixels() {
    if (!clipboard) return;
    clearSelection();

    const w = Math.min(clipboard.w, size);
    const h = Math.min(clipboard.h, size);
    const content = [];
    for (let rr = 0; rr < h; rr++) {
        for (let cc = 0; cc < w; cc++) {
            content.push(clipboard.content[rr * clipboard.w + cc]);
        }
    }

    let r = 0;
    let c = 0;

    if (hoverX !== null) {
        const i = indexFromPoint(hoverX, hoverY);
        if (i !== null) {
            r = Math.floor(i / size);
            c = i % size;
        }
    }
    r = clamp(r, 0, size - h);
    c = clamp(c, 0, size - w);

    pushUndo();
    floatBase = pixels.slice();
    floatContent = content;
    placeBlock(content, r, c, w, h);
    selection = { r, c, w, h };
    setTool("select");
    render();
    save();
    showSelection();
}

function syncFrame() {
    frames[currentFrame] = pixels;
}

function drawThumb(canvas, data) {
    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext("2d");
    const image = ctx.createImageData(size, size);
    const d = image.data;
    for (let i = 0; i < data.length; i++) {
        const color = data[i];
        if (!color) continue;
        const n = i * 4;
        const rgb = colorBytes(color);
        d[n] = rgb[0];
        d[n + 1] = rgb[1];
        d[n + 2] = rgb[2];
        d[n + 3] = rgb[3];
    }
    ctx.putImageData(image, 0, 0);
}

function updateThumb() {
    const canvas = thumbCanvases[currentFrame];
    if (canvas) drawThumb(canvas, pixels);
}

function renderFrames() {
    frameStrip.innerHTML = "";
    thumbCanvases = [];

    frames.forEach((data, i) => {
        const btn = document.createElement("button");
        btn.classList.add("frame-thumb");
        btn.classList.toggle("active", i === currentFrame);
        btn.title = `Frame ${i + 1}`;

        const canvas = document.createElement("canvas");
        drawThumb(canvas, i === currentFrame ? pixels : data);

        const label = document.createElement("span");
        label.textContent = i + 1;

        btn.append(canvas, label);
        btn.addEventListener("click", () => {
            if (i !== currentFrame) goToFrame(i);
        });
        frameStrip.appendChild(btn);
        thumbCanvases.push(canvas);
    });

    delFrameBtn.disabled = frames.length === 1;
    delAllFramesBtn.disabled = frames.length === 1;

    const active = frameStrip.children[currentFrame];
    if (active) active.scrollIntoView({ block: "nearest", inline: "nearest" });
}

function goToFrame(i) {
    syncFrame();
    currentFrame = i;
    pixels = frames[i];
    clearSelection();
    undoStack = [];
    redoStack = [];
    updateHistoryButtons();
    render();
    save();
    renderFrames();
}

function addFrame() {
    syncFrame();
    frames.splice(currentFrame + 1, 0, blankPixels());
    goToFrame(currentFrame + 1);
}

function duplicateFrame() {
    syncFrame();
    frames.splice(currentFrame + 1, 0, pixels.slice());
    goToFrame(currentFrame + 1);
}

function deleteFrame() {
    if (frames.length === 1) return;
    if (!confirm("Delete this frame?")) return;

    syncFrame();
    frames.splice(currentFrame, 1);
    currentFrame = Math.min(currentFrame, frames.length - 1);
    pixels = frames[currentFrame];
    clearSelection();
    undoStack = [];
    redoStack = [];
    updateHistoryButtons();
    render();
    save();
    renderFrames();
}

function deleteAllFrames() {
    if (frames.length === 1) return;
    if (!confirm("Delete all frames? Only one blank frame will be left.")) return;

    currentFrame = 0;
    frames = [blankPixels()];
    pixels = frames[0];
    clearSelection();
    undoStack = [];
    redoStack = [];
    updateHistoryButtons();
    render();
    save();
    renderFrames();
}

function markFramethumb(index) {
    [...frameStrip.children].forEach((btn, n) => {
        btn.classList.toggle("active", n === index);
    });
}

function startPlayTimer() {
    clearInterval(playTimer);
    playTimer = setInterval(playTick, Math.round(1000 / parseInt(fpsSelect.value)));
}

function playTick() {
    if (frames.length < 2) {
        stopPlay();
        return;
    }
    playIndex = (playIndex + 1) % frames.length;
    render(frames[playIndex]);
    markFramethumb(playIndex);
}

function startPlay() {
    if (frames.length < 2) {
        showToast("Add at least 2 frames to play the animation.");
        return;
    }
    syncFrame();
    clearSelection();
    playing = true;
    playIndex = currentFrame;
    playBtn.textContent = "Stop";
    startPlayTimer();
}

function stopPlay() {
    if (!playing) return;
    playing = false;
    clearInterval(playTimer);
    playBtn.textContent = "Play frames";
    render();
    markFramethumb(currentFrame);
}

function togglePlay() {
    if (playing) stopPlay();
    else startPlay();
}

function quantizeColor(hex) {
    const level = (v) => Math.round((v / 255) * 5) * 51;
    const r = level(parseInt(hex.slice(1, 3), 16));
    const g = level(parseInt(hex.slice(3, 5), 16));
    const b = level(parseInt(hex.slice(5, 7), 16));
    return "#" + toHex(r) + toHex(g) + toHex(b);
}

function lzwEncode(indices, minCodeSize) {
    const clearCode = 1 << minCodeSize;
    const endCode = clearCode + 1;
    const bytes = [];
    let bitBuffer = 0;
    let bitCount = 0;
    let codeSize = minCodeSize + 1;
    let nextCode = endCode + 1;
    let table = new Map();

    function emit(code) {
        bitBuffer |= code << bitCount;
        bitCount += codeSize;
        while (bitCount >= 8) {
            bytes.push(bitBuffer & 255);
            bitBuffer >>= 8;
            bitCount -= 8;
        }
    }

    emit(clearCode);
    let prefix = indices[0];

    for (let i = 1; i < indices.length; i++) {
        const k = indices[i];
        const key = (prefix << 8) | k;
        const found = table.get(key);

        if (found !== undefined) {
            prefix = found;
            continue;
        }

        emit(prefix);

        if (nextCode === 4096) {
            emit(clearCode);
            table = new Map();
            nextCode = endCode + 1;
            codeSize = minCodeSize + 1;
        } else {
            if (nextCode >= (1 << codeSize)) codeSize++;
            table.set(key, nextCode++);
        }
        prefix = k;
    }

    emit(prefix);
    emit(endCode);
    if (bitCount > 0) bytes.push(bitBuffer & 255);
    return bytes;
}

function gifColor(color) {
    if (!color) return null;
    if (color.length === 9 && parseInt(color.slice(7, 9), 16) < 128) return null;
    return color.slice(0, 7);
}

function exportGif() {
    syncFrame();

    const used = new Set();
    frames.forEach((f) => f.forEach((c) => {
        const g = gifColor(c);
        if (g) used.add(g);
    }));

    const reduce = used.size > 255;
    const cache = new Map();
    const fix = (c) => {
        if (!reduce) return c;
        if (!cache.has(c)) cache.set(c, quantizeColor(c));
        return cache.get(c);
    };

    const palette = new Map();
    used.forEach((c) => {
        const color = fix(c);
        if (!palette.has(color)) palette.set(color, palette.size + 1);
    });

    const count = palette.size + 1;
    let bits = 2;
    while ((1 << bits) < count) bits++;

    const scale = Math.max(1, Math.floor(640 / size));
    const width = size * scale;
    const delay = Math.max(2, Math.round(100 / parseInt(fpsSelect.value)));

    const bytes = [];
    const word = (n) => bytes.push(n & 255, (n >> 8) & 255);
    const text = (s) => {
        for (const ch of s) bytes.push(ch.charCodeAt(0));
    };

    text("GIF89a");
    word(width);
    word(width);
    bytes.push(0x80 | 0x70 | (bits - 1), 0, 0);

    bytes.push(0, 0, 0);
    for (const color of palette.keys()) {
        bytes.push(
            parseInt(color.slice(1, 3), 16),
            parseInt(color.slice(3, 5), 16),
            parseInt(color.slice(5, 7), 16)
        );
    }
    for (let i = count; i < (1 << bits); i++) bytes.push(0, 0, 0);

    bytes.push(0x21, 0xff, 11);
    text("NETSCAPE2.0");
    bytes.push(3, 1, 0, 0, 0);

    frames.forEach((frame) => {
        bytes.push(0x21, 0xf9, 4, 9);
        word(delay);
        bytes.push(0, 0);

        bytes.push(0x2c);
        word(0);
        word(0);
        word(width);
        word(width);
        bytes.push(0);

        const indices = new Uint8Array(width * width);
        for (let y = 0; y < width; y++) {
            const row = Math.floor(y / scale) * size;
            for (let x = 0; x < width; x++) {
                const color = gifColor(frame[row + Math.floor(x / scale)]);
                indices[y * width + x] = color ? palette.get(fix(color)) : 0;
            }
        }

        bytes.push(bits);
        const data = lzwEncode(indices, bits);
        for (let i = 0; i < data.length; i += 255) {
            const chunk = data.slice(i, i + 255);
            bytes.push(chunk.length, ...chunk);
        }
        bytes.push(0);
    });

    bytes.push(0x3b);

    const blob = new Blob([new Uint8Array(bytes)], { type: "image/gif" });
    const link = document.createElement("a");
    link.download = "animation.gif";
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);

    if (reduce) alert("This drawing has more than 255 colors, so the GIF uses a reduced set of colors.");
}

function saveFile() {
    syncFrame();
    const data = { app: "pixora", version: 1, size, frames };
    const blob = new Blob([JSON.stringify(data)], { type: "application/json" });
    const link = document.createElement("a");
    link.download = "drawing.pixora.json";
    link.href = URL.createObjectURL(blob);
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}

function isValidColor(color) {
    return color === null || (typeof color === "string" && /^#[0-9a-f]{6}([0-9a-f]{2})?$/i.test(color));
}

function loadFile(file) {
    const reader = new FileReader();

    reader.onload = () => {
        try {
            const data = JSON.parse(reader.result);

            if (!validData(data)) {
                alert("That file isn't a valid Pixora drawing.");
                return;
            }

            const hasDrawing = frames.some((f) => f.some((p) => p !== null)) || pixels.some((p) => p !== null);
            if (hasDrawing && !confirm("Opening a file will replace your drawing. Continue?")) return;

            clearSelection();
            size = data.size;
            frames = data.frames.map((f) => f.slice());
            currentFrame = 0;
            pixels = frames[0];
            undoStack = [];
            redoStack = [];
            sizeSelect.value = size;
            buildGrid();
            render();
            resetView();
            save();
            renderFrames();
            updateHistoryButtons();
        } catch (error) {
            alert("Could not read that file.");
            console.error("Could not open file:", error);
        }
    };

    reader.readAsText(file);
}

saveFileBtn.addEventListener("click", saveFile);
openFileBtn.addEventListener("click", () => fileInput.click());

fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (file) loadFile(file);
    fileInput.value = "";
});

importBtn.addEventListener("click", () => imageInput.click());
addFrameBtn.addEventListener("click", addFrame);
dupFrameBtn.addEventListener("click", duplicateFrame);
delFrameBtn.addEventListener("click", deleteFrame);
delAllFramesBtn.addEventListener("click", deleteAllFrames);
gifBtn.addEventListener("click", exportGif);
fpsSelect.addEventListener("change", () => {
    fpsSelect.blur();
    if (playing) startPlayTimer();
});

pngScaleSelect.addEventListener("change", () => pngScaleSelect.blur());

playBtn.addEventListener("click", () => {
    togglePlay();
    playBtn.blur();
});

document.addEventListener("pointerdown", (e) => {
    if (playing && e.target !== playBtn && e.target !== fpsSelect) stopPlay();
}, true);

document.addEventListener("keydown", () => {
    if (playing) stopPlay();
}, true);

imageInput.addEventListener("change", () => {
    const file = imageInput.files[0];
    if (file) importImage(file);
    imageInput.value = "";
});

function toHex(n) {
    return n.toString(16).padStart(2, "0");
}

function importImage(file) {
    const url = URL.createObjectURL(file);
    const img = new Image();

    img.onload = () => {
        URL.revokeObjectURL(url);

        if (!img.width || !img.height) {
            alert("Could not read that image.");
            return;
        }

        const scale = Math.min(size / img.width, size / img.height);
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const x = Math.floor((size - w) / 2);
        const y = Math.floor((size - h) / 2);

        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d", { willReadFrequently: true });
        ctx.imageSmoothingEnabled = img.width > size || img.height > size;
        ctx.drawImage(img, x, y, w, h);

        const data = ctx.getImageData(0, 0, size, size).data;
        const next = blankPixels();
        for (let i = 0; i < next.length; i++) {
            const n = i * 4;
            if (data[n + 3] < 128) continue;
            next[i] = "#" + toHex(data[n]) + toHex(data[n + 1]) + toHex(data[n + 2]);
        }

        clearSelection();
        pushUndo();
        pixels = next;
        render();
        save();
    };

    img.onerror = () => {
        URL.revokeObjectURL(url);
        alert("Could not open that image.");
    };

    img.src = url;
}

saveBtn.addEventListener("click", () => {
    let scale = pngScaleSelect.value === "auto"
        ? Math.max(1, Math.floor(640 / size))
        : parseInt(pngScaleSelect.value);

    const maxScale = Math.max(1, Math.floor(4096 / size));
    if (scale > maxScale) {
        scale = maxScale;
        showToast(`That is too big for this canvas, so the PNG uses x${scale}.`);
    }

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
    if (rebinding) {
        captureKey(e);
        return;
    }

    if (e.target.tagName === "SELECT" || e.target.type === "range") return;
    if (!settingsModal.hidden) {
        if (e.key === "Escape") {
            const openSub = [...subModals].find((modal) => !modal.hidden);
            if (openSub) closeSub(openSub);
            else closeSettings();
        }
        return;
    }

    const key = e.key.toLowerCase();
    const ctrl = e.ctrlKey || e.metaKey;

    if (e.code === "Space") {
        e.preventDefault();
        spaceDown = true;
        canvasArea.classList.add("panning");
    }

    const arrow = {
        ArrowUp: [-1, 0], ArrowDown: [1, 0],
        ArrowLeft: [0, -1], ArrowRight: [0, 1]
    }[e.key];
    if (arrow) {
        e.preventDefault();
        if (selection) moveSelection(...arrow);
        else shift(...arrow);
    }

    if (selection && (e.key === "Delete" || e.key === "Backspace")) {
        e.preventDefault();
        deleteSelection();
    }
    if (e.key === "Escape") clearSelection();

    if (ctrl && key === "z") {
        e.preventDefault();
        if (e.shiftKey) redo();
        else undo();
    } else if (ctrl && key === "y") {
        e.preventDefault();
        redo();
    } else if (ctrl && key === "c") {
        copyPixels();
    } else if (ctrl && key === "v") {
        pastePixels();
    } else if (!ctrl && (key === "+" || key === "=")) {
        zoomCenter(1.25);
    } else if (!ctrl && (key === "-" || key === "_")) {
        zoomCenter(1 / 1.25);
    } else if (!ctrl) {
        const action = Object.keys(keybinds).find((name) => keybinds[name] === key);
        if (action === "resetView") resetView();
        else if (action) setTool(action);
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
    return Math.max(fitCellDev(), Math.floor((32768 * dpr) / size));
}

function applyView() {
    const dpr = window.devicePixelRatio || 1;
    const cellCss = cellDev / dpr;
    const fullCss = size * cellCss;
    const margin = 48;
    const maxX = canvasArea.clientWidth / 2 + fullCss / 2 - margin;
    const maxY = canvasArea.clientHeight / 2 + fullCss / 2 - margin;
    panX = clamp(panX, -maxX, maxX);
    panY = clamp(panY, -maxY, maxY);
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
    showSelection();
    zoomValue.textContent = Math.round((cellDev / fitCellDev()) * 100) + "%";
}

function resetView() {
    panX = 0;
    panY = 0;
    autoFit = true;
    cellDev = fitCellDev();
    applyView();
}

function showPosition(i) {
    if (i === null) {
        pixelInfo.textContent = "-";
        return;
    }
    pixelInfo.textContent = `x: ${(i % size) + 1}, y: ${Math.floor(i / size) + 1}`;
}

function refreshHighlight() {
    if (hoverX === null) {
        showHighlight(null);
        showPosition(null);
        return;
    }
    const i = indexFromPoint(hoverX, hoverY);
    showHighlight(i);
    showPosition(i);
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

function zoomAt(x, y, factor) {
    const rect = pixelCanvas.getBoundingClientRect();
    const dx = x - (rect.left + rect.width / 2);
    const dy = y - (rect.top + rect.height / 2);
    const old = cellDev;
    let next = factor > 1
        ? Math.max(old + 1, Math.round(old * factor))
        : Math.min(old - 1, Math.round(old * factor));
    next = clamp(next, minCellDev(), maxCellDev());
    if (next === old) return;
    const ratio = next / old;
    panX += dx * (1 - ratio);
    panY += dy * (1 - ratio);
    cellDev = next;
    autoFit = false;
    applyView();
}

function zoomCenter(factor) {
    const rect = canvasArea.getBoundingClientRect();
    zoomAt(rect.left + rect.width / 2, rect.top + rect.height / 2, factor);
}

canvasArea.addEventListener("wheel", (e) => {
    e.preventDefault();
    zoomAt(e.clientX, e.clientY, e.deltaY < 0 ? 1.15 : 1 / 1.15);
}, { passive: false });

grid.addEventListener("pointermove", (e) => {
    hoverX = e.clientX;
    hoverY = e.clientY;
    const i = indexFromPoint(e.clientX, e.clientY);
    showHighlight(i);
    showPosition(i);
    if (i === null) return;

    if (selDrag !== null) {
        updateSelDrag(i);
        return;
    }

    if (shapeStart !== null) {
        drawShape(i);
        return;
    }

    if (isDrawing) paintStroke(i);
});

grid.addEventListener("pointerleave", () => {
    hoverX = null;
    hoverY = null;
    lastCell = null;
    showHighlight(null);
    showPosition(null);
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

window.addEventListener("blur", () => {
    spaceDown = false;
    isPanning = false;
    canvasArea.classList.remove("panning");
});

window.addEventListener("pagehide", storeNow);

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
    rebinding = null;
    renderKeybinds();
    subModals.forEach((modal) => {
        modal.hidden = true;
    });
    settingsModal.hidden = true;
}

function closeSub(modal) {
    rebinding = null;
    renderKeybinds();
    modal.hidden = true;
}

settingsBtn.addEventListener("click", openSettings);
closeSettingsBtn.addEventListener("click", closeSettings);

settingsModal.addEventListener("click", (e) => {
    if (e.target === settingsModal) closeSettings();
});

openButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        document.getElementById(btn.dataset.open).hidden = false;
    });
});

subModals.forEach((modal) => {
    modal.querySelector(".modal-close").addEventListener("click", () => closeSub(modal));
    modal.addEventListener("click", (e) => {
        if (e.target === modal) closeSub(modal);
    });
});

resetKeysBtn.addEventListener("click", () => {
    keybinds = { ...DEFAULT_KEYS };
    rebinding = null;
    saveKeybinds();
    renderKeybinds();
    updateToolTitles();
});

resetThemeBtn.addEventListener("click", () => {
    theme = { ...THEMES.Dark };
    applyTheme();
    saveTheme();
    renderThemeUI();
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
loadRecent();
loadKeybinds();
loadTheme();
applyTheme();
renderThemeUI();
sizeSelect.value = size;
buildGrid();
render();
resetView();
renderRecent();
renderKeybinds();
updateToolTitles();
updateHistoryButtons();
renderFrames();