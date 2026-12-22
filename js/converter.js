/**
 * Universal File Converter — Client-side engine (EN / IT)
 *
 * Real zero-dependency conversions performed in the browser:
 *  - Image  -> png, jpg, webp, bmp (true 24-bit), ico (PNG-in-ICO), svg, pdf
 *  - Text   -> txt, md, html, csv, json, pdf, rtf (plain) + extension export
 *  - Code   -> txt, md (fenced), html (readable), json (wrapped), pdf, c, cpp, h, cs, py, js, ts, css, sh, xml, yaml
 *  - Audio  -> wav (16-bit PCM RIFF via Web Audio API decodeAudioData)
 *  - Video  -> png / jpg / webp frame snapshot (captures current/first frame)
 *
 * Formats that require heavy codecs or binary document parsers (mp3 encoding,
 * mp4, mov, webm, gif encoding, m4a encoding, flac, ogg, aac, docx) are listed
 * transparently in the UI as "planned" (requiring FFmpeg.wasm or a backend).
 */
(function () {
  'use strict';

  const CV_I18N = {
    en: {
      pageTitle: 'File Converter — Andrea Zefi',
      title: 'Universal File Converter',
      subtitle: 'Convert audio, video, text, code, image, and PDF files locally in your browser. Nothing is uploaded to any server.',
      modeFile: 'file',
      modePaste: 'paste text',
      dropTitle: 'Drop a file here or click to browse',
      dropHint: 'audio · video · text · code · image · pdf',
      metaLeft: 'local / client-side',
      metaRight: 'no upload',
      pasteFilenameLabel: 'source name',
      pastePlaceholder: 'Paste text, JSON, CSV, Markdown, or source code here...',
      specName: 'File',
      specCat: 'Category',
      specSize: 'Size',
      targetTitle: 'Output format',
      qualityLabel: 'Quality',
      resizeLabel: 'Max width (px, optional)',
      jsonMinify: 'Minify JSON output',
      convertBtn: 'Convert & download',
      resetBtn: 'Reset',
      downloadBtn: 'Download file',
      matrixHeading: 'Supported formats',
      matrixNote: 'Outlined formats convert natively inside the browser with no server. Other formats are planned for FFmpeg.wasm or a backend service.',
      legendNative: 'native (client-side)',
      legendPlanned: 'planned (requires WASM / backend)',
      tagNative: 'native',
      tagPlanned: 'planned',
      tagFrame: 'frame',
      catAll: 'All',
      catAudio: 'Audio',
      catVideo: 'Video',
      catText: 'Text',
      catCode: 'Code',
      catImage: 'Image',
      catGeneral: 'General',
      noteAudio: 'Decodes browser-supported audio to 16-bit PCM WAV. MP3/AAC/FLAC/OGG/M4A encoding needs FFmpeg.wasm.',
      noteVideo: 'Exports a video frame as PNG/JPG/WebP. Full MP4/GIF/MOV/WebM/M4A transcoding needs FFmpeg.wasm.',
      noteText: 'Direct TXT, MD, CSV, HTML, JSON, RTF (plain), and PDF export. Binary DOCX writing needs a library/backend.',
      noteCode: 'Convert between code extensions, wrap in Markdown/HTML/JSON, or export clean monospace PDF.',
      noteImage: 'True Canvas conversion to PNG, JPG, WebP, BMP, ICO, SVG wrapper, and PDF. IMAP is not an image format (use BMP/WebP/PNG).',
      noteGeneral: 'Generate real PDF documents from images, text, or source code with zero external dependencies.',
      statusReady: 'Ready. Pick an output format and click Convert & download.',
      statusWorking: 'Converting locally...',
      statusDone: 'Converted {from} to .{to} successfully.',
      statusNoInput: 'Choose a file or paste text first.',
      statusNoTarget: 'Select a target output format.',
      statusPlanned: '.{to} encoding requires FFmpeg.wasm or a backend service and is not yet available in this static front end.',
      statusPdfInput: 'PDF-to-other extraction requires PDF.js / server tooling. You can currently export images, text, and code TO PDF.',
      statusDocxInput: 'Binary .docx parsing requires a dedicated library (e.g., mammoth.js). Export text/code to .txt, .md, .html, or .pdf instead.',
      statusError: 'Could not convert this file: {msg}',
      statusFrameInfo: 'Video snapshot: captured a frame at {time}s as .{to}.'
    },
    it: {
      pageTitle: 'Convertitore File — Andrea Zefi',
      title: 'Convertitore File Universale',
      subtitle: 'Converti file audio, video, testo, codice, immagini e PDF direttamente nel browser. Nessun file viene caricato su server.',
      modeFile: 'file',
      modePaste: 'incolla testo',
      dropTitle: 'Trascina un file qui o clicca per scegliere',
      dropHint: 'audio · video · testo · codice · immagini · pdf',
      metaLeft: 'locale / client-side',
      metaRight: 'nessun upload',
      pasteFilenameLabel: 'nome sorgente',
      pastePlaceholder: 'Incolla qui testo, JSON, CSV, Markdown o codice sorgente...',
      specName: 'File',
      specCat: 'Categoria',
      specSize: 'Dimensione',
      targetTitle: 'Formato di output',
      qualityLabel: 'Qualità',
      resizeLabel: 'Larghezza max (px, opzionale)',
      jsonMinify: 'Minimizza output JSON',
      convertBtn: 'Converti e scarica',
      resetBtn: 'Azzera',
      downloadBtn: 'Scarica file',
      matrixHeading: 'Formati supportati',
      matrixNote: 'I formati con bordo evidenziato si convertono nativamente nel browser. Gli altri richiedono FFmpeg.wasm o un backend.',
      legendNative: 'nativo (client-side)',
      legendPlanned: 'previsto (richiede WASM / backend)',
      tagNative: 'nativo',
      tagPlanned: 'previsto',
      tagFrame: 'frame',
      catAll: 'Tutti',
      catAudio: 'Audio',
      catVideo: 'Video',
      catText: 'Testo',
      catCode: 'Codice',
      catImage: 'Immagini',
      catGeneral: 'Generale',
      noteAudio: 'Decodifica audio supportati dal browser in WAV PCM 16-bit. L\'encoding MP3/AAC/FLAC/OGG/M4A richiede FFmpeg.wasm.',
      noteVideo: 'Esporta un fotogramma video come PNG/JPG/WebP. La transcodifica completa MP4/GIF/MOV/WebM/M4A richiede FFmpeg.wasm.',
      noteText: 'Esportazione diretta TXT, MD, CSV, HTML, JSON, RTF (testo) e PDF. La scrittura DOCX binaria richiede una libreria/backend.',
      noteCode: 'Converti tra estensioni di codice, incapsula in Markdown/HTML/JSON o esporta un PDF monospace pulito.',
      noteImage: 'Conversione reale via Canvas in PNG, JPG, WebP, BMP, ICO, wrapper SVG e PDF. IMAP non è un formato immagine (usa BMP/WebP/PNG).',
      noteGeneral: 'Genera documenti PDF reali da immagini, testo o codice sorgente senza librerie esterne.',
      statusReady: 'Pronto. Scegli un formato di output e premi Converti e scarica.',
      statusWorking: 'Conversione locale in corso...',
      statusDone: 'Convertito {from} in .{to} con successo.',
      statusNoInput: 'Seleziona un file o incolla del testo prima di continuare.',
      statusNoTarget: 'Seleziona un formato di destinazione.',
      statusPlanned: 'La codifica .{to} richiede FFmpeg.wasm o un backend e non è ancora disponibile in questo front-end statico.',
      statusPdfInput: 'L\'estrazione da PDF richiede PDF.js / server. Al momento puoi esportare immagini, testo e codice VERSO PDF.',
      statusDocxInput: 'La lettura binaria di .docx richiede una libreria dedicata (es. mammoth.js). Usa .txt, .md, .html o .pdf.',
      statusError: 'Impossibile convertire questo file: {msg}',
      statusFrameInfo: 'Istantanea video: catturato un fotogramma a {time}s in .{to}.'
    }
  };

  const CATEGORIES = {
    audio: {
      labelKey: 'catAudio',
      noteKey: 'noteAudio',
      accepts: ['mp3', 'wav', 'ogg', 'flac', 'aac', 'm4a'],
      targets: [
        { ext: 'wav', native: true },
        { ext: 'mp3', native: false },
        { ext: 'm4a', native: false },
        { ext: 'ogg', native: false },
        { ext: 'flac', native: false },
        { ext: 'aac', native: false }
      ]
    },
    video: {
      labelKey: 'catVideo',
      noteKey: 'noteVideo',
      accepts: ['mp4', 'webm', 'gif', 'mov', 'm4a', 'mkv'],
      targets: [
        { ext: 'png', native: true, tagKey: 'tagFrame' },
        { ext: 'jpg', native: true, tagKey: 'tagFrame' },
        { ext: 'webp', native: true, tagKey: 'tagFrame' },
        { ext: 'wav', native: true },
        { ext: 'mp4', native: false },
        { ext: 'gif', native: false },
        { ext: 'm4a', native: false },
        { ext: 'webm', native: false }
      ]
    },
    text: {
      labelKey: 'catText',
      noteKey: 'noteText',
      accepts: ['txt', 'md', 'csv', 'html', 'rtf', 'docx'],
      targets: [
        { ext: 'txt', native: true },
        { ext: 'pdf', native: true },
        { ext: 'md', native: true },
        { ext: 'html', native: true },
        { ext: 'csv', native: true },
        { ext: 'json', native: true },
        { ext: 'rtf', native: true },
        { ext: 'docx', native: false }
      ]
    },
    code: {
      labelKey: 'catCode',
      noteKey: 'noteCode',
      accepts: ['c', 'cpp', 'h', 'cs', 'py', 'js', 'ts', 'json', 'html', 'css', 'sh', 'xml', 'yaml', 'yml'],
      targets: [
        { ext: 'txt', native: true },
        { ext: 'pdf', native: true },
        { ext: 'html', native: true },
        { ext: 'md', native: true },
        { ext: 'json', native: true },
        { ext: 'c', native: true },
        { ext: 'cpp', native: true },
        { ext: 'cs', native: true },
        { ext: 'py', native: true },
        { ext: 'js', native: true },
        { ext: 'css', native: true },
        { ext: 'sh', native: true },
        { ext: 'csv', native: true },
        { ext: 'xml', native: true }
      ]
    },
    image: {
      labelKey: 'catImage',
      noteKey: 'noteImage',
      accepts: ['jpg', 'jpeg', 'png', 'webp', 'bmp', 'gif', 'svg', 'ico', 'avif'],
      targets: [
        { ext: 'png', native: true },
        { ext: 'jpg', native: true },
        { ext: 'webp', native: true },
        { ext: 'bmp', native: true },
        { ext: 'ico', native: true },
        { ext: 'svg', native: true },
        { ext: 'pdf', native: true },
        { ext: 'gif', native: false }
      ]
    },
    general: {
      labelKey: 'catGeneral',
      noteKey: 'noteGeneral',
      accepts: ['pdf'],
      targets: [
        { ext: 'pdf', native: true }
      ]
    }
  };

  const state = {
    lang: document.documentElement.getAttribute('lang') === 'it' ? 'it' : 'en',
    inputMode: 'file', // 'file' | 'paste'
    activeCategory: 'all',
    detectedCategory: null,
    file: null,
    fileExt: '',
    selectedTarget: null,
    previewUrl: null,
    resultUrl: null
  };

  const dom = {};

  function t(key, vars) {
    const dict = CV_I18N[state.lang] || CV_I18N.en;
    let str = dict[key] || CV_I18N.en[key] || key;
    if (vars) {
      Object.entries(vars).forEach(([k, v]) => {
        str = str.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      });
    }
    return str;
  }

  function escapeHtml(val) {
    return String(val)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatBytes(bytes) {
    if (bytes === 0) return '0 B';
    const units = ['B', 'KB', 'MB', 'GB'];
    const i = Math.min(units.length - 1, Math.floor(Math.log(bytes) / Math.log(1024)));
    return `${(bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
  }

  function getExt(filename) {
    const idx = filename.lastIndexOf('.');
    return idx >= 0 ? filename.slice(idx + 1).toLowerCase() : '';
  }

  function getBaseName(filename) {
    const idx = filename.lastIndexOf('.');
    return idx >= 0 ? filename.slice(0, idx) : filename;
  }

  function detectCategory(file) {
    const ext = getExt(file.name);
    const mime = (file.type || '').toLowerCase();

    if (ext === 'pdf' || mime === 'application/pdf') return 'general';
    if (CATEGORIES.image.accepts.includes(ext) || mime.startsWith('image/')) return 'image';
    if (ext === 'm4a' && mime.startsWith('video/')) return 'video';
    if (CATEGORIES.audio.accepts.includes(ext) || mime.startsWith('audio/')) return 'audio';
    if (CATEGORIES.video.accepts.includes(ext) || mime.startsWith('video/')) return 'video';
    if (ext === 'docx' || ext === 'rtf' || ext === 'txt' || ext === 'md' || ext === 'csv') return 'text';
    if (CATEGORIES.code.accepts.includes(ext)) return 'code';
    if (mime.startsWith('text/') || mime === 'application/json') return 'text';
    return 'text';
  }

  function setStatus(text, kind) {
    dom.status.textContent = text;
    dom.status.className = 'converter-status' + (kind ? ` is-${kind}` : '');
  }

  function revokeUrl(key) {
    if (state[key]) {
      URL.revokeObjectURL(state[key]);
      state[key] = null;
    }
  }

  /* ------------------------------------------------------------------------
   * Pure-JS Encoders (BMP, ICO, WAV, Minimal PDF 1.4)
   * ------------------------------------------------------------------------ */
  function canvasToBmpBlob(canvas) {
    const ctx = canvas.getContext('2d');
    const { width, height } = canvas;
    const { data } = ctx.getImageData(0, 0, width, height);
    const rowSize = Math.floor((24 * width + 31) / 32) * 4;
    const pixelArraySize = rowSize * height;
    const fileSize = 54 + pixelArraySize;
    const buffer = new ArrayBuffer(fileSize);
    const view = new DataView(buffer);

    // BMP File Header
    view.setUint8(0, 0x42); // 'B'
    view.setUint8(1, 0x4d); // 'M'
    view.setUint32(2, fileSize, true);
    view.setUint32(10, 54, true);

    // DIB Header (BITMAPINFOHEADER)
    view.setUint32(14, 40, true);
    view.setInt32(18, width, true);
    view.setInt32(22, height, true); // positive = bottom-up
    view.setUint16(26, 1, true);
    view.setUint16(28, 24, true);
    view.setUint32(34, pixelArraySize, true);

    let offset = 54;
    for (let y = height - 1; y >= 0; y--) {
      for (let x = 0; x < width; x++) {
        const i = (y * width + x) * 4;
        const a = data[i + 3] / 255;
        const r = Math.round(data[i] * a + 255 * (1 - a));
        const g = Math.round(data[i + 1] * a + 255 * (1 - a));
        const b = Math.round(data[i + 2] * a + 255 * (1 - a));
        view.setUint8(offset++, b);
        view.setUint8(offset++, g);
        view.setUint8(offset++, r);
      }
      const pad = rowSize - width * 3;
      for (let p = 0; p < pad; p++) view.setUint8(offset++, 0);
    }

    return new Blob([buffer], { type: 'image/bmp' });
  }

  async function canvasToIcoBlob(sourceCanvas) {
    const size = Math.min(256, Math.max(sourceCanvas.width, sourceCanvas.height) >= 64 ? 64 : 32);
    const sq = document.createElement('canvas');
    sq.width = size;
    sq.height = size;
    const ctx = sq.getContext('2d');
    const ratio = Math.min(size / sourceCanvas.width, size / sourceCanvas.height);
    const w = sourceCanvas.width * ratio;
    const h = sourceCanvas.height * ratio;
    ctx.drawImage(sourceCanvas, (size - w) / 2, (size - h) / 2, w, h);

    const pngBlob = await new Promise((resolve) => sq.toBlob(resolve, 'image/png'));
    const pngBytes = new Uint8Array(await pngBlob.arrayBuffer());
    const buf = new ArrayBuffer(22 + pngBytes.length);
    const view = new DataView(buf);

    // ICONDIR
    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true); // type: icon
    view.setUint16(4, 1, true); // count: 1

    // ICONDIRENTRY
    view.setUint8(6, size >= 256 ? 0 : size);
    view.setUint8(7, size >= 256 ? 0 : size);
    view.setUint8(8, 0);
    view.setUint8(9, 0);
    view.setUint16(10, 1, true);
    view.setUint16(12, 32, true);
    view.setUint32(14, pngBytes.length, true);
    view.setUint32(18, 22, true);

    new Uint8Array(buf, 22).set(pngBytes);
    return new Blob([buf], { type: 'image/x-icon' });
  }

  function audioBufferToWavBlob(audioBuffer) {
    const numChannels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const numFrames = audioBuffer.length;
    const bytesPerSample = 2;
    const blockAlign = numChannels * bytesPerSample;
    const dataSize = numFrames * blockAlign;
    const buf = new ArrayBuffer(44 + dataSize);
    const view = new DataView(buf);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, 'RIFF');
    view.setUint32(4, 36 + dataSize, true);
    writeStr(8, 'WAVE');
    writeStr(12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true); // PCM
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, 16, true);
    writeStr(36, 'data');
    view.setUint32(40, dataSize, true);

    const channels = [];
    for (let c = 0; c < numChannels; c++) channels.push(audioBuffer.getChannelData(c));

    let offset = 44;
    for (let i = 0; i < numFrames; i++) {
      for (let c = 0; c < numChannels; c++) {
        const s = Math.max(-1, Math.min(1, channels[c][i]));
        view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
        offset += 2;
      }
    }

    return new Blob([buf], { type: 'audio/wav' });
  }

  function buildPdf(objects) {
    const enc = new TextEncoder();
    const chunks = [];
    const offsets = [0];
    let cursor = 0;

    const push = (chunk) => {
      const bytes = typeof chunk === 'string' ? enc.encode(chunk) : chunk;
      chunks.push(bytes);
      cursor += bytes.length;
    };

    push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    objects.forEach((parts, idx) => {
      offsets.push(cursor);
      push(`${idx + 1} 0 obj\n`);
      parts.forEach(push);
      push('\nendobj\n');
    });

    const xrefOffset = cursor;
    push(`xref\n0 ${objects.length + 1}\n`);
    push('0000000000 65535 f \n');
    for (let i = 1; i < offsets.length; i++) {
      push(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
    }
    push(`trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`);
    return new Blob(chunks, { type: 'application/pdf' });
  }

  async function canvasToPdfBlob(canvas, quality) {
    const wPx = canvas.width;
    const hPx = canvas.height;
    const jpegBlob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/jpeg', quality));
    const jpegBytes = new Uint8Array(await jpegBlob.arrayBuffer());

    // Fit cleanly inside A4 (595 x 842 pt) with 28pt margin
    const maxW = 539;
    const maxH = 786;
    const scale = Math.min(maxW / wPx, maxH / hPx, 1);
    const drawW = Math.round(wPx * scale);
    const drawH = Math.round(hPx * scale);
    const pageW = drawW + 56;
    const pageH = drawH + 56;

    const content = `q\n${drawW} 0 0 ${drawH} 28 28 cm\n/Im0 Do\nQ\n`;
    const enc = new TextEncoder();
    const contentLen = enc.encode(content).length;

    return buildPdf([
      ['<< /Type /Catalog /Pages 2 0 R >>'],
      ['<< /Type /Pages /Kids [3 0 R] /Count 1 >>'],
      [`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`],
      [`<< /Type /XObject /Subtype /Image /Width ${wPx} /Height ${hPx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpegBytes.length} >>\nstream\n`, jpegBytes, '\nendstream'],
      [`<< /Length ${contentLen} >>\nstream\n${content}endstream`]
    ]);
  }

  function escapePdfText(str) {
    return str
      .replace(/[^\x20-\x7E]/g, '?')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function textToPdfBlob(text) {
    const normalized = text.replace(/\r\n/g, '\n').replace(/\t/g, '  ');
    const maxChars = 84;
    const wrapped = [];

    normalized.split('\n').forEach((line) => {
      if (line.length === 0) {
        wrapped.push('');
        return;
      }
      for (let i = 0; i < line.length; i += maxChars) {
        wrapped.push(line.slice(i, i + maxChars));
      }
    });

    const linesPerPage = 54;
    const pages = [];
    for (let i = 0; i < Math.max(1, wrapped.length); i += linesPerPage) {
      pages.push(wrapped.slice(i, i + linesPerPage));
    }

    // Object numbering: 1=Catalog, 2=Pages, 3=Font, then pairs of (Page, Content)
    const enc = new TextEncoder();
    const pageObjNums = pages.map((_, idx) => 4 + idx * 2);
    const objects = [
      ['<< /Type /Catalog /Pages 2 0 R >>'],
      [`<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pages.length} >>`],
      ['<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>']
    ];

    pages.forEach((lines, idx) => {
      const contentObjNum = 5 + idx * 2;
      const commands = ['BT', '/F1 9.5 Tf', '13.5 TL', '42 800 Td'];
      lines.forEach((ln, li) => {
        if (li > 0) commands.push('T*');
        commands.push(`(${escapePdfText(ln)}) Tj`);
      });
      commands.push('ET');
      const stream = commands.join('\n') + '\n';

      objects.push([`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjNum} 0 R >>`]);
      objects.push([`<< /Length ${enc.encode(stream).length} >>\nstream\n${stream}endstream`]);
    });

    return buildPdf(objects);
  }

  /* ------------------------------------------------------------------------
   * Text & Code Converters
   * ------------------------------------------------------------------------ */
  function parseCsv(text) {
    const rows = [];
    let row = [];
    let field = '';
    let inQuotes = false;

    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      const next = text[i + 1];
      if (inQuotes) {
        if (c === '"' && next === '"') {
          field += '"';
          i++;
        } else if (c === '"') {
          inQuotes = false;
        } else {
          field += c;
        }
      } else if (c === '"') {
        inQuotes = true;
      } else if (c === ',') {
        row.push(field);
        field = '';
      } else if (c === '\n' || (c === '\r' && next === '\n')) {
        if (c === '\r') i++;
        row.push(field);
        rows.push(row);
        row = [];
        field = '';
      } else {
        field += c;
      }
    }
    if (field.length || row.length) {
      row.push(field);
      rows.push(row);
    }
    return rows.filter((r) => r.some((cell) => cell.length > 0));
  }

  function csvToJsonString(text, minify) {
    const rows = parseCsv(text);
    if (rows.length < 2) return JSON.stringify(rows, null, minify ? 0 : 2);
    const headers = rows[0];
    const items = rows.slice(1).map((r) => {
      const obj = {};
      headers.forEach((h, i) => { obj[h || `col_${i + 1}`] = r[i] ?? ''; });
      return obj;
    });
    return JSON.stringify(items, null, minify ? 0 : 2);
  }

  function jsonToCsvString(text) {
    const parsed = JSON.parse(text);
    const arr = Array.isArray(parsed) ? parsed : [parsed];
    if (!arr.length) return '';
    const keys = Array.from(new Set(arr.flatMap((o) => (o && typeof o === 'object' ? Object.keys(o) : ['value']))));
    const esc = (v) => {
      const s = v === null || v === undefined ? '' : (typeof v === 'object' ? JSON.stringify(v) : String(v));
      return /[",\n\r]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    return [keys.map(esc).join(','), ...arr.map((o) => keys.map((k) => esc(o && typeof o === 'object' ? o[k] : o)).join(','))].join('\n');
  }

  function markdownToHtml(md, title) {
    let body = escapeHtml(md)
      .replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => `<pre><code class="lang-${lang}">${code}</code></pre>`)
      .replace(/^### (.*)$/gm, '<h3>$1</h3>')
      .replace(/^## (.*)$/gm, '<h2>$1</h2>')
      .replace(/^# (.*)$/gm, '<h1>$1</h1>')
      .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.+?)\*/g, '<em>$1</em>')
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g, '<a href="$2">$1</a>');

    body = body
      .split(/\n{2,}/)
      .map((block) => (/^<(h[1-3]|pre)/.test(block.trim()) ? block : `<p>${block.replace(/\n/g, '<br>')}</p>`))
      .join('\n');

    return `<!DOCTYPE html>\n<html lang="${state.lang}">\n<head>\n<meta charset="UTF-8">\n<title>${escapeHtml(title)}</title>\n<style>body{font-family:system-ui,sans-serif;max-width:720px;margin:40px auto;padding:0 20px;line-height:1.6;color:#111}pre{background:#f4f4f4;padding:14px;overflow:auto}code{font-family:ui-monospace,monospace;font-size:.9em}</style>\n</head>\n<body>\n${body}\n</body>\n</html>\n`;
  }

  function convertTextPayload(text, srcName, srcExt, targetExt) {
    const minify = dom.jsonMinify.checked;

    if (targetExt === 'pdf') {
      return textToPdfBlob(text);
    }

    if (targetExt === 'txt') {
      if (srcExt === 'html') {
        const doc = new DOMParser().parseFromString(text, 'text/html');
        return new Blob([(doc.body.textContent || '').trim()], { type: 'text/plain;charset=utf-8' });
      }
      return new Blob([text], { type: 'text/plain;charset=utf-8' });
    }

    if (targetExt === 'json') {
      if (srcExt === 'json') {
        return new Blob([JSON.stringify(JSON.parse(text), null, minify ? 0 : 2)], { type: 'application/json' });
      }
      if (srcExt === 'csv') {
        return new Blob([csvToJsonString(text, minify)], { type: 'application/json' });
      }
      const wrapped = {
        filename: srcName,
        sourceExt: srcExt || 'txt',
        lines: text.split(/\r?\n/).length,
        content: text
      };
      return new Blob([JSON.stringify(wrapped, null, minify ? 0 : 2)], { type: 'application/json' });
    }

    if (targetExt === 'csv') {
      if (srcExt === 'json') {
        return new Blob([jsonToCsvString(text)], { type: 'text/csv;charset=utf-8' });
      }
      const lines = text.split(/\r?\n/);
      const out = ['line,content', ...lines.map((l, i) => `${i + 1},"${l.replace(/"/g, '""')}"`)].join('\n');
      return new Blob([out], { type: 'text/csv;charset=utf-8' });
    }

    if (targetExt === 'html') {
      if (srcExt === 'md') {
        return new Blob([markdownToHtml(text, srcName)], { type: 'text/html;charset=utf-8' });
      }
      const html = `<!DOCTYPE html>\n<html lang="${state.lang}">\n<head>\n<meta charset="UTF-8">\n<title>${escapeHtml(srcName)}</title>\n<style>body{font-family:ui-monospace,monospace;max-width:900px;margin:32px auto;padding:0 20px;background:#f7f7f7;color:#111}pre{background:#fff;border:1px solid #dcdcdc;padding:18px;overflow:auto;line-height:1.5}</style>\n</head>\n<body>\n<pre><code>${escapeHtml(text)}</code></pre>\n</body>\n</html>\n`;
      return new Blob([html], { type: 'text/html;charset=utf-8' });
    }

    if (targetExt === 'md') {
      if (srcExt === 'md' || srcExt === 'txt') {
        return new Blob([text], { type: 'text/markdown;charset=utf-8' });
      }
      return new Blob([`\`\`\`${srcExt}\n${text}\n\`\`\`\n`], { type: 'text/markdown;charset=utf-8' });
    }

    if (targetExt === 'rtf') {
      const escRtf = text
        .replace(/\\/g, '\\\\')
        .replace(/\{/g, '\\{')
        .replace(/\}/g, '\\}')
        .replace(/\r?\n/g, '\\par\n');
      return new Blob([`{\\rtf1\\ansi\\deff0 {\\fonttbl{\\f0 Courier New;}}\\f0\\fs20 ${escRtf}}`], { type: 'application/rtf' });
    }

    return new Blob([text], { type: 'text/plain;charset=utf-8' });
  }

  /* ------------------------------------------------------------------------
   * Image & Video Helpers
   * ------------------------------------------------------------------------ */
  function loadImageToCanvas(file) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        const maxW = parseInt(dom.resizeWidth.value, 10);
        const scale = !isNaN(maxW) && maxW >= 16 && img.naturalWidth > maxW ? maxW / img.naturalWidth : 1;
        const w = Math.max(1, Math.round(img.naturalWidth * scale));
        const h = Math.max(1, Math.round(img.naturalHeight * scale));
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, w, h);
        URL.revokeObjectURL(url);
        resolve(canvas);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error('Unsupported image data'));
      };
      img.src = url;
    });
  }

  async function convertImageFile(file, targetExt) {
    const canvas = await loadImageToCanvas(file);
    const quality = Math.max(0.1, Math.min(1, parseInt(dom.qualityRange.value, 10) / 100));

    if (targetExt === 'bmp') return canvasToBmpBlob(canvas);
    if (targetExt === 'ico') return canvasToIcoBlob(canvas);
    if (targetExt === 'pdf') return canvasToPdfBlob(canvas, quality);

    if (targetExt === 'svg') {
      const dataUrl = canvas.toDataURL('image/png');
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${canvas.width}" height="${canvas.height}" viewBox="0 0 ${canvas.width} ${canvas.height}"><image href="${dataUrl}" width="${canvas.width}" height="${canvas.height}"/></svg>`;
      return new Blob([svg], { type: 'image/svg+xml' });
    }

    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = canvas.width;
    exportCanvas.height = canvas.height;
    const ctx = exportCanvas.getContext('2d');
    if (targetExt === 'jpg') {
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, exportCanvas.width, exportCanvas.height);
    }
    ctx.drawImage(canvas, 0, 0);

    const mime = targetExt === 'jpg' ? 'image/jpeg' : `image/${targetExt}`;
    return new Promise((resolve, reject) => {
      exportCanvas.toBlob((blob) => {
        if (blob) resolve(blob);
        else reject(new Error(`Browser could not encode ${mime}`));
      }, mime, quality);
    });
  }

  function captureVideoFrame(file, targetExt) {
    return new Promise((resolve, reject) => {
      const previewVideo = dom.previewBox.querySelector('video');
      const video = previewVideo || document.createElement('video');
      const quality = Math.max(0.1, Math.min(1, parseInt(dom.qualityRange.value, 10) / 100));
      let tempUrl = null;

      const grab = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth || 640;
        canvas.height = video.videoHeight || 360;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const mime = targetExt === 'jpg' ? 'image/jpeg' : `image/${targetExt}`;
        canvas.toBlob((blob) => {
          if (tempUrl) URL.revokeObjectURL(tempUrl);
          if (!blob) reject(new Error(`Failed to encode frame as ${mime}`));
          else resolve({ blob, time: (video.currentTime || 0).toFixed(1) });
        }, mime, quality);
      };

      if (previewVideo && previewVideo.readyState >= 2) {
        grab();
        return;
      }

      tempUrl = URL.createObjectURL(file);
      video.muted = true;
      video.preload = 'metadata';
      video.onloadeddata = () => grab();
      video.onerror = () => {
        if (tempUrl) URL.revokeObjectURL(tempUrl);
        reject(new Error('Browser cannot decode this video format'));
      };
      video.src = tempUrl;
    });
  }

  async function convertAudioToWav(file) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('Web Audio API not supported');
    const ctx = new AudioCtx();
    try {
      const arrayBuf = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);
      return audioBufferToWavBlob(decoded);
    } finally {
      if (typeof ctx.close === 'function') await ctx.close().catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
   * UI Rendering
   * ------------------------------------------------------------------------ */
  function renderCategoryTabs() {
    const tabs = [{ id: 'all', label: t('catAll') }].concat(
      Object.entries(CATEGORIES).map(([id, cfg]) => ({ id, label: t(cfg.labelKey) }))
    );

    dom.tabs.innerHTML = tabs
      .map(
        (tab) => `<button type="button" class="filter-tab${state.activeCategory === tab.id ? ' is-active' : ''}" data-cat="${tab.id}" role="tab" aria-selected="${state.activeCategory === tab.id}">${escapeHtml(tab.label)}</button>`
      )
      .join('');
  }

  function getVisibleTargets() {
    if (state.inputMode === 'paste') {
      return CATEGORIES.code.targets;
    }
    if (state.file) {
      return CATEGORIES[detectCategory(state.file)].targets;
    }
    if (state.activeCategory !== 'all' && CATEGORIES[state.activeCategory]) {
      return CATEGORIES[state.activeCategory].targets;
    }
    // Deduplicated overview list
    const seen = new Set();
    const list = [];
    ['image', 'text', 'code', 'audio', 'video', 'general'].forEach((cat) => {
      CATEGORIES[cat].targets.forEach((item) => {
        if (!seen.has(item.ext)) {
          seen.add(item.ext);
          list.push(item);
        }
      });
    });
    return list;
  }

  function renderTargets() {
    const targets = getVisibleTargets();
    if (!state.selectedTarget || !targets.some((x) => x.ext === state.selectedTarget)) {
      const firstNative = targets.find((x) => x.native && x.ext !== state.fileExt) || targets[0];
      state.selectedTarget = firstNative ? firstNative.ext : null;
    }

    dom.targetGrid.innerHTML = targets
      .map((item) => {
        const active = state.selectedTarget === item.ext;
        const kindLabel = item.tagKey ? t(item.tagKey) : (item.native ? t('tagNative') : t('tagPlanned'));
        return `
          <button type="button" class="target-btn${active ? ' is-active' : ''}${item.native ? '' : ' is-planned'}" data-target="${item.ext}" data-native="${item.native}">
            <span class="target-ext">.${escapeHtml(item.ext)}</span>
            <span class="target-kind">${escapeHtml(kindLabel)}</span>
          </button>
        `;
      })
      .join('');

    dom.targetSelected.textContent = state.selectedTarget ? `.${state.selectedTarget}` : '—';
    updateOptionsVisibility();
    updateConvertButton();
  }

  function updateOptionsVisibility() {
    const tgt = state.selectedTarget;
    const isImgOut = state.inputMode === 'file' && (
      (state.detectedCategory === 'image' && ['jpg', 'webp', 'png', 'bmp', 'ico', 'svg', 'pdf'].includes(tgt)) ||
      (state.detectedCategory === 'video' && ['jpg', 'webp'].includes(tgt))
    );
    dom.imageOptions.hidden = !isImgOut;
    dom.jsonOptions.hidden = tgt !== 'json';
  }

  function updateConvertButton() {
    const hasInput = state.inputMode === 'paste'
      ? dom.pasteTextarea.value.trim().length > 0
      : Boolean(state.file);
    dom.convertBtn.disabled = !(hasInput && state.selectedTarget);
  }

  function renderMatrix() {
    dom.matrixGrid.innerHTML = Object.entries(CATEGORIES)
      .map(([id, cfg]) => {
        const allExts = Array.from(new Set([...cfg.accepts, ...cfg.targets.map((x) => x.ext)]));
        const nativeSet = new Set(cfg.targets.filter((x) => x.native).map((x) => x.ext));
        const chips = allExts
          .map((ext) => `<span class="format-chip${nativeSet.has(ext) ? ' is-native' : ''}">.${escapeHtml(ext)}</span>`)
          .join('');
        return `
          <article class="matrix-cell">
            <div class="matrix-head">
              <h3 class="matrix-title">${escapeHtml(t(cfg.labelKey))}</h3>
              <span class="matrix-count">${allExts.length}</span>
            </div>
            <div class="format-chips">${chips}</div>
            <p class="matrix-note">${escapeHtml(t(cfg.noteKey))}</p>
          </article>
        `;
      })
      .join('');
  }

  function applyTexts() {
    document.title = t('pageTitle');
    dom.title.textContent = t('title');
    dom.subtitle.textContent = t('subtitle');
    dom.modeFileBtn.textContent = t('modeFile');
    dom.modePasteBtn.textContent = t('modePaste');
    dom.dropTitle.textContent = t('dropTitle');
    dom.dropHint.textContent = t('dropHint');
    dom.metaLeft.textContent = t('metaLeft');
    dom.metaRight.textContent = t('metaRight');
    dom.pasteFilenameLabel.textContent = t('pasteFilenameLabel');
    dom.pasteTextarea.placeholder = t('pastePlaceholder');
    dom.specNameLabel.textContent = t('specName');
    dom.specCatLabel.textContent = t('specCat');
    dom.specSizeLabel.textContent = t('specSize');
    dom.panelTargetTitle.textContent = t('targetTitle');
    dom.qualityLabel.textContent = t('qualityLabel');
    dom.resizeLabel.textContent = t('resizeLabel');
    dom.jsonMinifyLabel.textContent = t('jsonMinify');
    dom.convertBtn.textContent = t('convertBtn');
    dom.resetBtn.textContent = t('resetBtn');
    dom.downloadLink.textContent = t('downloadBtn');
    dom.matrixHeading.textContent = t('matrixHeading');
    dom.matrixNote.textContent = t('matrixNote');
    dom.legendNative.textContent = t('legendNative');
    dom.legendPlanned.textContent = t('legendPlanned');

    renderCategoryTabs();
    renderTargets();
    renderMatrix();
  }

  async function renderPreview(file, category) {
    revokeUrl('previewUrl');
    dom.previewBox.innerHTML = '';

    if (category === 'image') {
      state.previewUrl = URL.createObjectURL(file);
      const img = document.createElement('img');
      img.className = 'preview-img';
      img.alt = file.name;
      img.src = state.previewUrl;
      dom.previewBox.appendChild(img);
      dom.previewBox.hidden = false;
      return;
    }

    if (category === 'audio') {
      state.previewUrl = URL.createObjectURL(file);
      const audio = document.createElement('audio');
      audio.className = 'preview-audio';
      audio.controls = true;
      audio.src = state.previewUrl;
      dom.previewBox.appendChild(audio);
      dom.previewBox.hidden = false;
      return;
    }

    if (category === 'video') {
      state.previewUrl = URL.createObjectURL(file);
      const video = document.createElement('video');
      video.className = 'preview-video';
      video.controls = true;
      video.src = state.previewUrl;
      dom.previewBox.appendChild(video);
      dom.previewBox.hidden = false;
      return;
    }

    if ((category === 'text' || category === 'code') && state.fileExt !== 'docx') {
      const slice = await file.slice(0, 4000).text();
      const pre = document.createElement('pre');
      pre.className = 'preview-text';
      pre.textContent = slice + (file.size > 4000 ? '\n…' : '');
      dom.previewBox.appendChild(pre);
      dom.previewBox.hidden = false;
      return;
    }

    dom.previewBox.hidden = true;
  }

  function handleSelectedFile(file) {
    if (!file) return;
    revokeUrl('resultUrl');
    dom.resultCard.hidden = true;

    state.file = file;
    state.fileExt = getExt(file.name);
    state.detectedCategory = detectCategory(file);
    state.activeCategory = state.detectedCategory;

    dom.specName.textContent = file.name;
    dom.specCat.textContent = `${t(CATEGORIES[state.detectedCategory].labelKey)}${state.fileExt ? ` (.${state.fileExt})` : ''}`;
    dom.specSize.textContent = formatBytes(file.size);
    dom.sourceCard.hidden = false;

    renderCategoryTabs();
    renderTargets();
    renderPreview(file, state.detectedCategory);

    if (state.fileExt === 'pdf') {
      setStatus(t('statusPdfInput'), '');
    } else if (state.fileExt === 'docx') {
      setStatus(t('statusDocxInput'), '');
    } else {
      setStatus(t('statusReady'), '');
    }
  }

  function resetAll() {
    revokeUrl('previewUrl');
    revokeUrl('resultUrl');
    state.file = null;
    state.fileExt = '';
    state.detectedCategory = null;
    state.activeCategory = 'all';
    state.selectedTarget = null;
    dom.fileInput.value = '';
    dom.pasteTextarea.value = '';
    dom.sourceCard.hidden = true;
    dom.previewBox.hidden = true;
    dom.previewBox.innerHTML = '';
    dom.resultCard.hidden = true;
    setStatus('', '');
    renderCategoryTabs();
    renderTargets();
  }

  async function runConversion() {
    const targetExt = state.selectedTarget;
    if (!targetExt) {
      setStatus(t('statusNoTarget'), 'error');
      return;
    }

    const targets = getVisibleTargets();
    const targetMeta = targets.find((x) => x.ext === targetExt);
    if (targetMeta && !targetMeta.native) {
      setStatus(t('statusPlanned', { to: targetExt }), 'error');
      return;
    }

    if (state.inputMode === 'file' && !state.file) {
      setStatus(t('statusNoInput'), 'error');
      return;
    }
    if (state.inputMode === 'paste' && !dom.pasteTextarea.value.trim()) {
      setStatus(t('statusNoInput'), 'error');
      return;
    }

    if (state.inputMode === 'file' && state.fileExt === 'pdf') {
      setStatus(t('statusPdfInput'), 'error');
      return;
    }
    if (state.inputMode === 'file' && state.fileExt === 'docx') {
      setStatus(t('statusDocxInput'), 'error');
      return;
    }

    setStatus(t('statusWorking'), '');
    dom.convertBtn.disabled = true;

    try {
      let outBlob;
      let outName;
      let customMsg = null;

      if (state.inputMode === 'paste') {
        const srcName = (dom.pasteFilename.value.trim() || 'snippet.txt');
        const srcExt = getExt(srcName) || 'txt';
        outBlob = convertTextPayload(dom.pasteTextarea.value, srcName, srcExt, targetExt);
        outName = `${getBaseName(srcName)}.${targetExt}`;
      } else {
        const file = state.file;
        const sourceCat = detectCategory(file);
        outName = `${getBaseName(file.name)}.${targetExt}`;

        if (sourceCat === 'image') {
          outBlob = await convertImageFile(file, targetExt);
        } else if (sourceCat === 'audio') {
          outBlob = await convertAudioToWav(file);
        } else if (sourceCat === 'video') {
          if (targetExt === 'wav') {
            outBlob = await convertAudioToWav(file);
          } else {
            const snap = await captureVideoFrame(file, targetExt);
            outBlob = snap.blob;
            customMsg = t('statusFrameInfo', { time: snap.time, to: targetExt });
          }
        } else {
          const text = await file.text();
          outBlob = convertTextPayload(text, file.name, state.fileExt, targetExt);
        }
      }

      revokeUrl('resultUrl');
      state.resultUrl = URL.createObjectURL(outBlob);

      dom.resultName.textContent = outName;
      const oldSize = state.inputMode === 'paste'
        ? new Blob([dom.pasteTextarea.value]).size
        : state.file.size;
      dom.resultSize.textContent = `${formatBytes(oldSize)} → ${formatBytes(outBlob.size)}`;
      dom.downloadLink.href = state.resultUrl;
      dom.downloadLink.download = outName;
      dom.resultCard.hidden = false;

      // Trigger automatic download
      const a = document.createElement('a');
      a.href = state.resultUrl;
      a.download = outName;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setStatus(
        customMsg || t('statusDone', {
          from: state.inputMode === 'paste' ? 'text' : (state.fileExt ? `.${state.fileExt}` : 'file'),
          to: targetExt
        }),
        'success'
      );
    } catch (err) {
      setStatus(t('statusError', { msg: err && err.message ? err.message : 'unknown error' }), 'error');
    } finally {
      updateConvertButton();
    }
  }

  /* ------------------------------------------------------------------------
   * Event Binding
   * ------------------------------------------------------------------------ */
  function init() {
    dom.title = document.getElementById('cv-title');
    if (!dom.title) return;

    dom.subtitle = document.getElementById('cv-subtitle');
    dom.modeFileBtn = document.getElementById('mode-file-btn');
    dom.modePasteBtn = document.getElementById('mode-paste-btn');
    dom.tabs = document.getElementById('cv-category-tabs');
    dom.dropzoneWrap = document.getElementById('dropzone-wrap');
    dom.dropzone = document.getElementById('dropzone');
    dom.dropTitle = document.getElementById('dropzone-title');
    dom.dropHint = document.getElementById('dropzone-hint');
    dom.metaLeft = document.getElementById('dropzone-meta-left');
    dom.metaRight = document.getElementById('dropzone-meta-right');
    dom.fileInput = document.getElementById('file-input');
    dom.pasteBox = document.getElementById('paste-box');
    dom.pasteFilenameLabel = document.getElementById('paste-filename-label');
    dom.pasteFilename = document.getElementById('paste-filename');
    dom.pasteTextarea = document.getElementById('paste-textarea');
    dom.sourceCard = document.getElementById('source-card');
    dom.specNameLabel = document.getElementById('spec-name-label');
    dom.specCatLabel = document.getElementById('spec-cat-label');
    dom.specSizeLabel = document.getElementById('spec-size-label');
    dom.specName = document.getElementById('spec-name');
    dom.specCat = document.getElementById('spec-cat');
    dom.specSize = document.getElementById('spec-size');
    dom.previewBox = document.getElementById('preview-box');
    dom.panelTargetTitle = document.getElementById('panel-target-title');
    dom.targetSelected = document.getElementById('panel-target-selected');
    dom.targetGrid = document.getElementById('target-grid');
    dom.imageOptions = document.getElementById('image-options');
    dom.qualityLabel = document.getElementById('quality-label');
    dom.qualityRange = document.getElementById('quality-range');
    dom.qualityValue = document.getElementById('quality-value');
    dom.resizeLabel = document.getElementById('resize-label');
    dom.resizeWidth = document.getElementById('resize-width');
    dom.jsonOptions = document.getElementById('json-options');
    dom.jsonMinifyLabel = document.getElementById('json-minify-label');
    dom.jsonMinify = document.getElementById('json-minify');
    dom.convertBtn = document.getElementById('convert-btn');
    dom.resetBtn = document.getElementById('reset-btn');
    dom.status = document.getElementById('converter-status');
    dom.resultCard = document.getElementById('result-card');
    dom.resultName = document.getElementById('result-name');
    dom.resultSize = document.getElementById('result-size');
    dom.downloadLink = document.getElementById('download-link');
    dom.matrixHeading = document.getElementById('matrix-heading');
    dom.matrixNote = document.getElementById('matrix-note');
    dom.matrixGrid = document.getElementById('matrix-grid');
    dom.legendNative = document.getElementById('legend-native');
    dom.legendPlanned = document.getElementById('legend-planned');

    // Sync with language switcher in main.js
    document.addEventListener('az:langchange', (event) => {
      state.lang = event.detail && event.detail.lang === 'it' ? 'it' : 'en';
      applyTexts();
    });

    // Input mode switch (file vs paste)
    [dom.modeFileBtn, dom.modePasteBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-input-mode');
        state.inputMode = mode;
        dom.modeFileBtn.classList.toggle('is-active', mode === 'file');
        dom.modePasteBtn.classList.toggle('is-active', mode === 'paste');
        dom.dropzoneWrap.hidden = mode !== 'file';
        dom.pasteBox.hidden = mode !== 'paste';
        if (mode === 'paste') {
          dom.sourceCard.hidden = true;
          dom.previewBox.hidden = true;
          state.detectedCategory = null;
        } else if (state.file) {
          state.detectedCategory = detectCategory(state.file);
          dom.sourceCard.hidden = false;
          renderPreview(state.file, state.detectedCategory);
        }
        renderTargets();
      });
    });

    dom.pasteTextarea.addEventListener('input', updateConvertButton);

    // Category tabs (browsing formats when no file is selected, or resetting file category view)
    dom.tabs.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-tab');
      if (!btn) return;
      state.activeCategory = btn.getAttribute('data-cat');
      renderCategoryTabs();
      renderTargets();
    });

    // Dropzone click / keyboard / drag
    dom.dropzone.addEventListener('click', () => dom.fileInput.click());
    dom.dropzone.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        dom.fileInput.click();
      }
    });
    dom.fileInput.addEventListener('change', (event) => {
      handleSelectedFile(event.target.files[0]);
    });

    ['dragenter', 'dragover'].forEach((type) => {
      dom.dropzone.addEventListener(type, (event) => {
        event.preventDefault();
        dom.dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((type) => {
      dom.dropzone.addEventListener(type, (event) => {
        event.preventDefault();
        dom.dropzone.classList.remove('is-dragover');
      });
    });
    dom.dropzone.addEventListener('drop', (event) => {
      const file = event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files[0];
      if (file) handleSelectedFile(file);
    });

    // Target selection
    dom.targetGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('.target-btn');
      if (!btn) return;
      state.selectedTarget = btn.getAttribute('data-target');
      renderTargets();
      if (btn.getAttribute('data-native') === 'false') {
        setStatus(t('statusPlanned', { to: state.selectedTarget }), '');
      } else if (state.file || dom.pasteTextarea.value.trim()) {
        setStatus(t('statusReady'), '');
      }
    });

    dom.qualityRange.addEventListener('input', () => {
      dom.qualityValue.textContent = `${dom.qualityRange.value}%`;
    });

    dom.convertBtn.addEventListener('click', runConversion);
    dom.resetBtn.addEventListener('click', resetAll);

    applyTexts();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
