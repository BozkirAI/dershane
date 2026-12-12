import type {
  OpenEndedQuestion,
  PdfBookletConfig,
  Question,
} from '../types';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeSvgMarkup(svg: string | undefined): string {
  if (!svg) return '';
  const trimmed = svg.trim();
  if (!trimmed.toLowerCase().startsWith('<svg')) {
    return '';
  }
  // Strict XSS hardening: strip dangerous elements, event handlers (quoted & unquoted), and javascript:/data: URIs
  return trimmed
    .replace(/<(script|foreignObject|iframe|object|embed|link|style)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|foreignObject|iframe|object|embed|link)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"\s*(?:javascript|vbscript|data):[^"]*"|'\s*(?:javascript|vbscript|data):[^']*')/gi, '');
}

function renderMultipleChoiceQuestion(question: Question, index: number): string {
  const svgHtml = sanitizeSvgMarkup(question.svgDiagram);
  const optionsHtml = question.options
    .map((opt) => {
      const optSvg = sanitizeSvgMarkup(opt.svg);
      return `<li class="option-item"><span class="option-key">${escapeHtml(opt.key)})</span> <span class="option-text">${escapeHtml(opt.text)}</span>${optSvg ? `<div class="option-svg">${optSvg}</div>` : ''}</li>`;
    })
    .join('');

  return [
    `<article class="question-block" data-question-id="${escapeHtml(question.id)}">`,
    `<div class="question-header"><strong>${index + 1}.</strong> <span class="question-meta">[${escapeHtml(question.kazanimCode)} · ${escapeHtml(question.difficulty)}]</span></div>`,
    svgHtml ? `<div class="question-diagram">${svgHtml}</div>` : '',
    `<p class="question-stem">${escapeHtml(question.stem)}</p>`,
    `<ul class="options-list">${optionsHtml}</ul>`,
    `</article>`,
  ]
    .filter(Boolean)
    .join('\n');
}

function renderOpenEndedQuestion(
  question: OpenEndedQuestion,
  index: number
): string {
  const svgHtml = sanitizeSvgMarkup(question.svgDiagram);
  return [
    `<article class="question-block open-ended-block" data-question-id="${escapeHtml(question.id)}">`,
    `<div class="question-header"><strong>Soru ${index + 1} (${question.maxPoints} Puan)</strong> <span class="question-meta">[${escapeHtml(question.kazanimCode)}]</span></div>`,
    svgHtml ? `<div class="question-diagram">${svgHtml}</div>` : '',
    `<p class="question-stem">${escapeHtml(question.prompt)}</p>`,
    `<div class="answer-lines" aria-label="Yazılı cevap alanı">${'<div class="answer-line"></div>'.repeat(6)}</div>`,
    `</article>`,
  ]
    .filter(Boolean)
    .join('\n');
}

function renderOpticalBubbleSheet(questions: Question[]): string {
  if (questions.length === 0) return '';
  const rows = questions
    .map(
      (_, idx) =>
        `<div class="optical-row"><span class="optical-num">${idx + 1}.</span>${(['A', 'B', 'C', 'D', 'E'] as const)
          .map((k) => `<span class="bubble">${k}</span>`)
          .join('')}</div>`
    )
    .join('\n');

  return [
    `<section class="optical-sheet page-break">`,
    `<h2>Optik Cevap Formu</h2>`,
    `<div class="student-box"><span>Ad Soyad: ___________________________</span><span>Sınıf / No: _______________</span><span>Tarih: ___/___/20___</span></div>`,
    `<div class="optical-grid">${rows}</div>`,
    `</section>`,
  ].join('\n');
}

function renderAnswerKeyAndRubricPage(config: PdfBookletConfig): string {
  const mcQuestions = config.questions ?? [];
  const oeQuestions = config.openEndedQuestions ?? [];
  const parts: string[] = [];

  if (config.includeAnswerKey && mcQuestions.length > 0) {
    const keyItems = mcQuestions
      .map(
        (q, idx) =>
          `<div class="answer-key-cell"><strong>${idx + 1}:</strong> ${escapeHtml(q.correctKey)}</div>`
      )
      .join('');
    parts.push(
      `<h2>Cevap Anahtarı</h2><div class="answer-key-grid">${keyItems}</div>`
    );
  }

  if (config.includeSolutions && mcQuestions.length > 0) {
    const solutions = mcQuestions
      .map(
        (q, idx) =>
          `<div class="solution-item"><strong>${idx + 1}. (${escapeHtml(q.correctKey)})</strong><ol>${q.solutionSteps
            .map((step) => `<li>${escapeHtml(step)}</li>`)
            .join('')}</ol></div>`
      )
      .join('');
    parts.push(`<h2>Çözüm Adımları</h2><div class="solutions-list">${solutions}</div>`);
  }

  if (config.includeRubric && oeQuestions.length > 0) {
    const rubrics = oeQuestions
      .map((q, idx) => {
        const rows = q.rubric
          .map(
            (r, rIdx) =>
              `<tr><td>${rIdx + 1}</td><td>${escapeHtml(r.step)}</td><td>${r.points}</td></tr>`
          )
          .join('');
        return [
          `<div class="rubric-block">`,
          `<h3>Açık Uçlu Soru ${idx + 1} Puanlama Anahtarı (${q.maxPoints} Puan)</h3>`,
          `<table class="rubric-table"><thead><tr><th>#</th><th>Ölçüt</th><th>Puan</th></tr></thead><tbody>${rows}</tbody></table>`,
          `<p class="model-answer"><strong>Model Cevap:</strong> ${escapeHtml(q.modelAnswer)}</p>`,
          `</div>`,
        ].join('');
      })
      .join('\n');
    parts.push(`<h2>Açık Uçlu Puanlama Anahtarı (Rubrik)</h2>${rubrics}`);
  }

  if (parts.length === 0) return '';
  return `<section class="detachable-key page-break">${parts.join('\n')}</section>`;
}

/**
 * Generates a self-contained, print-ready HTML booklet (2-column ÖSYM or Okul Yazılısı format)
 * with embedded SVG diagrams, optional optical answer bubble sheet, and detachable answer key / rubric page.
 */
export function generateBookletHtml(config: PdfBookletConfig): string {
  const mcQuestions = config.questions ?? [];
  const oeQuestions = config.openEndedQuestions ?? [];
  const examBadge =
    config.examType === 'osym_deneme'
      ? 'ÖSYM TİPİ DENEME KİTAPÇIĞI'
      : 'OKUL YAZILISI SINAV KAĞIDI';

  const mcHtml = mcQuestions.map(renderMultipleChoiceQuestion).join('\n');
  const oeHtml = oeQuestions.map(renderOpenEndedQuestion).join('\n');
  const opticalHtml = config.includeOpticalSheet
    ? renderOpticalBubbleSheet(mcQuestions)
    : '';
  const keyHtml = renderAnswerKeyAndRubricPage(config);

  const printStyles = `
@page { size: A4 portrait; margin: 14mm 12mm; }
* { box-sizing: border-box; }
html, body { margin: 0; padding: 0; background: #fff; color: #111; }
body { font-family: "Times New Roman", Georgia, serif; font-size: 10.5pt; line-height: 1.4; }
.booklet-header { border: 1.5pt solid #111; padding: 8pt 12pt; margin-bottom: 12pt; break-inside: avoid; break-after: avoid; page-break-after: avoid; }
.booklet-badge { font-size: 8.5pt; font-weight: bold; letter-spacing: 0.08em; }
.booklet-title { margin: 4pt 0 2pt; font-size: 14pt; }
.booklet-subtitle { margin: 0; font-size: 10pt; }
.student-strip { display: flex; justify-content: space-between; margin-top: 8pt; padding-top: 6pt; border-top: 0.75pt solid #444; font-size: 9.5pt; }
.questions-container { column-count: ${config.columns}; column-gap: 16pt; column-rule: 0.5pt solid #888; column-fill: auto; }
.question-block { break-inside: avoid; page-break-inside: avoid; margin-bottom: 12pt; display: inline-block; width: 100%; }
.question-header { margin-bottom: 3pt; }
.question-meta { font-size: 8pt; color: #444; }
.question-stem { margin: 4pt 0 6pt; }
.question-diagram svg { max-width: 100%; height: auto; display: block; margin: 4pt auto; }
.options-list { list-style: none; padding: 0; margin: 0; }
.option-item { margin-bottom: 2.5pt; }
.option-key { font-weight: bold; }
.answer-lines { margin-top: 6pt; }
.answer-line { border-bottom: 0.6pt dashed #555; height: 18pt; }
.page-break { page-break-before: always; break-before: page; }
.optical-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6pt 12pt; margin-top: 10pt; }
.optical-row { display: flex; align-items: center; gap: 5pt; font-size: 9pt; }
.optical-num { width: 22pt; font-weight: bold; }
.bubble { display: inline-flex; align-items: center; justify-content: center; width: 15pt; height: 15pt; border: 1pt solid #111; border-radius: 50%; font-size: 8pt; }
.student-box { display: flex; justify-content: space-between; margin: 8pt 0 12pt; font-size: 9.5pt; }
.answer-key-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 6pt; margin-bottom: 12pt; }
.answer-key-cell { border: 0.6pt solid #333; padding: 3pt 6pt; font-size: 9.5pt; }
.rubric-table { width: 100%; border-collapse: collapse; margin: 6pt 0; font-size: 9.5pt; }
.rubric-table th, .rubric-table td { border: 0.6pt solid #333; padding: 4pt 6pt; text-align: left; }
@media print { .no-print { display: none; } }
`.trim();

  return [
    '<!DOCTYPE html>',
    '<html lang="tr">',
    '<head>',
    '<meta charset="UTF-8" />',
    `<title>${escapeHtml(config.title)}</title>`,
    `<style>${printStyles}</style>`,
    '</head>',
    '<body>',
    '<header class="booklet-header">',
    `<div class="booklet-badge">${examBadge} · ${config.grade}. SINIF</div>`,
    `<h1 class="booklet-title">${escapeHtml(config.title)}</h1>`,
    config.subtitle
      ? `<p class="booklet-subtitle">${escapeHtml(config.subtitle)}</p>`
      : '',
    config.headerNotes
      ? `<p class="booklet-notes">${escapeHtml(config.headerNotes)}</p>`
      : '',
    '<div class="student-strip"><span>Adı Soyadı: ______________________</span><span>Sınıf / Şube: ________</span><span>Okul No: ________</span></div>',
    '</header>',
    `<main class="questions-container" data-columns="${config.columns}">`,
    mcHtml,
    oeHtml,
    '</main>',
    opticalHtml,
    keyHtml,
    '</body>',
    '</html>',
  ]
    .filter(Boolean)
    .join('\n');
}

export function openBookletPrintDialog(config: PdfBookletConfig): {
  html: string;
  opened: boolean;
} {
  const html = generateBookletHtml(config);
  if (typeof window === 'undefined' || typeof document === 'undefined' || !document.body) {
    return { html, opened: false };
  }

  // Primary strategy: off-screen A4-sized srcdoc iframe so Chromium lays out content completely before print()
  // (avoids blank page caused by about:blank onload firing before doc.write or 0x0 viewport collapse).
  try {
    const iframe = document.createElement('iframe');
    iframe.setAttribute('aria-hidden', 'true');
    iframe.setAttribute('title', config.title || 'PDF Kitapçık');
    iframe.style.position = 'fixed';
    iframe.style.left = '-9999px';
    iframe.style.top = '0';
    iframe.style.width = '794px';
    iframe.style.height = '1123px';
    iframe.style.border = '0';
    iframe.style.opacity = '0';
    iframe.style.pointerEvents = 'none';

    let printed = false;
    const cleanup = () => {
      window.setTimeout(() => {
        if (iframe.parentNode) {
          iframe.parentNode.removeChild(iframe);
        }
      }, 1500);
    };

    const triggerPrint = () => {
      if (printed) return;
      const win = iframe.contentWindow;
      const bodyHtml = iframe.contentDocument?.body?.innerHTML?.trim() ?? '';
      if (!win || !bodyHtml) return;
      printed = true;

      win.addEventListener('afterprint', cleanup, { once: true });
      const runPrint = () => {
        try {
          win.focus();
          win.print();
        } catch {
          // Ignore print dialog exceptions in headless/jsdom environments
        }
        window.setTimeout(cleanup, 60_000);
      };

      if (typeof win.requestAnimationFrame === 'function') {
        win.requestAnimationFrame(() => win.requestAnimationFrame(runPrint));
      } else {
        window.setTimeout(runPrint, 60);
      }
    };

    iframe.onload = triggerPrint;
    iframe.srcdoc = html;
    document.body.appendChild(iframe);
    return { html, opened: true };
  } catch {
    // Fall through to Blob URL window fallback
  }

  // Fallback strategy: open printable HTML via Blob URL
  try {
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const blobUrl = URL.createObjectURL(blob);
    const popup = window.open(blobUrl, '_blank');
    if (popup) {
      popup.addEventListener(
        'load',
        () => {
          try {
            popup.focus();
            popup.print();
          } finally {
            window.setTimeout(() => URL.revokeObjectURL(blobUrl), 10_000);
          }
        },
        { once: true },
      );
      return { html, opened: true };
    }
    URL.revokeObjectURL(blobUrl);
  } catch {
    // Ignore
  }

  return { html, opened: false };
}
