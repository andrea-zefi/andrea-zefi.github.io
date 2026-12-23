/**
 * Universal File Converter — Client-side engine (EN / IT)
 *
 * Real zero-dependency conversions performed in the browser:
 *  - Image  -> png, jpg, webp, bmp (true 24-bit), ico (PNG-in-ICO), svg, pdf
 *  - Text   -> txt, md, html, csv, json, pdf, rtf (plain) + extension export
 *  - Code   -> txt, md (fenced), html (readable), json (wrapped), pdf, c, cpp, h, cs, py, js, ts, css, sh, xml, yaml
 *  - Multi  -> combine multiple images, text, and code files into a single multi-page PDF
 *  - Audio  -> wav (16-bit PCM RIFF via Web Audio API, optional resample / mono)
 *  - Video  -> separate/extract audio track as wav (with inline player, optional resample / mono),
 *              or capture a frame snapshot as png / jpg / webp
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
      subtitle: 'Convert audio, video, text, code, image, and PDF files locally in your browser. Select multiple files to merge them into a single PDF, or extract audio tracks from videos.',
      modeFile: 'file',
      modePaste: 'paste text',
      dropTitle: 'Drop files here or click to browse',
      dropHint: 'audio · video · text · code · image · pdf (multi-select for PDF)',
      metaLeft: 'local / client-side',
      metaRight: 'no upload',
      pasteFilenameLabel: 'source name',
      pastePlaceholder: 'Paste text, JSON, CSV, Markdown, or source code here...',
      specName: 'File',
      specCat: 'Category',
      specSize: 'Size',
      queueTitle: 'Selected files ({n})',
      queueAdd: '+ Add files',
      queueAddTile: 'Add more files',
      queueReorderHint: 'Drag cards or use arrows to reorder',
      queueSkip: 'skipped for PDF',
      queueMoveUp: 'Move earlier',
      queueMoveDown: 'Move later',
      queueRemove: 'Remove file',
      replaceBtn: 'Replace',
      clearBtn: 'Clear',
      stepSource: '01 / source_file',
      stepOutput: '02 / output',
      pdfCalloutText: 'Want to combine multiple files into this PDF?',
      pdfCalloutAdd: '+ Add more files',
      targetTitle: 'Output format',
      qualityLabel: 'Quality',
      resizeLabel: 'Max width (px, optional)',
      jsonMinify: 'Minify JSON output',
      audioRateLabel: 'Sample rate',
      audioRateOrig: 'Original',
      audioMonoLabel: 'Downmix to mono',
      pdfFilenameLabel: 'PDF file name',
      pdfHeadersLabel: 'Include filename headers on text/code pages',
      convertBtn: 'Convert & download',
      mergePdfBtn: 'Merge {n} files into PDF',
      extractAudioBtn: 'Extract audio (.wav)',
      resetBtn: 'Reset',
      downloadBtn: 'Download file',
      matrixHeading: 'Supported formats',
      matrixNote: 'Outlined formats convert natively inside the browser with no server. Other formats are planned for FFmpeg.wasm or a backend service.',
      legendNative: 'native (client-side)',
      legendPlanned: 'planned (requires WASM / backend)',
      tagNative: 'native',
      tagPlanned: 'planned',
      tagFrame: 'frame',
      tagAudio: 'extract audio',
      catAll: 'All',
      catAudio: 'Audio',
      catVideo: 'Video',
      catText: 'Text',
      catCode: 'Code',
      catImage: 'Image',
      catGeneral: 'General',
      noteAudio: 'Decodes browser-supported audio to 16-bit PCM WAV with optional resampling and mono downmix. MP3/AAC/FLAC/OGG/M4A encoding needs FFmpeg.wasm.',
      noteVideo: 'Separates audio track to WAV (with inline preview, sample rate, and mono options) or captures a frame as PNG/JPG/WebP. Full MP4/GIF/MOV/WebM/M4A transcoding needs FFmpeg.wasm.',
      noteText: 'Direct TXT, MD, CSV, HTML, JSON, RTF (plain), and single/multi-file PDF export. Binary DOCX writing needs a library/backend.',
      noteCode: 'Convert between code extensions, wrap in Markdown/HTML/JSON, or export/merge into a clean monospace PDF.',
      noteImage: 'True Canvas conversion to PNG, JPG, WebP, BMP, ICO, SVG wrapper, and single/multi-image PDF. IMAP is not an image format (use BMP/WebP/PNG).',
      noteGeneral: 'Merge multiple images, text, and source code files into one multi-page PDF locally with zero external dependencies.',
      statusReady: 'Ready. Pick an output format and click Convert & download.',
      statusMultiReady: '{n} files queued. Reorder if needed, then click Merge {n} files into PDF.',
      statusMultiNone: 'None of the selected files can be merged into PDF. Add images, text, or code files.',
      statusWorking: 'Converting locally...',
      statusExtractingAudio: 'Decoding and separating audio track from video...',
      statusDone: 'Converted {from} to .{to} successfully.',
      statusMerged: 'Merged {files} file(s) into {pages} PDF page(s).',
      statusMergedSkipped: 'Merged {files} file(s) into {pages} PDF page(s) ({skipped} unsupported skipped).',
      statusAudioDone: 'Separated audio track ({dur}s · {rate} Hz · {ch}) → {name}.',
      statusAudioFailed: 'No decodable audio track found in this file (silent video or unsupported browser codec).',
      statusNoInput: 'Choose one or more files, or paste text first.',
      statusNoTarget: 'Select a target output format.',
      statusPlanned: '.{to} encoding requires FFmpeg.wasm or a backend service and is not yet available in this static front end.',
      statusPdfInput: 'PDF-to-other extraction requires PDF.js / server tooling. You can currently merge images, text, and code TO PDF.',
      statusDocxInput: 'Binary .docx parsing requires a dedicated library (e.g., mammoth.js). Export text/code to .txt, .md, .html, or .pdf instead.',
      statusError: 'Could not convert this file: {msg}',
      statusFrameInfo: 'Video snapshot: captured a frame at {time}s as .{to}.',
      chMono: 'mono',
      chStereo: 'stereo'
    },
    it: {
      pageTitle: 'Convertitore File — Andrea Zefi',
      title: 'Convertitore File Universale',
      subtitle: 'Converti file audio, video, testo, codice, immagini e PDF nel browser. Seleziona più file per unirli in un unico PDF oppure separa la traccia audio dai video.',
      modeFile: 'file',
      modePaste: 'incolla testo',
      dropTitle: 'Trascina i file qui o clicca per scegliere',
      dropHint: 'audio · video · testo · codice · immagini · pdf (selezione multipla per PDF)',
      metaLeft: 'locale / client-side',
      metaRight: 'nessun upload',
      pasteFilenameLabel: 'nome sorgente',
      pastePlaceholder: 'Incolla qui testo, JSON, CSV, Markdown o codice sorgente...',
      specName: 'File',
      specCat: 'Categoria',
      specSize: 'Dimensione',
      queueTitle: 'File selezionati ({n})',
      queueAdd: '+ Aggiungi file',
      queueAddTile: 'Aggiungi altri file',
      queueReorderHint: 'Trascina le schede o usa le frecce per riordinare',
      queueSkip: 'escluso dal PDF',
      queueMoveUp: 'Sposta prima',
      queueMoveDown: 'Sposta dopo',
      queueRemove: 'Rimuovi file',
      replaceBtn: 'Sostituisci',
      clearBtn: 'Svuota',
      stepSource: '01 / file_sorgente',
      stepOutput: '02 / output',
      pdfCalloutText: 'Vuoi unire più file in questo PDF?',
      pdfCalloutAdd: '+ Aggiungi altri file',
      targetTitle: 'Formato di output',
      qualityLabel: 'Qualità',
      resizeLabel: 'Larghezza max (px, opzionale)',
      jsonMinify: 'Minimizza output JSON',
      audioRateLabel: 'Frequenza di campionamento',
      audioRateOrig: 'Originale',
      audioMonoLabel: 'Converti in mono',
      pdfFilenameLabel: 'Nome file PDF',
      pdfHeadersLabel: 'Mostra intestazione nome file sulle pagine di testo/codice',
      convertBtn: 'Converti e scarica',
      mergePdfBtn: 'Unisci {n} file in PDF',
      extractAudioBtn: 'Estrai audio (.wav)',
      resetBtn: 'Azzera',
      downloadBtn: 'Scarica file',
      matrixHeading: 'Formati supportati',
      matrixNote: 'I formati con bordo evidenziato si convertono nativamente nel browser. Gli altri richiedono FFmpeg.wasm o un backend.',
      legendNative: 'nativo (client-side)',
      legendPlanned: 'previsto (richiede WASM / backend)',
      tagNative: 'nativo',
      tagPlanned: 'previsto',
      tagFrame: 'frame',
      tagAudio: 'estrai audio',
      catAll: 'Tutti',
      catAudio: 'Audio',
      catVideo: 'Video',
      catText: 'Testo',
      catCode: 'Codice',
      catImage: 'Immagini',
      catGeneral: 'Generale',
      noteAudio: 'Decodifica audio supportati dal browser in WAV PCM 16-bit con ricampionamento e mono opzionali. L\'encoding MP3/AAC/FLAC/OGG/M4A richiede FFmpeg.wasm.',
      noteVideo: 'Separa la traccia audio in WAV (con player integrato, frequenza e mono) o cattura un frame in PNG/JPG/WebP. La transcodifica MP4/GIF/MOV/WebM/M4A richiede FFmpeg.wasm.',
      noteText: 'Esportazione diretta TXT, MD, CSV, HTML, JSON, RTF (testo) e PDF singolo o multi-file. La scrittura DOCX binaria richiede una libreria/backend.',
      noteCode: 'Converti tra estensioni di codice, incapsula in Markdown/HTML/JSON o esporta/unisci in un PDF monospace pulito.',
      noteImage: 'Conversione reale via Canvas in PNG, JPG, WebP, BMP, ICO, wrapper SVG e PDF singolo o multi-immagine. IMAP non è un formato immagine (usa BMP/WebP/PNG).',
      noteGeneral: 'Unisci più immagini, testi e file di codice in un unico PDF multi-pagina localmente senza librerie esterne.',
      statusReady: 'Pronto. Scegli un formato di output e premi Converti e scarica.',
      statusMultiReady: '{n} file in coda. Riordinali se necessario, poi premi Unisci {n} file in PDF.',
      statusMultiNone: 'Nessuno dei file selezionati può essere unito in PDF. Aggiungi immagini, testo o codice.',
      statusWorking: 'Conversione locale in corso...',
      statusExtractingAudio: 'Decodifica e separazione della traccia audio dal video...',
      statusDone: 'Convertito {from} in .{to} con successo.',
      statusMerged: 'Uniti {files} file in {pages} pagina/e PDF.',
      statusMergedSkipped: 'Uniti {files} file in {pages} pagina/e PDF ({skipped} non supportati esclusi).',
      statusAudioDone: 'Traccia audio separata ({dur}s · {rate} Hz · {ch}) → {name}.',
      statusAudioFailed: 'Nessuna traccia audio decodificabile trovata in questo file (video muto o codec non supportato dal browser).',
      statusNoInput: 'Seleziona uno o più file oppure incolla del testo prima di continuare.',
      statusNoTarget: 'Seleziona un formato di destinazione.',
      statusPlanned: 'La codifica .{to} richiede FFmpeg.wasm o un backend e non è ancora disponibile in questo front-end statico.',
      statusPdfInput: 'L\'estrazione da PDF richiede PDF.js / server. Al momento puoi unire immagini, testo e codice VERSO PDF.',
      statusDocxInput: 'La lettura binaria di .docx richiede una libreria dedicata (es. mammoth.js). Usa .txt, .md, .html o .pdf.',
      statusError: 'Impossibile convertire questo file: {msg}',
      statusFrameInfo: 'Istantanea video: catturato un fotogramma a {time}s in .{to}.',
      chMono: 'mono',
      chStereo: 'stereo'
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
        { ext: 'wav', native: true, tagKey: 'tagAudio' },
        { ext: 'png', native: true, tagKey: 'tagFrame' },
        { ext: 'jpg', native: true, tagKey: 'tagFrame' },
        { ext: 'webp', native: true, tagKey: 'tagFrame' },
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
    files: [], // Queue of selected File objects
    appendMode: false,
    selectedTarget: null,
    previewUrl: null,
    resultUrl: null,
    thumbUrls: new Map(), // File -> objectURL for visual previews
    textSnippets: new Map(), // File -> short text snippet
    dragSrcIdx: null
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

  function isPdfMergeable(file) {
    const cat = detectCategory(file);
    const ext = getExt(file.name);
    return cat === 'image' || ((cat === 'text' || cat === 'code') && ext !== 'docx');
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
   * Pure-JS Encoders (BMP, ICO, WAV with resample/mono, PDF 1.4 multi-page)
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

    view.setUint8(0, 0x42);
    view.setUint8(1, 0x4d);
    view.setUint32(2, fileSize, true);
    view.setUint32(10, 54, true);

    view.setUint32(14, 40, true);
    view.setInt32(18, width, true);
    view.setInt32(22, height, true);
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

    view.setUint16(0, 0, true);
    view.setUint16(2, 1, true);
    view.setUint16(4, 1, true);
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
    view.setUint16(20, 1, true);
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

  async function processAudioBuffer(decoded) {
    const rateOpt = dom.audioSampleRate.value;
    const wantMono = dom.audioMono.checked;
    const targetRate = rateOpt === 'original' ? decoded.sampleRate : parseInt(rateOpt, 10);
    const targetChannels = wantMono ? 1 : Math.min(2, decoded.numberOfChannels);

    if (targetRate === decoded.sampleRate && targetChannels === decoded.numberOfChannels) {
      return decoded;
    }

    const OfflineCtx = window.OfflineAudioContext || window.webkitOfflineAudioContext;
    if (!OfflineCtx) return decoded;

    const frameCount = Math.max(1, Math.ceil(decoded.duration * targetRate));
    const offline = new OfflineCtx(targetChannels, frameCount, targetRate);
    const source = offline.createBufferSource();
    source.buffer = decoded;
    source.connect(offline.destination);
    source.start(0);
    return offline.startRendering();
  }

  async function extractAudioToWav(file) {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) throw new Error('Web Audio API not supported');
    const ctx = new AudioCtx();
    try {
      const arrayBuf = await file.arrayBuffer();
      const decoded = await ctx.decodeAudioData(arrayBuf);
      if (!decoded || decoded.numberOfChannels === 0 || decoded.length === 0) {
        throw new Error(t('statusAudioFailed'));
      }
      const processed = await processAudioBuffer(decoded);
      const blob = audioBufferToWavBlob(processed);
      return {
        blob,
        duration: processed.duration,
        sampleRate: processed.sampleRate,
        channels: processed.numberOfChannels
      };
    } catch (err) {
      if (err && (err.name === 'EncodingError' || /decode/i.test(err.message || ''))) {
        throw new Error(t('statusAudioFailed'));
      }
      throw err;
    } finally {
      if (typeof ctx.close === 'function') await ctx.close().catch(() => {});
    }
  }

  /* ------------------------------------------------------------------------
   * Multi-page PDF 1.4 Builder (supports mixed image + text/code pages)
   * ------------------------------------------------------------------------ */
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

  function escapePdfText(str) {
    return str
      .replace(/[^\x20-\x7E]/g, '?')
      .replace(/\\/g, '\\\\')
      .replace(/\(/g, '\\(')
      .replace(/\)/g, '\\)');
  }

  function wrapTextIntoPages(text, headerLine) {
    const normalized = text.replace(/\r\n/g, '\n').replace(/\t/g, '  ');
    const maxChars = 84;
    const wrapped = [];

    if (headerLine) {
      wrapped.push(headerLine);
      wrapped.push('-'.repeat(Math.min(maxChars, headerLine.length)));
      wrapped.push('');
    }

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
    return pages;
  }

  async function buildCombinedPdfFromEntries(entries) {
    // Object numbering: 1=Catalog, 2=Pages, 3=Font
    const enc = new TextEncoder();
    const objects = [
      ['<< /Type /Catalog /Pages 2 0 R >>'],
      null, // placeholder for Pages object
      ['<< /Type /Font /Subtype /Type1 /BaseFont /Courier >>']
    ];
    const pageObjNums = [];

    for (const entry of entries) {
      if (entry.type === 'image') {
        const imgObjNum = objects.length + 1;
        objects.push([
          `<< /Type /XObject /Subtype /Image /Width ${entry.width} /Height ${entry.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${entry.jpegBytes.length} >>\nstream\n`,
          entry.jpegBytes,
          '\nendstream'
        ]);

        const maxW = 539;
        const maxH = 786;
        const scale = Math.min(maxW / entry.width, maxH / entry.height, 1);
        const drawW = Math.round(entry.width * scale);
        const drawH = Math.round(entry.height * scale);
        const pageW = entries.length === 1 ? drawW + 56 : 595;
        const pageH = entries.length === 1 ? drawH + 56 : 842;
        const offsetX = Math.round((pageW - drawW) / 2);
        const offsetY = Math.round((pageH - drawH) / 2);

        const content = `q\n${drawW} 0 0 ${drawH} ${offsetX} ${offsetY} cm\n/Im0 Do\nQ\n`;
        const contentObjNum = objects.length + 1;
        objects.push([`<< /Length ${enc.encode(content).length} >>\nstream\n${content}endstream`]);

        const pageObjNum = objects.length + 1;
        objects.push([
          `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] /Resources << /XObject << /Im0 ${imgObjNum} 0 R >> >> /Contents ${contentObjNum} 0 R >>`
        ]);
        pageObjNums.push(pageObjNum);
      } else if (entry.type === 'text') {
        const textPages = wrapTextIntoPages(entry.text, entry.header || '');
        textPages.forEach((lines) => {
          const commands = ['BT', '/F1 9.5 Tf', '13.5 TL', '42 800 Td'];
          lines.forEach((ln, li) => {
            if (li > 0) commands.push('T*');
            commands.push(`(${escapePdfText(ln)}) Tj`);
          });
          commands.push('ET');
          const stream = commands.join('\n') + '\n';

          const contentObjNum = objects.length + 1;
          objects.push([`<< /Length ${enc.encode(stream).length} >>\nstream\n${stream}endstream`]);

          const pageObjNum = objects.length + 1;
          objects.push([
            `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 3 0 R >> >> /Contents ${contentObjNum} 0 R >>`
          ]);
          pageObjNums.push(pageObjNum);
        });
      }
    }

    objects[1] = [`<< /Type /Pages /Kids [${pageObjNums.map((n) => `${n} 0 R`).join(' ')}] /Count ${pageObjNums.length} >>`];
    return {
      blob: buildPdf(objects),
      pageCount: pageObjNums.length
    };
  }

  async function canvasToJpegBytes(canvas, quality) {
    const flat = document.createElement('canvas');
    flat.width = canvas.width;
    flat.height = canvas.height;
    const ctx = flat.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, flat.width, flat.height);
    ctx.drawImage(canvas, 0, 0);
    const jpegBlob = await new Promise((resolve) => flat.toBlob(resolve, 'image/jpeg', quality));
    return new Uint8Array(await jpegBlob.arrayBuffer());
  }

  async function mergeFilesToPdfBlob(files) {
    const quality = Math.max(0.1, Math.min(1, parseInt(dom.qualityRange.value, 10) / 100));
    const includeHeaders = dom.pdfHeaders.checked;
    const entries = [];
    let includedFiles = 0;
    let skippedFiles = 0;

    for (const file of files) {
      if (!isPdfMergeable(file)) {
        skippedFiles++;
        continue;
      }
      const cat = detectCategory(file);
      if (cat === 'image') {
        const canvas = await loadImageToCanvas(file);
        const jpegBytes = await canvasToJpegBytes(canvas, quality);
        entries.push({
          type: 'image',
          width: canvas.width,
          height: canvas.height,
          jpegBytes
        });
        includedFiles++;
      } else {
        const text = await file.text();
        entries.push({
          type: 'text',
          text,
          header: includeHeaders && files.length > 1 ? file.name : ''
        });
        includedFiles++;
      }
    }

    if (!entries.length) {
      throw new Error(t('statusMultiNone'));
    }

    const res = await buildCombinedPdfFromEntries(entries);
    return {
      blob: res.blob,
      pageCount: res.pageCount,
      includedFiles,
      skippedFiles
    };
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

  async function convertTextPayload(text, srcName, srcExt, targetExt) {
    const minify = dom.jsonMinify.checked;

    if (targetExt === 'pdf') {
      const res = await buildCombinedPdfFromEntries([{ type: 'text', text, header: '' }]);
      return res.blob;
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
    if (targetExt === 'pdf') {
      const jpegBytes = await canvasToJpegBytes(canvas, quality);
      const res = await buildCombinedPdfFromEntries([{
        type: 'image',
        width: canvas.width,
        height: canvas.height,
        jpegBytes
      }]);
      return res.blob;
    }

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

  /* ------------------------------------------------------------------------
   * UI Rendering
   * ------------------------------------------------------------------------ */
  function isMultiMode() {
    return state.inputMode === 'file' && state.files.length > 1;
  }

  function getSingleFile() {
    return state.inputMode === 'file' && state.files.length === 1 ? state.files[0] : null;
  }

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
    if (state.files.length > 1) {
      // Multi-file merge supports PDF output
      return [{ ext: 'pdf', native: true }];
    }
    if (state.files.length === 1) {
      return CATEGORIES[detectCategory(state.files[0])].targets;
    }
    if (state.activeCategory !== 'all' && CATEGORIES[state.activeCategory]) {
      return CATEGORIES[state.activeCategory].targets;
    }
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
    const singleFile = getSingleFile();
    const singleExt = singleFile ? getExt(singleFile.name) : '';

    if (isMultiMode()) {
      state.selectedTarget = 'pdf';
    } else if (!state.selectedTarget || !targets.some((x) => x.ext === state.selectedTarget)) {
      const firstNative = targets.find((x) => x.native && x.ext !== singleExt) || targets[0];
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
    const single = getSingleFile();
    const singleCat = single ? detectCategory(single) : null;
    const multi = isMultiMode();

    const showImageOpts = state.inputMode === 'file' && (
      (multi && state.files.some((f) => detectCategory(f) === 'image')) ||
      (singleCat === 'image' && ['jpg', 'webp', 'png', 'bmp', 'ico', 'svg', 'pdf'].includes(tgt)) ||
      (singleCat === 'video' && ['jpg', 'webp'].includes(tgt))
    );
    const showAudioOpts = state.inputMode === 'file' && !multi && tgt === 'wav' && (singleCat === 'audio' || singleCat === 'video');
    const showPdfOpts = multi && tgt === 'pdf';
    const showPdfCallout = state.inputMode === 'file' && !multi && single && tgt === 'pdf' && isPdfMergeable(single);

    dom.imageOptions.hidden = !showImageOpts;
    dom.audioOptions.hidden = !showAudioOpts;
    dom.pdfOptions.hidden = !showPdfOpts;
    dom.jsonOptions.hidden = tgt !== 'json';
    if (dom.pdfMergeCallout) dom.pdfMergeCallout.hidden = !showPdfCallout;
  }

  function updateConvertButton() {
    const multi = isMultiMode();
    const single = getSingleFile();
    const singleCat = single ? detectCategory(single) : null;

    if (multi) {
      const mergeableCount = state.files.filter(isPdfMergeable).length;
      dom.convertBtn.textContent = t('mergePdfBtn', { n: mergeableCount });
      dom.convertBtn.disabled = mergeableCount === 0;
      return;
    }

    if (singleCat === 'video' && state.selectedTarget === 'wav') {
      dom.convertBtn.textContent = t('extractAudioBtn');
    } else {
      dom.convertBtn.textContent = t('convertBtn');
    }

    const hasInput = state.inputMode === 'paste'
      ? dom.pasteTextarea.value.trim().length > 0
      : state.files.length > 0;
    dom.convertBtn.disabled = !(hasInput && state.selectedTarget);
  }

  function syncFileAssets() {
    const active = new Set(state.files);
    for (const [file, url] of state.thumbUrls.entries()) {
      if (!active.has(file)) {
        URL.revokeObjectURL(url);
        state.thumbUrls.delete(file);
      }
    }
    for (const file of state.textSnippets.keys()) {
      if (!active.has(file)) {
        state.textSnippets.delete(file);
      }
    }
    state.files.forEach((file) => {
      const cat = detectCategory(file);
      if ((cat === 'image' || cat === 'audio' || cat === 'video') && !state.thumbUrls.has(file)) {
        state.thumbUrls.set(file, URL.createObjectURL(file));
      }
      if ((cat === 'text' || cat === 'code') && getExt(file.name) !== 'docx' && !state.textSnippets.has(file)) {
        state.textSnippets.set(file, null);
        file.slice(0, 1200).text().then((txt) => {
          if (!state.files.includes(file)) return;
          state.textSnippets.set(file, txt + (file.size > 1200 ? '\n…' : ''));
          if (state.inputMode === 'file') renderStage();
        }).catch(() => {});
      }
    });
  }

  function renderStage() {
    if (state.inputMode !== 'file' || state.files.length === 0) {
      dom.dropzone.classList.remove('has-files', 'is-multi');
      dom.dropzone.setAttribute('role', 'button');
      dom.dropzone.setAttribute('tabindex', '0');
      dom.dropzoneEmpty.hidden = false;
      dom.dropzoneStage.hidden = true;
      dom.stageSingle.hidden = true;
      dom.stageSingle.innerHTML = '';
      dom.stageMulti.hidden = true;
      dom.queueList.innerHTML = '';
      dom.dropzoneToolbar.hidden = true;
      return;
    }

    syncFileAssets();
    dom.dropzone.classList.add('has-files');
    dom.dropzone.removeAttribute('role');
    dom.dropzone.removeAttribute('tabindex');
    dom.dropzoneEmpty.hidden = true;
    dom.dropzoneStage.hidden = false;
    dom.dropzoneToolbar.hidden = false;

    if (state.files.length === 1) {
      dom.dropzone.classList.remove('is-multi');
      dom.stageMulti.hidden = true;
      dom.queueList.innerHTML = '';
      dom.stageSingle.hidden = false;

      const file = state.files[0];
      const cat = detectCategory(file);
      const ext = getExt(file.name);
      const url = state.thumbUrls.get(file);
      const meta = `${t(CATEGORIES[cat].labelKey)}${ext ? ` (.${ext})` : ''} · ${formatBytes(file.size)}`;

      let mediaHtml = '';
      if (cat === 'image' && url) {
        mediaHtml = `<div class="single-media single-media-img"><img src="${url}" alt="${escapeHtml(file.name)}" class="stage-preview-img"></div>`;
      } else if (cat === 'video' && url) {
        mediaHtml = `<div class="single-media"><video src="${url}" controls class="preview-video"></video></div>`;
      } else if (cat === 'audio' && url) {
        mediaHtml = `
          <div class="single-media single-media-audio">
            <span class="file-ext-badge">.${escapeHtml(ext || 'audio')}</span>
            <audio src="${url}" controls class="preview-audio"></audio>
          </div>
        `;
      } else if ((cat === 'text' || cat === 'code') && ext !== 'docx') {
        const snippet = state.textSnippets.get(file);
        mediaHtml = `<div class="single-media single-media-text"><pre class="preview-text">${escapeHtml(snippet || '…')}</pre></div>`;
      } else {
        mediaHtml = `
          <div class="single-media single-media-badge">
            <span class="file-ext-badge">.${escapeHtml(ext || 'file')}</span>
          </div>
        `;
      }

      dom.stageSingle.innerHTML = `
        ${mediaHtml}
        <div class="single-caption">
          <span class="single-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
          <span class="single-meta">${escapeHtml(meta)}</span>
        </div>
      `;
      return;
    }

    // Multi-file visual grid (images show actual thumbnails, text/code show mini snippet, others show badge)
    dom.dropzone.classList.add('is-multi');
    dom.stageSingle.hidden = true;
    dom.stageSingle.innerHTML = '';
    dom.stageMulti.hidden = false;
    dom.queueTitle.textContent = t('queueTitle', { n: state.files.length });

    const cardsHtml = state.files
      .map((file, idx) => {
        const cat = detectCategory(file);
        const ext = getExt(file.name);
        const num = String(idx + 1).padStart(2, '0');
        const showSkip = !isPdfMergeable(file);
        const url = state.thumbUrls.get(file);
        const meta = `${ext ? `.${ext}` : t(CATEGORIES[cat].labelKey)} · ${formatBytes(file.size)}`;

        let thumbHtml = '';
        if (cat === 'image' && url) {
          thumbHtml = `<img src="${url}" alt="${escapeHtml(file.name)}" class="vcard-img" draggable="false">`;
        } else if ((cat === 'text' || cat === 'code') && ext !== 'docx') {
          const snippet = state.textSnippets.get(file) || '';
          thumbHtml = `<pre class="vcard-snippet">${escapeHtml(snippet.slice(0, 260) || '…')}</pre>`;
        } else {
          thumbHtml = `<span class="file-ext-badge is-sm">.${escapeHtml(ext || 'file')}</span>`;
        }

        return `
          <li class="vcard${showSkip ? ' is-skipped' : ''}" draggable="true" data-idx="${idx}">
            <div class="vcard-thumb">
              <span class="vcard-order">${num}</span>
              ${thumbHtml}
              <button type="button" class="vcard-remove" data-remove="${idx}" aria-label="${escapeHtml(t('queueRemove'))}" title="${escapeHtml(t('queueRemove'))}">×</button>
            </div>
            <div class="vcard-body">
              <span class="vcard-name" title="${escapeHtml(file.name)}">${escapeHtml(file.name)}</span>
              <span class="vcard-meta">${escapeHtml(meta)}${showSkip ? ` · <span class="queue-tag-skip">${escapeHtml(t('queueSkip'))}</span>` : ''}</span>
            </div>
            <div class="vcard-controls">
              <button type="button" class="queue-btn" data-move="up" data-idx="${idx}" aria-label="${escapeHtml(t('queueMoveUp'))}" title="${escapeHtml(t('queueMoveUp'))}" ${idx === 0 ? 'disabled' : ''}>←</button>
              <button type="button" class="queue-btn" data-move="down" data-idx="${idx}" aria-label="${escapeHtml(t('queueMoveDown'))}" title="${escapeHtml(t('queueMoveDown'))}" ${idx === state.files.length - 1 ? 'disabled' : ''}>→</button>
            </div>
          </li>
        `;
      })
      .join('');

    const addTileHtml = `
      <li class="vcard-add-wrap">
        <button type="button" class="vcard-add" data-add-files="true">
          <span class="vcard-add-plus" aria-hidden="true">+</span>
          <span>${escapeHtml(t('queueAddTile'))}</span>
        </button>
      </li>
    `;

    dom.queueList.innerHTML = cardsHtml + addTileHtml;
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
    dom.stepSourceLabel.textContent = t('stepSource');
    dom.stepOutputLabel.textContent = t('stepOutput');
    dom.queueAddBtn.textContent = t('queueAdd');
    dom.dropzoneReplaceBtn.textContent = t('replaceBtn');
    dom.dropzoneClearBtn.textContent = t('clearBtn');
    dom.queueReorderHint.textContent = t('queueReorderHint');
    dom.pdfCalloutText.textContent = t('pdfCalloutText');
    dom.pdfCalloutAddBtn.textContent = t('pdfCalloutAdd');
    dom.panelTargetTitle.textContent = t('targetTitle');
    dom.qualityLabel.textContent = t('qualityLabel');
    dom.resizeLabel.textContent = t('resizeLabel');
    dom.jsonMinifyLabel.textContent = t('jsonMinify');
    dom.audioRateLabel.textContent = t('audioRateLabel');
    dom.audioRateOrig.textContent = t('audioRateOrig');
    dom.audioMonoLabel.textContent = t('audioMonoLabel');
    dom.pdfFilenameLabel.textContent = t('pdfFilenameLabel');
    dom.pdfHeadersLabel.textContent = t('pdfHeadersLabel');
    dom.resetBtn.textContent = t('resetBtn');
    dom.downloadLink.textContent = t('downloadBtn');
    dom.matrixHeading.textContent = t('matrixHeading');
    dom.matrixNote.textContent = t('matrixNote');
    dom.legendNative.textContent = t('legendNative');
    dom.legendPlanned.textContent = t('legendPlanned');

    renderCategoryTabs();
    renderStage();
    renderTargets();
    renderMatrix();
  }

  function syncQueueUi() {
    revokeUrl('resultUrl');
    dom.resultCard.hidden = true;
    dom.resultAudio.hidden = true;
    dom.resultAudio.removeAttribute('src');

    if (state.files.length === 0) {
      state.activeCategory = 'all';
      renderCategoryTabs();
      renderStage();
      renderTargets();
      setStatus('', '');
      return;
    }

    if (state.files.length === 1) {
      const file = state.files[0];
      const cat = detectCategory(file);
      const ext = getExt(file.name);
      state.activeCategory = cat;

      renderCategoryTabs();
      renderStage();
      renderTargets();

      if (ext === 'pdf') {
        setStatus(t('statusPdfInput'), '');
      } else if (ext === 'docx') {
        setStatus(t('statusDocxInput'), '');
      } else {
        setStatus(t('statusReady'), '');
      }
      return;
    }

    // Multiple files queued -> PDF merge view
    state.activeCategory = 'general';

    renderCategoryTabs();
    renderStage();
    renderTargets();

    const mergeableCount = state.files.filter(isPdfMergeable).length;
    if (mergeableCount === 0) {
      setStatus(t('statusMultiNone'), 'error');
    } else {
      setStatus(t('statusMultiReady', { n: mergeableCount }), '');
    }
  }

  function handleSelectedFiles(fileList, append) {
    const incoming = Array.from(fileList || []);
    if (!incoming.length) return;

    if (append && state.files.length > 0) {
      state.files = state.files.concat(incoming);
    } else {
      state.files = incoming;
    }
    syncQueueUi();
  }

  function resetAll() {
    revokeUrl('previewUrl');
    revokeUrl('resultUrl');
    for (const url of state.thumbUrls.values()) {
      URL.revokeObjectURL(url);
    }
    state.thumbUrls.clear();
    state.textSnippets.clear();
    state.files = [];
    state.activeCategory = 'all';
    state.selectedTarget = null;
    dom.fileInput.value = '';
    dom.pasteTextarea.value = '';
    dom.resultCard.hidden = true;
    dom.resultAudio.hidden = true;
    dom.resultAudio.removeAttribute('src');
    setStatus('', '');
    renderCategoryTabs();
    renderStage();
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

    if (state.inputMode === 'file' && state.files.length === 0) {
      setStatus(t('statusNoInput'), 'error');
      return;
    }
    if (state.inputMode === 'paste' && !dom.pasteTextarea.value.trim()) {
      setStatus(t('statusNoInput'), 'error');
      return;
    }

    const single = getSingleFile();
    const singleExt = single ? getExt(single.name) : '';
    if (single && singleExt === 'pdf') {
      setStatus(t('statusPdfInput'), 'error');
      return;
    }
    if (single && singleExt === 'docx') {
      setStatus(t('statusDocxInput'), 'error');
      return;
    }

    const isAudioExtract = single && (detectCategory(single) === 'video' || detectCategory(single) === 'audio') && targetExt === 'wav';
    setStatus(isAudioExtract && detectCategory(single) === 'video' ? t('statusExtractingAudio') : t('statusWorking'), '');
    dom.convertBtn.disabled = true;
    dom.resultAudio.hidden = true;

    try {
      let outBlob;
      let outName;
      let oldSize = 0;
      let customMsg = null;

      if (state.inputMode === 'paste') {
        const srcName = dom.pasteFilename.value.trim() || 'snippet.txt';
        const srcExt = getExt(srcName) || 'txt';
        oldSize = new Blob([dom.pasteTextarea.value]).size;
        outBlob = await convertTextPayload(dom.pasteTextarea.value, srcName, srcExt, targetExt);
        outName = `${getBaseName(srcName)}.${targetExt}`;
      } else if (isMultiMode()) {
        const merged = await mergeFilesToPdfBlob(state.files);
        outBlob = merged.blob;
        const rawName = (dom.pdfFilename.value.trim() || 'merged.pdf');
        outName = rawName.toLowerCase().endsWith('.pdf') ? rawName : `${rawName}.pdf`;
        oldSize = state.files.reduce((sum, f) => sum + (isPdfMergeable(f) ? f.size : 0), 0);
        customMsg = merged.skippedFiles > 0
          ? t('statusMergedSkipped', { files: merged.includedFiles, pages: merged.pageCount, skipped: merged.skippedFiles })
          : t('statusMerged', { files: merged.includedFiles, pages: merged.pageCount });
      } else {
        const file = state.files[0];
        const sourceCat = detectCategory(file);
        oldSize = file.size;

        if (sourceCat === 'image') {
          outName = `${getBaseName(file.name)}.${targetExt}`;
          outBlob = await convertImageFile(file, targetExt);
        } else if (sourceCat === 'audio' || (sourceCat === 'video' && targetExt === 'wav')) {
          outName = sourceCat === 'video'
            ? `${getBaseName(file.name)}-audio.wav`
            : `${getBaseName(file.name)}.wav`;
          const audioRes = await extractAudioToWav(file);
          outBlob = audioRes.blob;
          customMsg = t('statusAudioDone', {
            dur: audioRes.duration.toFixed(1),
            rate: audioRes.sampleRate,
            ch: audioRes.channels === 1 ? t('chMono') : t('chStereo'),
            name: outName
          });
        } else if (sourceCat === 'video') {
          outName = `${getBaseName(file.name)}.${targetExt}`;
          const snap = await captureVideoFrame(file, targetExt);
          outBlob = snap.blob;
          customMsg = t('statusFrameInfo', { time: snap.time, to: targetExt });
        } else {
          outName = `${getBaseName(file.name)}.${targetExt}`;
          const text = await file.text();
          outBlob = await convertTextPayload(text, file.name, singleExt, targetExt);
        }
      }

      revokeUrl('resultUrl');
      state.resultUrl = URL.createObjectURL(outBlob);

      dom.resultName.textContent = outName;
      dom.resultSize.textContent = `${formatBytes(oldSize)} → ${formatBytes(outBlob.size)}`;
      dom.downloadLink.href = state.resultUrl;
      dom.downloadLink.download = outName;

      if (isAudioExtract) {
        dom.resultAudio.src = state.resultUrl;
        dom.resultAudio.hidden = false;
      }

      dom.resultCard.hidden = false;

      const a = document.createElement('a');
      a.href = state.resultUrl;
      a.download = outName;
      document.body.appendChild(a);
      a.click();
      a.remove();

      setStatus(
        customMsg || t('statusDone', {
          from: state.inputMode === 'paste' ? 'text' : (singleExt ? `.${singleExt}` : 'file'),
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
    dom.stepSourceLabel = document.getElementById('step-source-label');
    dom.stepOutputLabel = document.getElementById('step-output-label');
    dom.dropzoneToolbar = document.getElementById('dropzone-toolbar');
    dom.dropzoneReplaceBtn = document.getElementById('dropzone-replace-btn');
    dom.dropzoneClearBtn = document.getElementById('dropzone-clear-btn');
    dom.dropzone = document.getElementById('dropzone');
    dom.dropzoneEmpty = document.getElementById('dropzone-empty');
    dom.dropzoneStage = document.getElementById('dropzone-stage');
    dom.stageSingle = document.getElementById('stage-single');
    dom.stageMulti = document.getElementById('stage-multi');
    dom.dropTitle = document.getElementById('dropzone-title');
    dom.dropHint = document.getElementById('dropzone-hint');
    dom.metaLeft = document.getElementById('dropzone-meta-left');
    dom.metaRight = document.getElementById('dropzone-meta-right');
    dom.fileInput = document.getElementById('file-input');
    dom.pasteBox = document.getElementById('paste-box');
    dom.pasteFilenameLabel = document.getElementById('paste-filename-label');
    dom.pasteFilename = document.getElementById('paste-filename');
    dom.pasteTextarea = document.getElementById('paste-textarea');
    dom.queueTitle = document.getElementById('queue-title');
    dom.queueReorderHint = document.getElementById('queue-reorder-hint');
    dom.queueAddBtn = document.getElementById('queue-add-btn');
    dom.queueList = document.getElementById('queue-list');
    dom.pdfMergeCallout = document.getElementById('pdf-merge-callout');
    dom.pdfCalloutText = document.getElementById('pdf-callout-text');
    dom.pdfCalloutAddBtn = document.getElementById('pdf-callout-add-btn');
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
    dom.audioOptions = document.getElementById('audio-options');
    dom.audioRateLabel = document.getElementById('audio-rate-label');
    dom.audioRateOrig = document.getElementById('audio-rate-orig');
    dom.audioSampleRate = document.getElementById('audio-sample-rate');
    dom.audioMonoLabel = document.getElementById('audio-mono-label');
    dom.audioMono = document.getElementById('audio-mono');
    dom.pdfOptions = document.getElementById('pdf-options');
    dom.pdfFilenameLabel = document.getElementById('pdf-filename-label');
    dom.pdfFilename = document.getElementById('pdf-filename');
    dom.pdfHeadersLabel = document.getElementById('pdf-headers-label');
    dom.pdfHeaders = document.getElementById('pdf-headers');
    dom.convertBtn = document.getElementById('convert-btn');
    dom.resetBtn = document.getElementById('reset-btn');
    dom.status = document.getElementById('converter-status');
    dom.resultCard = document.getElementById('result-card');
    dom.resultName = document.getElementById('result-name');
    dom.resultSize = document.getElementById('result-size');
    dom.resultAudio = document.getElementById('result-audio');
    dom.downloadLink = document.getElementById('download-link');
    dom.matrixHeading = document.getElementById('matrix-heading');
    dom.matrixNote = document.getElementById('matrix-note');
    dom.matrixGrid = document.getElementById('matrix-grid');
    dom.legendNative = document.getElementById('legend-native');
    dom.legendPlanned = document.getElementById('legend-planned');

    document.addEventListener('az:langchange', (event) => {
      state.lang = event.detail && event.detail.lang === 'it' ? 'it' : 'en';
      applyTexts();
    });

    [dom.modeFileBtn, dom.modePasteBtn].forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.getAttribute('data-input-mode');
        state.inputMode = mode;
        dom.modeFileBtn.classList.toggle('is-active', mode === 'file');
        dom.modePasteBtn.classList.toggle('is-active', mode === 'paste');
        dom.dropzoneWrap.hidden = mode !== 'file';
        dom.pasteBox.hidden = mode !== 'paste';
        if (mode === 'file') {
          syncQueueUi();
          return;
        }
        renderTargets();
      });
    });

    dom.pasteTextarea.addEventListener('input', updateConvertButton);

    dom.tabs.addEventListener('click', (event) => {
      const btn = event.target.closest('.filter-tab');
      if (!btn) return;
      state.activeCategory = btn.getAttribute('data-cat');
      renderCategoryTabs();
      renderTargets();
    });

    // Dropzone click / keyboard / drag
    dom.dropzone.addEventListener('click', (event) => {
      if (state.files.length > 0) return;
      if (event.target.closest('button, audio, video, a, input')) return;
      state.appendMode = false;
      dom.fileInput.click();
    });
    dom.dropzone.addEventListener('keydown', (event) => {
      if (state.files.length > 0) return;
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        state.appendMode = false;
        dom.fileInput.click();
      }
    });
    dom.queueAddBtn.addEventListener('click', () => {
      state.appendMode = true;
      dom.fileInput.click();
    });
    dom.pdfCalloutAddBtn.addEventListener('click', () => {
      state.appendMode = true;
      dom.fileInput.click();
    });
    dom.dropzoneReplaceBtn.addEventListener('click', () => {
      state.appendMode = false;
      dom.fileInput.click();
    });
    dom.dropzoneClearBtn.addEventListener('click', resetAll);

    dom.fileInput.addEventListener('change', (event) => {
      handleSelectedFiles(event.target.files, state.appendMode);
      dom.fileInput.value = '';
      state.appendMode = false;
    });

    ['dragenter', 'dragover'].forEach((type) => {
      dom.dropzone.addEventListener(type, (event) => {
        if (state.dragSrcIdx !== null) return; // Internal card reorder
        event.preventDefault();
        dom.dropzone.classList.add('is-dragover');
      });
    });
    ['dragleave', 'drop'].forEach((type) => {
      dom.dropzone.addEventListener(type, (event) => {
        if (state.dragSrcIdx !== null) return;
        event.preventDefault();
        dom.dropzone.classList.remove('is-dragover');
      });
    });
    dom.dropzone.addEventListener('drop', (event) => {
      if (state.dragSrcIdx !== null) return;
      const files = event.dataTransfer && event.dataTransfer.files;
      if (files && files.length) {
        // Append when dropping onto an existing multi-file queue or PDF target; otherwise replace cleanly
        const shouldAppend = state.files.length > 1 || (state.files.length === 1 && state.selectedTarget === 'pdf');
        handleSelectedFiles(files, shouldAppend);
      }
    });

    // Visual queue click actions (add tile, reorder arrows, remove)
    dom.queueList.addEventListener('click', (event) => {
      const addTile = event.target.closest('[data-add-files]');
      if (addTile) {
        state.appendMode = true;
        dom.fileInput.click();
        return;
      }
      const removeBtn = event.target.closest('[data-remove]');
      if (removeBtn) {
        const idx = parseInt(removeBtn.getAttribute('data-remove'), 10);
        state.files.splice(idx, 1);
        syncQueueUi();
        return;
      }
      const moveBtn = event.target.closest('[data-move]');
      if (moveBtn) {
        const idx = parseInt(moveBtn.getAttribute('data-idx'), 10);
        const dir = moveBtn.getAttribute('data-move') === 'up' ? -1 : 1;
        const swap = idx + dir;
        if (swap >= 0 && swap < state.files.length) {
          const tmp = state.files[idx];
          state.files[idx] = state.files[swap];
          state.files[swap] = tmp;
          renderStage();
        }
      }
    });

    // Drag-and-drop reordering between cards in the visual queue
    dom.queueList.addEventListener('dragstart', (event) => {
      const card = event.target.closest('.vcard[data-idx]');
      if (!card) return;
      state.dragSrcIdx = parseInt(card.getAttribute('data-idx'), 10);
      card.classList.add('is-dragging');
      if (event.dataTransfer) {
        event.dataTransfer.effectAllowed = 'move';
        event.dataTransfer.setData('text/plain', String(state.dragSrcIdx));
      }
    });

    dom.queueList.addEventListener('dragover', (event) => {
      if (state.dragSrcIdx === null) return;
      const card = event.target.closest('.vcard[data-idx]');
      if (!card) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'move';
      dom.queueList.querySelectorAll('.vcard.is-drag-target').forEach((el) => {
        if (el !== card) el.classList.remove('is-drag-target');
      });
      const targetIdx = parseInt(card.getAttribute('data-idx'), 10);
      if (targetIdx !== state.dragSrcIdx) {
        card.classList.add('is-drag-target');
      }
    });

    dom.queueList.addEventListener('dragleave', (event) => {
      const card = event.target.closest('.vcard[data-idx]');
      if (card) card.classList.remove('is-drag-target');
    });

    dom.queueList.addEventListener('drop', (event) => {
      if (state.dragSrcIdx === null) return;
      event.preventDefault();
      event.stopPropagation();
      const card = event.target.closest('.vcard[data-idx]');
      const fromIdx = state.dragSrcIdx;
      state.dragSrcIdx = null;
      dom.queueList.querySelectorAll('.vcard').forEach((el) => {
        el.classList.remove('is-dragging', 'is-drag-target');
      });
      if (!card) return;
      const toIdx = parseInt(card.getAttribute('data-idx'), 10);
      if (isNaN(toIdx) || fromIdx === toIdx) return;
      const [moved] = state.files.splice(fromIdx, 1);
      state.files.splice(toIdx, 0, moved);
      renderStage();
    });

    dom.queueList.addEventListener('dragend', () => {
      state.dragSrcIdx = null;
      dom.queueList.querySelectorAll('.vcard').forEach((el) => {
        el.classList.remove('is-dragging', 'is-drag-target');
      });
    });

    // Target selection
    dom.targetGrid.addEventListener('click', (event) => {
      const btn = event.target.closest('.target-btn');
      if (!btn) return;
      state.selectedTarget = btn.getAttribute('data-target');
      renderTargets();
      if (btn.getAttribute('data-native') === 'false') {
        setStatus(t('statusPlanned', { to: state.selectedTarget }), '');
      } else if (state.files.length > 0 || dom.pasteTextarea.value.trim()) {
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
