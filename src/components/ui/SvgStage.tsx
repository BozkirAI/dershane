import { useMemo, type CSSProperties, type ReactNode } from 'react';

export interface SvgStageProps {
  /** Trusted or generated inline SVG markup string; sanitized before rendering. */
  svg?: string;
  /** Alternatively render inline React SVG nodes directly. */
  children?: ReactNode;
  title?: string;
  description?: string;
  maxHeight?: number | string;
  framed?: boolean;
  className?: string;
}

const ALLOWED_SVG_TAGS = new Set([
  'svg',
  'g',
  'path',
  'circle',
  'ellipse',
  'rect',
  'line',
  'polyline',
  'polygon',
  'text',
  'tspan',
  'defs',
  'marker',
  'lineargradient',
  'radialgradient',
  'stop',
  'clippath',
  'title',
  'desc',
]);

const ALLOWED_SVG_ATTRS = new Set([
  'xmlns',
  'viewbox',
  'width',
  'height',
  'preserveaspectratio',
  'role',
  'aria-label',
  'aria-hidden',
  'id',
  'class',
  'fill',
  'fill-opacity',
  'fill-rule',
  'stroke',
  'stroke-width',
  'stroke-opacity',
  'stroke-dasharray',
  'stroke-dashoffset',
  'stroke-linecap',
  'stroke-linejoin',
  'opacity',
  'transform',
  'd',
  'cx',
  'cy',
  'r',
  'rx',
  'ry',
  'x',
  'y',
  'x1',
  'y1',
  'x2',
  'y2',
  'dx',
  'dy',
  'points',
  'font-size',
  'font-family',
  'font-weight',
  'font-style',
  'text-anchor',
  'dominant-baseline',
  'letter-spacing',
  'offset',
  'stop-color',
  'stop-opacity',
  'gradientunits',
  'markerwidth',
  'markerheight',
  'refx',
  'refy',
  'orient',
  'marker-end',
  'marker-start',
  'marker-mid',
  'clip-path',
  'vector-effect',
]);

function isSafeSvgAttrValue(attrName: string, value: string): boolean {
  const lowerVal = value.trim().toLowerCase();
  if (/(?:javascript|vbscript|data)\s*:/i.test(lowerVal)) {
    return false;
  }
  if (
    (attrName === 'fill' ||
      attrName === 'stroke' ||
      attrName === 'clip-path' ||
      attrName === 'marker-end' ||
      attrName === 'marker-start' ||
      attrName === 'marker-mid') &&
    lowerVal.includes('url(') &&
    !/^url\(#[-a-z0-9_]+\)$/i.test(lowerVal)
  ) {
    return false;
  }
  return true;
}

/**
 * Strict allowlist SVG sanitizer using DOMParser (with hardened regex fallback
 * for non-DOM environments). Blocks stored XSS via <script>, <foreignObject>,
 * <img>, <animate>, <set>, <use>, event handlers, and javascript:/data: URIs.
 */
export function sanitizeSvgMarkup(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed.toLowerCase().startsWith('<svg')) {
    return '';
  }

  if (typeof DOMParser !== 'undefined' && typeof XMLSerializer !== 'undefined') {
    try {
      const parser = new DOMParser();
      const doc = parser.parseFromString(trimmed, 'image/svg+xml');
      const root = doc.documentElement;
      if (
        !root ||
        root.tagName.toLowerCase() !== 'svg' ||
        root.querySelector('parsererror')
      ) {
        return '';
      }

      const walkAndClean = (el: Element) => {
        // Clean attributes against strict allowlist
        for (const attr of Array.from(el.attributes)) {
          const name = attr.name.toLowerCase();
          if (
            name.startsWith('on') ||
            !ALLOWED_SVG_ATTRS.has(name) ||
            !isSafeSvgAttrValue(name, attr.value)
          ) {
            el.removeAttribute(attr.name);
          }
        }
        // Recurse through children and remove disallowed elements
        for (const child of Array.from(el.children)) {
          if (!ALLOWED_SVG_TAGS.has(child.tagName.toLowerCase())) {
            child.remove();
          } else {
            walkAndClean(child);
          }
        }
      };

      walkAndClean(root);
      return new XMLSerializer().serializeToString(root);
    } catch {
      return '';
    }
  }

  // Non-DOM fallback: strip all dangerous elements, event handlers, and scriptable URIs
  return trimmed
    .replace(/<(script|foreignObject|iframe|object|embed|style|link|img|animate|set|use)[\s\S]*?<\/\1>/gi, '')
    .replace(/<(script|foreignObject|iframe|object|embed|style|link|img|animate|set|use)[^>]*\/?>/gi, '')
    .replace(/\son[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/(?:xlink:)?href\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '');
}

export function SvgStage({
  svg,
  children,
  title,
  description,
  maxHeight,
  framed = true,
  className = '',
}: SvgStageProps) {
  const safeSvg = useMemo(() => (svg ? sanitizeSvgMarkup(svg) : ''), [svg]);

  const stageStyle = useMemo<CSSProperties | undefined>(() => {
    if (maxHeight === undefined) {
      return undefined;
    }
    const resolved = typeof maxHeight === 'number' ? `${maxHeight}px` : maxHeight;
    return { ['--svg-stage-max-height' as string]: resolved };
  }, [maxHeight]);

  const classes = [
    'ds-svg-stage',
    framed ? '' : 'ds-svg-stage--unframed',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={classes} style={stageStyle}>
      {title ? (
        <div className="ds-svg-stage-header">
          <span className="ds-svg-stage-title">{title}</span>
        </div>
      ) : null}

      <div className="ds-svg-canvas">
        {svg ? (
          <div
            style={{ width: '100%' }}
            dangerouslySetInnerHTML={{ __html: safeSvg }}
          />
        ) : (
          children
        )}
      </div>

      {description ? (
        <figcaption className="ds-svg-caption">{description}</figcaption>
      ) : null}
    </figure>
  );
}
