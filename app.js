// =========================================================
// i18n (Korean / English)
// =========================================================
document.documentElement.dataset.k = 'Q2h1YmJ5ZWR17J2YIOyggOyekeusvOyeheuLiOuLpC4=';
const LANG = (document.documentElement.dataset.lang === 'en' || location.pathname.startsWith('/en')) ? 'en' : 'ko';

const I18N = {
  ko: {
    sheetTip: '미술 픽셀아트 체험하기 34×50 빈 활동지 양식 다운로드',
    printTip: '도안 인쇄하기',
    blankTip: '번호만 적힌 색칠 공부용 도안 저장',
    colorTip: '색상과 범례가 포함된 도안 PNG 저장',
    swatchToggleOn: '클릭하여 제외',
    swatchToggleOff: '클릭하여 포함',
    cellUnit: '칸',
    statusFmt: (sc, sr, scale, mc, locked) => `모눈종이 ${sc} × ${sr} 칸 고정 · 그림 ${scale}% · 사인펜 ${mc}색${locked ? ' · 🔒 위치 고정됨' : ' (드래그로 위치 이동)'}`,
    dragTitle: '드래그해서 그림 위치 이동 · 더블클릭하면 가운데 정렬',
    lockedTitle: '위치가 고정되어 있습니다 (해제하려면 🔒 위치 고정 체크를 푸세요)',
    savedBadge: '💾 자동 저장됨',
    confirmReset: '브라우저에 저장된 이미지와 설정을 초기화할까요?',
    exportBlankTitle: '24색 사인펜 색칠 도안 (번호 보고 칠해요!)',
    exportColorTitle: '24색 사인펜 픽셀아트 완성 도안',
    exportMeta: (c, r, u) => `모눈종이: ${c} × ${r} 칸  |  사용된 색: ${u}색`,
    exportLegendTitle: '사용된 사인펜 색깔 표',
    exportBlankSuffix: '색칠용도안',
    exportColorSuffix: '완성도안',
    wsSubject: '미술',
    wsTitle: '픽셀아트 체험하기',
    wsStudent: '학년    반   이름 (                 )',
    wsFilename: (c, r) => `픽셀아트_체험하기_활동지_${c}x${r}.png`,
  },
  en: {
    sheetTip: 'Download printable 34×50 blank A4 pixel art worksheet',
    printTip: 'Print pattern',
    blankTip: 'Save blank color-by-number worksheet PNG',
    colorTip: 'Save full-color pattern PNG with marker legend',
    swatchToggleOn: 'Click to exclude',
    swatchToggleOff: 'Click to include',
    cellUnit: ' cells',
    statusFmt: (sc, sr, scale, mc, locked) => `Fixed ${sc} × ${sr} Grid · Scale ${scale}% · ${mc} Markers${locked ? ' · 🔒 Locked' : ' (Drag to reposition)'}`,
    dragTitle: 'Drag to move drawing · Double-click to center',
    lockedTitle: 'Position is locked (uncheck 🔒 Lock Position to move)',
    savedBadge: '💾 Saved locally',
    confirmReset: 'Reset locally saved image and settings?',
    exportBlankTitle: '24-Color Marker Pixel Art (Color by Number)',
    exportColorTitle: '24-Color Marker Pixel Art Pattern',
    exportMeta: (c, r, u) => `Grid: ${c} × ${r} cells  |  Colors used: ${u}`,
    exportLegendTitle: 'Marker Color Key',
    exportBlankSuffix: 'color-by-number',
    exportColorSuffix: 'pattern',
    wsSubject: 'Art',
    wsTitle: 'Pixel Art Activity',
    wsStudent: 'Grade      Class     Name (                     )',
    wsFilename: (c, r) => `pixel-art-worksheet-${c}x${r}.png`,
  },
};

const T = I18N[LANG];

// Highlight active language button
document.querySelectorAll('[data-lang-btn]').forEach((el) => {
  if (el.dataset.langBtn === LANG) el.classList.add('active');
});

// =========================================================
// 24-Color Kids' Marker Palette (KO + EN)
// =========================================================
const MARKER_PALETTE = [
  { id: 1,  ko: '빨강',       en: 'Red',          hex: '#E52521' },
  { id: 2,  ko: '주황',       en: 'Orange',       hex: '#FF8A1A' },
  { id: 3,  ko: '노랑',       en: 'Yellow',       hex: '#FFE01B' },
  { id: 4,  ko: '연노랑',     en: 'Lemon',        hex: '#EEF29B' },
  { id: 5,  ko: '연두',       en: 'Lime',         hex: '#8FD129' },
  { id: 6,  ko: '민트',       en: 'Mint',         hex: '#76DFB8' },
  { id: 7,  ko: '초록',       en: 'Green',        hex: '#1FA149' },
  { id: 8,  ko: '청록',       en: 'Teal',         hex: '#008F8C' },
  { id: 9,  ko: '하늘',       en: 'Sky Blue',     hex: '#4DC3FF' },
  { id: 10, ko: '파랑',       en: 'Blue',         hex: '#1D63DC' },
  { id: 11, ko: '남색',       en: 'Navy',         hex: '#1F2F70' },
  { id: 12, ko: '연보라',     en: 'Lavender',     hex: '#B488E8' },
  { id: 13, ko: '보라',       en: 'Purple',       hex: '#7736AD' },
  { id: 14, ko: '자주',       en: 'Magenta',      hex: '#C41E7B' },
  { id: 15, ko: '분홍',       en: 'Pink',         hex: '#FF6B9E' },
  { id: 16, ko: '연분홍',     en: 'Light Pink',   hex: '#FFB6D2' },
  { id: 17, ko: '살구색',     en: 'Peach',        hex: '#F4D4B8' },
  { id: 18, ko: '황토색',     en: 'Ochre',        hex: '#C88A3B' },
  { id: 19, ko: '갈색',       en: 'Brown',        hex: '#7E4A25' },
  { id: 20, ko: '고동색',     en: 'Dark Brown',   hex: '#4B2A1A' },
  { id: 21, ko: '연회색',     en: 'Light Gray',   hex: '#CFD3D8' },
  { id: 22, ko: '회색',       en: 'Gray',         hex: '#7E838C' },
  { id: 23, ko: '검정',       en: 'Black',        hex: '#1C1C1E' },
  { id: 24, ko: '흰색(바탕)', en: 'White(Paper)', hex: '#FFFFFF', isPaper: true },
];

function hexToRgb(hex) {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function rgbToLab(r, g, b) {
  let sr = r / 255, sg = g / 255, sb = b / 255;
  sr = sr > 0.04045 ? Math.pow((sr + 0.055) / 1.055, 2.4) : sr / 12.92;
  sg = sg > 0.04045 ? Math.pow((sg + 0.055) / 1.055, 2.4) : sg / 12.92;
  sb = sb > 0.04045 ? Math.pow((sb + 0.055) / 1.055, 2.4) : sb / 12.92;
  let x = (sr * 0.4124564 + sg * 0.3575761 + sb * 0.1804375) / 0.95047;
  let y = (sr * 0.2126729 + sg * 0.7151522 + sb * 0.0721750) / 1.00000;
  let z = (sr * 0.0193339 + sg * 0.1191920 + sb * 0.9503041) / 1.08883;
  const f = (t) => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116);
  x = f(x); y = f(y); z = f(z);
  return [116 * y - 16, 500 * (x - y), 200 * (y - z)];
}

function getContrastText(hex) {
  const [r, g, b] = hexToRgb(hex);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 150 ? '#1C1C1E' : '#FFFFFF';
}

MARKER_PALETTE.forEach((c) => {
  c.name = c[LANG];
  c.rgb = hexToRgb(c.hex);
  c.lab = rgbToLab(...c.rgb);
  c.chroma = Math.hypot(c.lab[1], c.lab[2]);
  c.isNeutral = c.chroma < 6;
  c.textColor = getContrastText(c.hex);
});

const SHEET_COLS = 34;
const SHEET_ROWS = 50;
const PAPER_COLOR = MARKER_PALETTE.find((c) => c.isPaper);
const STORAGE_KEY = 'chubbyedu_pixelart_v1';

// =========================================================
// App State
// =========================================================
const state = {
  sourceImage: null,
  sourcePixels: null,
  sourceW: 0,
  sourceH: 0,
  cachedDataUrl: null,
  isSampleImage: true,
  imageName: 'pixel-pattern',
  cols: SHEET_COLS,
  rows: SHEET_ROWS,
  artScale: 90,
  artCols: 30,
  artRows: 30,
  panX: 0,
  panY: 0,
  positionLocked: false,
  sampleMode: 'illust',
  edgeBoost: true,
  saturation: 15,
  contrast: 0,
  brightness: 0,
  showGrid: true,
  showNumbers: false,
  outlineMode: false,
  dither: false,
  enabledIds: new Set(MARKER_PALETTE.map((c) => c.id)),
  gridData: [],
  usedCounts: new Map(),
  highlightedId: null,
};

// =========================================================
// DOM Elements
// =========================================================
const dropZone = document.getElementById('drop-zone');
const fileInput = document.getElementById('file-input');
const pixelSlider = document.getElementById('pixel-slider');
const gridSizeBadge = document.getElementById('grid-size-badge');
const satSlider = document.getElementById('sat-slider');
const conSlider = document.getElementById('con-slider');
const briSlider = document.getElementById('bri-slider');
const satVal = document.getElementById('sat-val');
const conVal = document.getElementById('con-val');
const briVal = document.getElementById('bri-val');
const btnResetTuning = document.getElementById('btn-reset-tuning');
const optEdge = document.getElementById('opt-edge');
const optGrid = document.getElementById('opt-grid');
const optNumbers = document.getElementById('opt-numbers');
const optOutline = document.getElementById('opt-outline');
const optDither = document.getElementById('opt-dither');
const paletteGrid = document.getElementById('palette-grid');
const btnResetPalette = document.getElementById('btn-reset-palette');

const patternCanvas = document.getElementById('pattern-canvas');
const ctx = patternCanvas.getContext('2d');
const artboardSheet = document.getElementById('artboard-sheet');
const originalPreview = document.getElementById('original-preview');
const emptyState = document.getElementById('empty-state');
const canvasStatus = document.getElementById('canvas-status');
const saveBadge = document.getElementById('save-badge');
const lockPill = document.getElementById('lock-pill');
const optLock = document.getElementById('opt-lock');
const btnCenter = document.getElementById('btn-center');
const btnCompare = document.getElementById('btn-compare');
const btnClearSave = document.getElementById('btn-clear-save');

const legendCard = document.getElementById('legend-card');
const usedColorCount = document.getElementById('used-color-count');
const usedColorsList = document.getElementById('used-colors-list');
const btnClearHighlight = document.getElementById('btn-clear-highlight');

const btnDownloadSheet = document.getElementById('btn-download-sheet');
const btnDownloadColor = document.getElementById('btn-download-color');
const btnDownloadBlank = document.getElementById('btn-download-blank');
const btnPrint = document.getElementById('btn-print');

// Apply localized tooltips
document.querySelectorAll('[data-i18n-title]').forEach((el) => {
  const key = el.dataset.i18nTitle;
  if (T[key]) el.title = T[key];
});

// =========================================================
// Palette UI
// =========================================================
function renderPaletteUI() {
  paletteGrid.innerHTML = '';
  MARKER_PALETTE.forEach((color) => {
    const enabled = state.enabledIds.has(color.id);
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'swatch-btn' + (enabled ? '' : ' disabled');
    btn.title = `#${color.id} ${color.name} (${enabled ? T.swatchToggleOn : T.swatchToggleOff})`;
    btn.innerHTML = `
      <span class="swatch-circle" style="background:${color.hex}; color:${color.textColor}">
        ${color.id}
      </span>
      <span class="swatch-name">${color.name}</span>
    `;
    btn.addEventListener('click', () => {
      if (state.enabledIds.has(color.id)) {
        if (state.enabledIds.size <= 2) return;
        state.enabledIds.delete(color.id);
        if (state.highlightedId === color.id) state.highlightedId = null;
      } else {
        state.enabledIds.add(color.id);
      }
      renderPaletteUI();
      if (state.sourceImage) processImage();
      scheduleSaveState();
    });
    paletteGrid.appendChild(btn);
  });
}

btnResetPalette.addEventListener('click', () => {
  state.enabledIds = new Set(MARKER_PALETTE.map((c) => c.id));
  renderPaletteUI();
  if (state.sourceImage) processImage();
  scheduleSaveState();
});

// =========================================================
// Smart Vibrance + Contrast + Brightness & Perceptual Matching
// =========================================================
function adjustRgb(r, g, b) {
  const briShift = state.brightness * 1.8;
  r += briShift; g += briShift; b += briShift;

  const conFactor = (100 + state.contrast) / 100;
  r = (r - 128) * conFactor + 128;
  g = (g - 128) * conFactor + 128;
  b = (b - 128) * conFactor + 128;

  const maxC = Math.max(r, g, b), minC = Math.min(r, g, b);
  const satNorm = maxC > 0 ? (maxC - minC) / 255 : 0;
  let boost = 1.0;
  if (state.saturation >= 0) {
    boost = satNorm > 0.12
      ? 1 + (state.saturation / 100) * Math.min(1, (satNorm - 0.12) * 3.5)
      : 1.0;
  } else {
    boost = (100 + state.saturation) / 100;
  }

  const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  r = lum + (r - lum) * boost;
  g = lum + (g - lum) * boost;
  b = lum + (b - lum) * boost;

  return [
    Math.max(0, Math.min(255, r)),
    Math.max(0, Math.min(255, g)),
    Math.max(0, Math.min(255, b)),
  ];
}

function findClosestMarker(r, g, b, activeColors) {
  const [L, a, bb] = rgbToLab(r, g, b);
  const chroma = Math.hypot(a, bb);
  const isPureNeutral = chroma < 3.5;
  const isTrueWhite = L > 97.5 && chroma < 2.8;
  const isWarmPale = L > 70 && bb > 4.5 && a > 0.5 && (r - b) >= 8;

  let best = activeColors[0], bestDist = Infinity;
  for (let i = 0; i < activeColors.length; i++) {
    const c = activeColors[i];
    const dL = L - c.lab[0], da = a - c.lab[1], db = bb - c.lab[2];
    let dist = dL * dL + 1.35 * (da * da + db * db);
    if (isPureNeutral && !c.isNeutral) dist += 180;
    if (c.isPaper && !isTrueWhite) dist += 280;
    if (isWarmPale && (c.id === 21 || c.id === 22)) dist += 260;
    if (dist < bestDist) { bestDist = dist; best = c; }
  }
  return best;
}

// =========================================================
// Source Caching & Unsharp Mask
// =========================================================
function cacheSourcePixels(img) {
  const maxSide = 640;
  const scale = Math.min(1, maxSide / Math.max(img.naturalWidth, img.naturalHeight));
  const w = Math.max(1, Math.round(img.naturalWidth * scale));
  const h = Math.max(1, Math.round(img.naturalHeight * scale));

  const off = document.createElement('canvas');
  off.width = w; off.height = h;
  const octx = off.getContext('2d', { willReadFrequently: true });
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, w, h);
  octx.imageSmoothingEnabled = true;
  octx.imageSmoothingQuality = 'high';
  octx.drawImage(img, 0, 0, w, h);

  state.sourceW = w;
  state.sourceH = h;
  state.sourcePixels = octx.getImageData(0, 0, w, h).data;
  try {
    state.cachedDataUrl = off.toDataURL('image/jpeg', 0.86);
  } catch (_) {
    state.cachedDataUrl = null;
  }
}

// =========================================================
// LocalStorage Auto-Save & Restore
// =========================================================
let saveTimer = null;
function scheduleSaveState() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveStateToLocal, 220);
}

function saveStateToLocal() {
  try {
    const payload = {
      v: 1,
      imageName: state.imageName,
      isSampleImage: state.isSampleImage,
      imageDataUrl: state.isSampleImage ? null : state.cachedDataUrl,
      artScale: state.artScale,
      panX: state.panX,
      panY: state.panY,
      positionLocked: state.positionLocked,
      sampleMode: state.sampleMode,
      edgeBoost: state.edgeBoost,
      saturation: state.saturation,
      contrast: state.contrast,
      brightness: state.brightness,
      showGrid: state.showGrid,
      showNumbers: state.showNumbers,
      outlineMode: state.outlineMode,
      dither: state.dither,
      enabledIds: [...state.enabledIds],
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    saveBadge.textContent = T.savedBadge;
    saveBadge.hidden = false;
    btnClearSave.hidden = false;
  } catch (_) {
    // Quota exceeded: retry saving settings without image
    try {
      const lite = {
        v: 1,
        artScale: state.artScale,
        panX: state.panX,
        panY: state.panY,
        positionLocked: state.positionLocked,
        sampleMode: state.sampleMode,
        edgeBoost: state.edgeBoost,
        saturation: state.saturation,
        contrast: state.contrast,
        brightness: state.brightness,
        showGrid: state.showGrid,
        showNumbers: state.showNumbers,
        outlineMode: state.outlineMode,
        dither: state.dither,
        enabledIds: [...state.enabledIds],
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lite));
    } catch (__) {
      // Ignore storage errors in private mode
    }
  }
}

function syncLockUI() {
  optLock.checked = state.positionLocked;
  lockPill.classList.toggle('locked', state.positionLocked);
  btnCenter.disabled = !state.sourceImage || state.positionLocked;
  patternCanvas.style.cursor = state.positionLocked ? 'default' : 'grab';
  patternCanvas.title = state.positionLocked ? T.lockedTitle : T.dragTitle;
}

function restoreStateFromLocal() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return false;
    const saved = JSON.parse(raw);
    if (!saved || saved.v !== 1) return false;

    if (typeof saved.artScale === 'number') {
      state.artScale = Math.max(20, Math.min(300, saved.artScale));
      pixelSlider.value = state.artScale;
    }
    if (typeof saved.panX === 'number') state.panX = saved.panX;
    if (typeof saved.panY === 'number') state.panY = saved.panY;
    if (typeof saved.positionLocked === 'boolean') state.positionLocked = saved.positionLocked;
    if (['illust', 'area', 'sharp'].includes(saved.sampleMode)) {
      state.sampleMode = saved.sampleMode;
      document.querySelectorAll('.seg-btn').forEach((b) => {
        b.classList.toggle('active', b.dataset.sampleMode === state.sampleMode);
      });
    }
    if (typeof saved.edgeBoost === 'boolean') { state.edgeBoost = saved.edgeBoost; optEdge.checked = state.edgeBoost; }
    if (typeof saved.saturation === 'number') { state.saturation = saved.saturation; satSlider.value = state.saturation; }
    if (typeof saved.contrast === 'number') { state.contrast = saved.contrast; conSlider.value = state.contrast; }
    if (typeof saved.brightness === 'number') { state.brightness = saved.brightness; briSlider.value = state.brightness; }
    if (typeof saved.showGrid === 'boolean') { state.showGrid = saved.showGrid; optGrid.checked = state.showGrid; }
    if (typeof saved.showNumbers === 'boolean') { state.showNumbers = saved.showNumbers; optNumbers.checked = state.showNumbers; }
    if (typeof saved.outlineMode === 'boolean') { state.outlineMode = saved.outlineMode; optOutline.checked = state.outlineMode; }
    if (typeof saved.dither === 'boolean') { state.dither = saved.dither; optDither.checked = state.dither; }
    if (Array.isArray(saved.enabledIds) && saved.enabledIds.length >= 2) {
      state.enabledIds = new Set(saved.enabledIds);
    }

    syncTuningLabels();
    renderPaletteUI();
    syncLockUI();
    saveBadge.textContent = T.savedBadge;
    saveBadge.hidden = false;
    btnClearSave.hidden = false;

    if (saved.imageDataUrl && !saved.isSampleImage) {
      loadImageFromSrc(saved.imageDataUrl, saved.imageName || 'saved-pattern', {
        isSample: false,
        preservePan: true,
        skipSave: true,
      });
      return true;
    }
    return false;
  } catch (_) {
    return false;
  }
}

function buildUnsharpRGB(src, w, h, radius, amount) {
  const tmp = new Float32Array(w * h * 3);
  const blur = new Float32Array(w * h * 3);
  const win = radius * 2 + 1;

  for (let y = 0; y < h; y++) {
    let r = 0, g = 0, b = 0;
    for (let dx = -radius; dx <= radius; dx++) {
      const cx = Math.max(0, Math.min(w - 1, dx));
      const p = (y * w + cx) * 4;
      r += src[p]; g += src[p + 1]; b += src[p + 2];
    }
    for (let x = 0; x < w; x++) {
      const o = (y * w + x) * 3;
      tmp[o] = r / win; tmp[o + 1] = g / win; tmp[o + 2] = b / win;
      const rx = Math.max(0, Math.min(w - 1, x - radius));
      const ax = Math.max(0, Math.min(w - 1, x + radius + 1));
      const pr = (y * w + rx) * 4, pa = (y * w + ax) * 4;
      r += src[pa] - src[pr]; g += src[pa + 1] - src[pr + 1]; b += src[pa + 2] - src[pr + 2];
    }
  }

  for (let x = 0; x < w; x++) {
    let r = 0, g = 0, b = 0;
    for (let dy = -radius; dy <= radius; dy++) {
      const cy = Math.max(0, Math.min(h - 1, dy));
      const p = (cy * w + x) * 3;
      r += tmp[p]; g += tmp[p + 1]; b += tmp[p + 2];
    }
    for (let y = 0; y < h; y++) {
      const o = (y * w + x) * 3;
      blur[o] = r / win; blur[o + 1] = g / win; blur[o + 2] = b / win;
      const ry = Math.max(0, Math.min(h - 1, y - radius));
      const ay = Math.max(0, Math.min(h - 1, y + radius + 1));
      const pr = (ry * w + x) * 3, pa = (ay * w + x) * 3;
      r += tmp[pa] - tmp[pr]; g += tmp[pa + 1] - tmp[pr + 1]; b += tmp[pa + 2] - tmp[pr + 2];
    }
  }

  const out = new Float32Array(w * h * 3);
  for (let i = 0; i < w * h; i++) {
    const p4 = i * 4, p3 = i * 3;
    out[p3]     = Math.max(0, Math.min(255, src[p4]     + amount * (src[p4]     - blur[p3])));
    out[p3 + 1] = Math.max(0, Math.min(255, src[p4 + 1] + amount * (src[p4 + 1] - blur[p3 + 1])));
    out[p3 + 2] = Math.max(0, Math.min(255, src[p4 + 2] + amount * (src[p4 + 2] - blur[p3 + 2])));
  }
  return out;
}

// =========================================================
// Clean Dominant-Cluster Cell Sampling (Zero Unsharp Halos)
// =========================================================
function sampleCellColors(cols, rows) {
  const src = state.sourcePixels, sw = state.sourceW, sh = state.sourceH;
  const out = new Float32Array(cols * rows * 3);
  const useIllust = state.sampleMode === 'illust';

  for (let gy = 0; gy < rows; gy++) {
    const y0 = Math.floor((gy * sh) / rows);
    const y1 = Math.max(y0 + 1, Math.floor(((gy + 1) * sh) / rows));
    for (let gx = 0; gx < cols; gx++) {
      const x0 = Math.floor((gx * sw) / cols);
      const x1 = Math.max(x0 + 1, Math.floor(((gx + 1) * sw) / cols));
      let r, g, b;

      if (useIllust || state.sampleMode === 'sharp') {
        const buckets = new Map();
        let count = 0;
        let vivR = 0, vivG = 0, vivB = 0, vivN = 0;

        for (let y = y0; y < y1; y++) {
          const rowOff = y * sw * 4;
          for (let x = x0; x < x1; x++) {
            const p = rowOff + x * 4;
            const pr = src[p], pg = src[p + 1], pb = src[p + 2];
            count++;
            const sat = Math.max(pr, pg, pb) - Math.min(pr, pg, pb);
            if (sat > 55) { vivR += pr; vivG += pg; vivB += pb; vivN++; }

            const key = ((pr >> 5) << 10) | ((pg >> 5) << 5) | (pb >> 5);
            let entry = buckets.get(key);
            if (!entry) { entry = { r: 0, g: 0, b: 0, n: 0 }; buckets.set(key, entry); }
            entry.r += pr; entry.g += pg; entry.b += pb; entry.n++;
          }
        }

        let bestEntry = null;
        for (const e of buckets.values()) {
          if (!bestEntry || e.n > bestEntry.n) bestEntry = e;
        }
        r = bestEntry.r / bestEntry.n;
        g = bestEntry.g / bestEntry.n;
        b = bestEntry.b / bestEntry.n;

        // Relative thin-line & vivid-accent detector (keeps 1~2px anime outlines & eyes crisp!)
        if (useIllust && state.edgeBoost) {
          const domLum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
          const domSat = Math.max(r, g, b) - Math.min(r, g, b);
          let lineR = 0, lineG = 0, lineB = 0, lineN = 0;
          if (domLum > 125) {
            const lineThresh = Math.min(135, domLum - 70);
            for (let y = y0; y < y1; y++) {
              const rowOff = y * sw * 4;
              for (let x = x0; x < x1; x++) {
                const p = rowOff + x * 4;
                const pr = src[p], pg = src[p + 1], pb = src[p + 2];
                const lum = 0.2126 * pr + 0.7152 * pg + 0.0722 * pb;
                if (lum < lineThresh) { lineR += pr; lineG += pg; lineB += pb; lineN++; }
              }
            }
          }
          if (vivN >= count * 0.20 && domSat < 35) {
            r = vivR / vivN; g = vivG / vivN; b = vivB / vivN;
          } else if (lineN >= count * 0.075) {
            r = lineR / lineN; g = lineG / lineN; b = lineB / lineN;
          }
        }
      } else {
        // Pure area average (Photo mode)
        let sumR = 0, sumG = 0, sumB = 0, count = 0;
        for (let y = y0; y < y1; y++) {
          const rowOff = y * sw * 4;
          for (let x = x0; x < x1; x++) {
            const p = rowOff + x * 4;
            sumR += src[p]; sumG += src[p + 1]; sumB += src[p + 2]; count++;
          }
        }
        r = sumR / count; g = sumG / count; b = sumB / count;
      }

      const [ar, ag, ab] = adjustRgb(r, g, b);
      const oIdx = (gy * cols + gx) * 3;
      out[oIdx] = ar; out[oIdx + 1] = ag; out[oIdx + 2] = ab;
    }
  }

  return out;
}

// =========================================================
// Core Image -> Fixed 34x50 Sheet Conversion
// =========================================================
function processImage() {
  if (!state.sourceImage || !state.sourcePixels) return;
  state.cols = SHEET_COLS;
  state.rows = SHEET_ROWS;

  const maxW = SHEET_COLS * (state.artScale / 100);
  const maxH = SHEET_ROWS * (state.artScale / 100);
  const imgAspect = state.sourceW / state.sourceH;

  let artCols, artRows;
  if (maxW / maxH > imgAspect) {
    artRows = Math.max(4, Math.round(maxH));
    artCols = Math.max(4, Math.round(artRows * imgAspect));
  } else {
    artCols = Math.max(4, Math.round(maxW));
    artRows = Math.max(4, Math.round(artCols / imgAspect));
  }
  state.artCols = artCols;
  state.artRows = artRows;

  const offsetX = Math.floor((SHEET_COLS - artCols) / 2) + state.panX;
  const offsetY = Math.floor((SHEET_ROWS - artRows) / 2) + state.panY;
  gridSizeBadge.textContent = `${state.artScale}% (${artCols}×${artRows})`;

  const pixels = sampleCellColors(artCols, artRows);
  const activeColors = MARKER_PALETTE.filter((c) => state.enabledIds.has(c.id));
  const grid = new Array(SHEET_COLS * SHEET_ROWS).fill(PAPER_COLOR);
  const counts = new Map();

  for (let y = 0; y < artRows; y++) {
    for (let x = 0; x < artCols; x++) {
      const idx = (y * artCols + x) * 3;
      const r = Math.max(0, Math.min(255, pixels[idx]));
      const g = Math.max(0, Math.min(255, pixels[idx + 1]));
      const b = Math.max(0, Math.min(255, pixels[idx + 2]));
      const matched = findClosestMarker(r, g, b, activeColors);
      const sx = offsetX + x, sy = offsetY + y;
      if (sx >= 0 && sx < SHEET_COLS && sy >= 0 && sy < SHEET_ROWS) {
        grid[sy * SHEET_COLS + sx] = matched;
      }
      if (state.dither) {
        const errR = (r - matched.rgb[0]) * 0.72, errG = (g - matched.rgb[1]) * 0.72, errB = (b - matched.rgb[2]) * 0.72;
        const distribute = (nx, ny, factor) => {
          if (nx < 0 || nx >= artCols || ny < 0 || ny >= artRows) return;
          const nIdx = (ny * artCols + nx) * 3;
          pixels[nIdx] += errR * factor; pixels[nIdx + 1] += errG * factor; pixels[nIdx + 2] += errB * factor;
        };
        distribute(x + 1, y, 7 / 16);
        distribute(x - 1, y + 1, 3 / 16);
        distribute(x, y + 1, 5 / 16);
        distribute(x + 1, y + 1, 1 / 16);
      }
    }
  }

  // Smart 1-pixel despeckle (removes stray isolated boundary noise while keeping black eyes)
  const finalGrid = state.dither ? grid : grid.slice();
  if (!state.dither) {
    for (let y = 1; y < SHEET_ROWS - 1; y++) {
      for (let x = 1; x < SHEET_COLS - 1; x++) {
        const idx = y * SHEET_COLS + x;
        const cur = grid[idx];
        if (cur.id === 23) continue; // keep isolated black eye dots
        const n1 = grid[idx - 1], n2 = grid[idx + 1], n3 = grid[idx - SHEET_COLS], n4 = grid[idx + SHEET_COLS];
        if (cur !== n1 && cur !== n2 && cur !== n3 && cur !== n4) {
          const freq = new Map();
          for (const n of [n1, n2, n3, n4]) freq.set(n, (freq.get(n) || 0) + 1);
          for (const [col, cnt] of freq.entries()) {
            if (cnt >= 3) { finalGrid[idx] = col; break; }
          }
        }
      }
    }
  }

  for (let i = 0; i < finalGrid.length; i++) {
    const c = finalGrid[i];
    counts.set(c.id, (counts.get(c.id) || 0) + 1);
  }

  state.gridData = finalGrid;
  state.usedCounts = counts;
  if (state.highlightedId && !counts.has(state.highlightedId)) state.highlightedId = null;

  renderPatternCanvas();
  renderUsedColorsLegend();

  emptyState.hidden = true;
  if (artboardSheet) artboardSheet.hidden = false;
  patternCanvas.hidden = false;
  legendCard.hidden = false;
  btnCenter.disabled = state.positionLocked;
  btnCompare.disabled = false;
  btnDownloadColor.disabled = false;
  btnDownloadBlank.disabled = false;
  btnPrint.disabled = false;

  const markerCount = [...counts.keys()].filter((id) => id !== PAPER_COLOR.id).length;
  canvasStatus.textContent = T.statusFmt(SHEET_COLS, SHEET_ROWS, state.artScale, markerCount, state.positionLocked);
  syncLockUI();
}

// =========================================================
// Render Pattern Canvas
// =========================================================
function drawGridToContext(targetCtx, cellSize, options) {
  const { cols, rows, gridData } = state;
  const { showGrid, showNumbers, outlineMode, highlightId } = options;
  const width = cols * cellSize, height = rows * cellSize;
  targetCtx.fillStyle = '#FFFFFF';
  targetCtx.fillRect(0, 0, width, height);

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const color = gridData[y * cols + x];
      const px = x * cellSize, py = y * cellSize;
      const isDimmed = highlightId !== null && color.id !== highlightId;
      if (outlineMode) {
        targetCtx.fillStyle = highlightId === color.id ? '#FFF2E8' : '#FFFFFF';
        targetCtx.fillRect(px, py, cellSize, cellSize);
      } else {
        targetCtx.fillStyle = color.hex;
        targetCtx.fillRect(px, py, cellSize, cellSize);
        if (isDimmed) {
          targetCtx.fillStyle = 'rgba(255, 255, 255, 0.8)';
          targetCtx.fillRect(px, py, cellSize, cellSize);
        }
      }
    }
  }

  if (showGrid || outlineMode) {
    targetCtx.strokeStyle = outlineMode ? '#A0A0A0' : 'rgba(0, 0, 0, 0.14)';
    targetCtx.lineWidth = Math.max(1, cellSize * 0.03);
    targetCtx.beginPath();
    for (let x = 0; x <= cols; x++) { const px = Math.round(x * cellSize) + 0.5; targetCtx.moveTo(px, 0); targetCtx.lineTo(px, height); }
    for (let y = 0; y <= rows; y++) { const py = Math.round(y * cellSize) + 0.5; targetCtx.moveTo(0, py); targetCtx.lineTo(width, py); }
    targetCtx.stroke();
    if (cols >= 15 || rows >= 15) {
      targetCtx.strokeStyle = outlineMode ? '#444444' : 'rgba(0, 0, 0, 0.34)';
      targetCtx.lineWidth = Math.max(1.2, cellSize * 0.05);
      targetCtx.beginPath();
      for (let x = 5; x < cols; x += 5) { const px = Math.round(x * cellSize) + 0.5; targetCtx.moveTo(px, 0); targetCtx.lineTo(px, height); }
      for (let y = 5; y < rows; y += 5) { const py = Math.round(y * cellSize) + 0.5; targetCtx.moveTo(0, py); targetCtx.lineTo(width, py); }
      targetCtx.stroke();
    }
  }

  if (showNumbers || outlineMode) {
    const fontSize = Math.max(8, Math.floor(cellSize * 0.42));
    targetCtx.font = `700 ${fontSize}px 'Plus Jakarta Sans', 'Noto Sans KR', sans-serif`;
    targetCtx.textAlign = 'center';
    targetCtx.textBaseline = 'middle';
    for (let y = 0; y < rows; y++) {
      for (let x = 0; x < cols; x++) {
        const color = gridData[y * cols + x];
        if (color.isPaper) continue;
        const isDimmed = highlightId !== null && color.id !== highlightId;
        if (isDimmed && !outlineMode) continue;
        const cx = x * cellSize + cellSize / 2, cy = y * cellSize + cellSize / 2 + 0.5;
        targetCtx.fillStyle = outlineMode ? (isDimmed ? '#CCCCCC' : '#222222') : color.textColor;
        targetCtx.fillText(String(color.id), cx, cy);
      }
    }
  }
}

function renderPatternCanvas() {
  if (!state.gridData.length) return;
  const maxDim = Math.max(state.cols, state.rows);
  const cellSize = Math.max(14, Math.min(44, Math.floor(880 / maxDim)));
  patternCanvas.width = state.cols * cellSize;
  patternCanvas.height = state.rows * cellSize;
  drawGridToContext(ctx, cellSize, {
    showGrid: state.showGrid,
    showNumbers: state.showNumbers,
    outlineMode: state.outlineMode,
    highlightId: state.highlightedId,
  });
}

// =========================================================
// Used Colors Legend
// =========================================================
function renderUsedColorsLegend() {
  const used = MARKER_PALETTE.filter((c) => state.usedCounts.has(c.id)).sort((a, b) => a.id - b.id);
  const totalCells = SHEET_COLS * SHEET_ROWS;
  usedColorCount.textContent = used.length;
  btnClearHighlight.hidden = state.highlightedId === null;
  usedColorsList.innerHTML = '';
  used.forEach((color) => {
    const count = state.usedCounts.get(color.id);
    const pct = Math.max(2, Math.round((count / totalCells) * 100));
    const barColor = color.isPaper ? '#cbd5e1' : color.hex;
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'legend-chip' + (state.highlightedId === color.id ? ' active' : '');
    chip.innerHTML = `
      <span class="legend-dot" style="background:${color.hex}; color:${color.textColor}">
        ${color.id}
      </span>
      <span class="legend-info">
        <span class="legend-name-row">
          <span class="legend-name">${color.name}</span>
          <span class="legend-count">${count}${T.cellUnit}</span>
        </span>
        <span class="legend-bar"><span class="legend-bar-fill" style="width:${pct}%; background:${barColor}"></span></span>
      </span>
    `;
    chip.addEventListener('click', () => {
      state.highlightedId = state.highlightedId === color.id ? null : color.id;
      renderPatternCanvas();
      renderUsedColorsLegend();
    });
    usedColorsList.appendChild(chip);
  });
}

btnClearHighlight.addEventListener('click', () => {
  state.highlightedId = null;
  renderPatternCanvas();
  renderUsedColorsLegend();
});

// =========================================================
// Export Printable Pattern PNG (KO / EN)
// =========================================================
function exportPatternPNG(isBlankOutline) {
  if (!state.gridData.length) return;
  const padding = 48, headerHeight = 68;
  const maxDim = Math.max(state.cols, state.rows);
  const cellSize = Math.max(20, Math.min(48, Math.floor(1120 / maxDim)));
  const gridW = state.cols * cellSize, gridH = state.rows * cellSize;
  const used = MARKER_PALETTE.filter((c) => state.usedCounts.has(c.id)).sort((a, b) => a.id - b.id);
  const legendCols = Math.max(3, Math.min(5, Math.floor(Math.max(gridW, 640) / 168)));
  const legendRows = Math.ceil(used.length / legendCols);
  const legendItemH = 40;
  const legendHeight = 46 + legendRows * legendItemH + 20;
  const totalW = Math.max(gridW + padding * 2, 740);
  const totalH = padding + headerHeight + gridH + 32 + legendHeight + padding;

  const out = document.createElement('canvas');
  out.width = totalW; out.height = totalH;
  const octx = out.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, totalW, totalH);
  octx.fillStyle = '#1C1B18';
  octx.font = "700 25px 'Plus Jakarta Sans', 'Noto Sans KR', sans-serif";
  octx.textAlign = 'left'; octx.textBaseline = 'top';
  octx.fillText(isBlankOutline ? T.exportBlankTitle : T.exportColorTitle, padding, padding);
  octx.fillStyle = '#666158';
  octx.font = "500 15px 'Plus Jakarta Sans', 'Noto Sans KR', sans-serif";
  octx.fillText(T.exportMeta(state.cols, state.rows, used.length), padding, padding + 34);

  const gridOffsetX = Math.floor((totalW - gridW) / 2);
  const gridOffsetY = padding + headerHeight;
  octx.save();
  octx.translate(gridOffsetX, gridOffsetY);
  drawGridToContext(octx, cellSize, {
    showGrid: true,
    showNumbers: isBlankOutline ? true : state.showNumbers,
    outlineMode: isBlankOutline,
    highlightId: null,
  });
  octx.restore();
  octx.strokeStyle = '#333333'; octx.lineWidth = 2;
  octx.strokeRect(gridOffsetX, gridOffsetY, gridW, gridH);

  const legendTop = gridOffsetY + gridH + 32;
  octx.fillStyle = '#1C1B18';
  octx.font = "700 17px 'Plus Jakarta Sans', 'Noto Sans KR', sans-serif";
  octx.textAlign = 'left'; octx.textBaseline = 'top';
  octx.fillText(T.exportLegendTitle, padding, legendTop);

  const itemW = (totalW - padding * 2) / legendCols;
  used.forEach((color, i) => {
    const col = i % legendCols, row = Math.floor(i / legendCols);
    const x = padding + col * itemW, y = legendTop + 36 + row * legendItemH;
    octx.beginPath(); octx.arc(x + 14, y + 14, 13, 0, Math.PI * 2);
    octx.fillStyle = color.hex; octx.fill();
    octx.strokeStyle = 'rgba(0,0,0,0.25)'; octx.lineWidth = 1.5; octx.stroke();
    octx.fillStyle = color.textColor;
    octx.font = "700 12px 'Plus Jakarta Sans', 'Noto Sans KR', sans-serif";
    octx.textAlign = 'center'; octx.textBaseline = 'middle';
    octx.fillText(String(color.id), x + 14, y + 14.5);
    octx.fillStyle = '#1C1B18';
    octx.font = "600 13px 'Plus Jakarta Sans', 'Noto Sans KR', sans-serif";
    octx.textAlign = 'left'; octx.textBaseline = 'middle';
    octx.fillText(`${color.name} (${state.usedCounts.get(color.id)})`, x + 34, y + 14.5);
  });

  const suffix = isBlankOutline ? T.exportBlankSuffix : T.exportColorSuffix;
  const link = document.createElement('a');
  link.download = `${state.imageName}_${state.cols}x${state.rows}_${suffix}.png`;
  link.href = out.toDataURL('image/png');
  link.click();
}

// =========================================================
// Download Exact A4 Blank Worksheet Template (34 x 50, KO / EN)
// =========================================================
function downloadBlankWorksheetPNG() {
  const W = 1654, H = 2339;
  const out = document.createElement('canvas');
  out.width = W; out.height = H;
  const octx = out.getContext('2d');
  octx.fillStyle = '#FFFFFF';
  octx.fillRect(0, 0, W, H);

  const marginX = 78, topY = 108;
  octx.fillStyle = '#222222';
  octx.textAlign = 'left'; octx.textBaseline = 'top';
  octx.font = "500 28px 'Plus Jakarta Sans', 'Noto Sans KR', 'Malgun Gothic', sans-serif";
  octx.fillText(T.wsSubject, marginX, topY);
  octx.font = "700 54px 'Plus Jakarta Sans', 'Noto Sans KR', 'Malgun Gothic', sans-serif";
  octx.fillText(T.wsTitle, marginX, topY + 42);

  octx.textAlign = 'right'; octx.textBaseline = 'bottom';
  octx.font = "400 30px 'Plus Jakarta Sans', 'Noto Sans KR', 'Malgun Gothic', sans-serif";
  const gridTop = 286;
  octx.fillText(T.wsStudent, W - marginX, gridTop - 18);

  const gridW = W - marginX * 2, gridH = H - gridTop - 110;
  const cellW = gridW / SHEET_COLS, cellH = gridH / SHEET_ROWS;
  octx.strokeStyle = '#222222'; octx.lineWidth = 2;
  octx.beginPath();
  for (let x = 0; x <= SHEET_COLS; x++) {
    const px = Math.round(marginX + x * cellW) + 0.5;
    octx.moveTo(px, gridTop); octx.lineTo(px, gridTop + gridH);
  }
  for (let y = 0; y <= SHEET_ROWS; y++) {
    const py = Math.round(gridTop + y * cellH) + 0.5;
    octx.moveTo(marginX, py); octx.lineTo(marginX + gridW, py);
  }
  octx.stroke();
  octx.lineWidth = 3;
  octx.strokeRect(marginX, gridTop, gridW, gridH);

  const link = document.createElement('a');
  link.download = T.wsFilename(SHEET_COLS, SHEET_ROWS);
  link.href = out.toDataURL('image/png');
  link.click();
}

// =========================================================
// Image Loading & Sample Generators
// =========================================================
function loadImageFromSrc(src, name = 'pixel-pattern', opts = {}) {
  const img = new Image();
  img.onload = () => {
    state.sourceImage = img;
    state.imageName = name.replace(/\.[^.]+$/, '');
    state.isSampleImage = Boolean(opts.isSample);
    if (!opts.preservePan) {
      state.panX = 0;
      state.panY = 0;
    }
    originalPreview.src = src;
    cacheSourcePixels(img);
    processImage();
    if (!opts.skipSave) scheduleSaveState();
  };
  img.src = src;
}

function handleFile(file) {
  if (!file || !file.type.startsWith('image/')) return;
  const reader = new FileReader();
  reader.onload = (e) => loadImageFromSrc(e.target.result, file.name, { isSample: false });
  reader.readAsDataURL(file);
}

function generateSampleDataUrl(type) {
  const c = document.createElement('canvas');
  c.width = 320; c.height = 320;
  const g = c.getContext('2d');
  if (type === 'cat') {
    g.fillStyle = '#E8F7FF'; g.fillRect(0, 0, 320, 320);
    g.fillStyle = '#FF9A3C';
    g.beginPath(); g.moveTo(65, 130); g.lineTo(85, 45); g.lineTo(145, 95); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(255, 130); g.lineTo(235, 45); g.lineTo(175, 95); g.closePath(); g.fill();
    g.fillStyle = '#FF99BC';
    g.beginPath(); g.moveTo(82, 118); g.lineTo(94, 68); g.lineTo(130, 100); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(238, 118); g.lineTo(226, 68); g.lineTo(190, 100); g.closePath(); g.fill();
    g.fillStyle = '#FF9A3C'; g.beginPath(); g.arc(160, 175, 105, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#C86419'; g.fillRect(150, 72, 20, 42); g.fillRect(122, 80, 16, 32); g.fillRect(182, 80, 16, 32);
    g.fillStyle = '#FFF3DF'; g.beginPath(); g.ellipse(160, 205, 58, 42, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1C1C1E'; g.beginPath(); g.arc(118, 165, 14, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(202, 165, 14, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FFFFFF'; g.beginPath(); g.arc(113, 160, 5, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(197, 160, 5, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#FF5C8D'; g.beginPath(); g.moveTo(148, 190); g.lineTo(172, 190); g.lineTo(160, 205); g.closePath(); g.fill();
    g.strokeStyle = '#4B2A1A'; g.lineWidth = 6;
    g.beginPath(); g.arc(146, 212, 14, 0, Math.PI); g.stroke();
    g.beginPath(); g.arc(174, 212, 14, 0, Math.PI); g.stroke();
    g.fillStyle = '#FF8DB3'; g.beginPath(); g.arc(88, 198, 14, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(232, 198, 14, 0, Math.PI * 2); g.fill();
  } else if (type === 'rainbow') {
    g.fillStyle = '#BCEBFF'; g.fillRect(0, 0, 320, 320);
    g.fillStyle = '#FFE01B'; g.beginPath(); g.arc(260, 62, 34, 0, Math.PI * 2); g.fill();
    const bands = ['#E52521', '#FF8A1A', '#FFE01B', '#1FA149', '#1D63DC', '#7736AD', '#BCEBFF'];
    bands.forEach((col, i) => { g.fillStyle = col; g.beginPath(); g.arc(160, 240, 142 - i * 16, Math.PI, 0); g.fill(); });
    g.fillStyle = '#8FD129'; g.fillRect(0, 238, 320, 82);
    g.fillStyle = '#FFFFFF';
    const drawCloud = (cx, cy) => { g.beginPath(); g.arc(cx, cy, 28, 0, Math.PI * 2); g.arc(cx - 26, cy + 8, 22, 0, Math.PI * 2); g.arc(cx + 26, cy + 8, 22, 0, Math.PI * 2); g.fill(); };
    drawCloud(68, 235); drawCloud(252, 235);
  } else {
    g.fillStyle = '#D9F4FF'; g.fillRect(0, 0, 320, 320);
    g.fillStyle = '#1FA149'; g.fillRect(148, 195, 24, 125);
    g.beginPath(); g.ellipse(112, 260, 38, 18, -0.45, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(208, 245, 38, 18, 0.45, 0, Math.PI * 2); g.fill();
    for (let i = 0; i < 12; i++) {
      const ang = (i * Math.PI * 2) / 12;
      g.save(); g.translate(160, 140); g.rotate(ang);
      g.fillStyle = i % 2 === 0 ? '#FFE01B' : '#FFB84D';
      g.beginPath(); g.ellipse(0, -76, 22, 42, 0, 0, Math.PI * 2); g.fill(); g.restore();
    }
    g.fillStyle = '#6B3E20'; g.beginPath(); g.arc(160, 140, 56, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#1C1C1E'; g.beginPath(); g.arc(140, 132, 8, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(180, 132, 8, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#FFE01B'; g.lineWidth = 6;
    g.beginPath(); g.arc(160, 144, 20, 0.15 * Math.PI, 0.85 * Math.PI); g.stroke();
  }
  return c.toDataURL('image/png');
}

// =========================================================
// Event Listeners
// =========================================================
dropZone.addEventListener('click', () => fileInput.click());
dropZone.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fileInput.click(); } });
fileInput.addEventListener('change', (e) => { if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]); });
dropZone.addEventListener('dragover', (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); });
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));
dropZone.addEventListener('drop', (e) => { e.preventDefault(); dropZone.classList.remove('drag-over'); if (e.dataTransfer.files && e.dataTransfer.files[0]) handleFile(e.dataTransfer.files[0]); });

document.querySelectorAll('.chip-btn').forEach((btn) => {
  btn.addEventListener('click', () => loadImageFromSrc(generateSampleDataUrl(btn.dataset.sample), 'sample-' + btn.dataset.sample, { isSample: true }));
});

document.querySelectorAll('.seg-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.seg-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    state.sampleMode = btn.dataset.sampleMode;
    if (state.sourceImage) processImage();
    scheduleSaveState();
  });
});

function formatSignedPct(v) { return (v > 0 ? '+' : '') + v + '%'; }
function updateRangeFill(el) {
  if (!el) return;
  const min = parseFloat(el.min) || 0;
  const max = parseFloat(el.max) || 100;
  const val = parseFloat(el.value) || 0;
  el.style.setProperty('--pct', `${((val - min) / (max - min)) * 100}%`);
}
function syncTuningLabels() {
  satVal.textContent = formatSignedPct(state.saturation);
  conVal.textContent = formatSignedPct(state.contrast);
  briVal.textContent = formatSignedPct(state.brightness);
  [pixelSlider, satSlider, conSlider, briSlider].forEach(updateRangeFill);
}

satSlider.addEventListener('input', (e) => { state.saturation = parseInt(e.target.value, 10); syncTuningLabels(); if (state.sourceImage) processImage(); scheduleSaveState(); });
conSlider.addEventListener('input', (e) => { state.contrast = parseInt(e.target.value, 10); syncTuningLabels(); if (state.sourceImage) processImage(); scheduleSaveState(); });
briSlider.addEventListener('input', (e) => { state.brightness = parseInt(e.target.value, 10); syncTuningLabels(); if (state.sourceImage) processImage(); scheduleSaveState(); });

btnResetTuning.addEventListener('click', () => {
  state.saturation = 15; state.contrast = 0; state.brightness = 0;
  satSlider.value = 15; conSlider.value = 0; briSlider.value = 0;
  syncTuningLabels(); if (state.sourceImage) processImage();
  scheduleSaveState();
});

pixelSlider.addEventListener('input', (e) => {
  state.artScale = parseInt(e.target.value, 10);
  updateRangeFill(pixelSlider);
  if (state.sourceImage) processImage();
  else gridSizeBadge.textContent = state.artScale + '%';
  scheduleSaveState();
});

optEdge.addEventListener('change', (e) => { state.edgeBoost = e.target.checked; if (state.sourceImage) processImage(); scheduleSaveState(); });
optGrid.addEventListener('change', (e) => { state.showGrid = e.target.checked; renderPatternCanvas(); scheduleSaveState(); });
optNumbers.addEventListener('change', (e) => { state.showNumbers = e.target.checked; renderPatternCanvas(); scheduleSaveState(); });
optOutline.addEventListener('change', (e) => { state.outlineMode = e.target.checked; renderPatternCanvas(); scheduleSaveState(); });
optDither.addEventListener('change', (e) => { state.dither = e.target.checked; if (state.sourceImage) processImage(); scheduleSaveState(); });

optLock.addEventListener('change', (e) => {
  state.positionLocked = e.target.checked;
  syncLockUI();
  if (state.sourceImage) {
    const markerCount = [...state.usedCounts.keys()].filter((id) => id !== PAPER_COLOR.id).length;
    canvasStatus.textContent = T.statusFmt(SHEET_COLS, SHEET_ROWS, state.artScale, markerCount, state.positionLocked);
  }
  scheduleSaveState();
});

btnClearSave.addEventListener('click', () => {
  if (!confirm(T.confirmReset)) return;
  try { localStorage.removeItem(STORAGE_KEY); } catch (_) {}
  location.reload();
});

const showOriginal = () => { if (!state.sourceImage) return; patternCanvas.hidden = true; originalPreview.hidden = false; };
const showPattern = () => { if (!state.sourceImage) return; originalPreview.hidden = true; patternCanvas.hidden = false; };
btnCompare.addEventListener('mousedown', showOriginal);
btnCompare.addEventListener('mouseup', showPattern);
btnCompare.addEventListener('mouseleave', showPattern);
btnCompare.addEventListener('touchstart', (e) => { e.preventDefault(); showOriginal(); });
btnCompare.addEventListener('touchend', showPattern);

btnCenter.addEventListener('click', () => {
  if (!state.sourceImage || state.positionLocked) return;
  state.panX = 0; state.panY = 0;
  processImage();
  scheduleSaveState();
});

// Drag on canvas to pan drawing position inside the 34x50 sheet (disabled when locked)
let dragInfo = null;
patternCanvas.style.cursor = 'grab';
patternCanvas.title = T.dragTitle;

patternCanvas.addEventListener('pointerdown', (e) => {
  if (!state.sourceImage || state.positionLocked) return;
  const rect = patternCanvas.getBoundingClientRect();
  dragInfo = { startX: e.clientX, startY: e.clientY, origPanX: state.panX, origPanY: state.panY, cellPx: rect.width / SHEET_COLS };
  patternCanvas.setPointerCapture(e.pointerId);
  patternCanvas.style.cursor = 'grabbing';
});

patternCanvas.addEventListener('pointermove', (e) => {
  if (!dragInfo || state.positionLocked) return;
  const dx = Math.round((e.clientX - dragInfo.startX) / dragInfo.cellPx);
  const dy = Math.round((e.clientY - dragInfo.startY) / dragInfo.cellPx);
  const nextX = dragInfo.origPanX + dx, nextY = dragInfo.origPanY + dy;
  if (nextX !== state.panX || nextY !== state.panY) {
    state.panX = nextX; state.panY = nextY;
    processImage();
  }
});

const endDrag = () => {
  if (dragInfo) scheduleSaveState();
  dragInfo = null;
  patternCanvas.style.cursor = state.positionLocked ? 'default' : 'grab';
};
patternCanvas.addEventListener('pointerup', endDrag);
patternCanvas.addEventListener('pointercancel', endDrag);
patternCanvas.addEventListener('dblclick', () => {
  if (!state.sourceImage || state.positionLocked) return;
  state.panX = 0; state.panY = 0;
  processImage();
  scheduleSaveState();
});

btnDownloadSheet.addEventListener('click', downloadBlankWorksheetPNG);
btnDownloadColor.addEventListener('click', () => exportPatternPNG(false));
btnDownloadBlank.addEventListener('click', () => exportPatternPNG(true));
btnPrint.addEventListener('click', () => window.print());

syncTuningLabels();
renderPaletteUI();
syncLockUI();
const restoredImage = restoreStateFromLocal();
if (!restoredImage) {
  loadImageFromSrc(generateSampleDataUrl('cat'), 'sample-cat', { isSample: true, skipSave: true });
}
