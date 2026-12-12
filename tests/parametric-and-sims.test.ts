import { describe, it, expect } from 'vitest';
import {
  PARAMETRIC_TEMPLATES,
  getTemplateById,
  generateQuestionFromTemplate,
  generateTwinQuestion,
  generateTwinForTemplate,
  generateParametricSet,
  createRng,
} from '../src/engines/parametric';
import {
  SVG_DIAGRAM_REGISTRY,
  getSvgDiagramById,
  listSvgDiagramIds,
} from '../src/assets/svg';
import {
  simulations,
  externalSimulations,
  getSimulationById,
  getSimulationsBySubject,
  getSimulationsByGrade,
  getExternalSimulationsBySubject,
  getExternalSimulationsByGrade,
} from '../src/simulations';

function assertValidSvg(svg: string, contextLabel: string): void {
  expect(typeof svg, `${contextLabel}: SVG must be string`).toBe('string');
  const trimmed = svg.trim();
  expect(trimmed.startsWith('<svg'), `${contextLabel}: must start with <svg`).toBe(true);
  expect(trimmed.endsWith('</svg>'), `${contextLabel}: must end with </svg>`).toBe(true);
  expect(trimmed, `${contextLabel}: must include viewBox`).toContain('viewBox=');
  expect(trimmed, `${contextLabel}: must include accessible <title>`).toContain('<title');
  expect(trimmed, `${contextLabel}: must not contain NaN`).not.toContain('NaN');
  expect(trimmed, `${contextLabel}: must not contain undefined`).not.toContain('undefined');
}

describe('Parametric Twin-Question Engine', () => {
  it('exposes deterministic Mulberry32 PRNG', () => {
    const a = createRng(12345);
    const b = createRng(12345);
    const c = createRng(54321);

    const seqA = [a(), a(), a(), a(), a()];
    const seqB = [b(), b(), b(), b(), b()];
    const seqC = [c(), c(), c(), c(), c()];

    expect(seqA).toEqual(seqB);
    expect(seqA).not.toEqual(seqC);
    for (const v of seqA) {
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });

  it('registers parametric templates across grades 9, 10, 11 and math/physics/chemistry', () => {
    expect(PARAMETRIC_TEMPLATES.length).toBeGreaterThanOrEqual(20);

    const grades = new Set(PARAMETRIC_TEMPLATES.map((t) => t.grade));
    expect(grades).toEqual(new Set([9, 10, 11]));

    const subjects = new Set(PARAMETRIC_TEMPLATES.map((t) => t.subjectId));
    expect(subjects.has('matematik')).toBe(true);
    expect(subjects.has('fizik')).toBe(true);
    expect(subjects.has('kimya')).toBe(true);

    const ids = new Set(PARAMETRIC_TEMPLATES.map((t) => t.id));
    expect(ids.size).toBe(PARAMETRIC_TEMPLATES.length);
  });

  it('produces identical questions for the same seed and valid distinct twins for different seeds', () => {
    for (const tpl of PARAMETRIC_TEMPLATES) {
      expect(getTemplateById(tpl.id)).toBe(tpl);

      const q1 = generateQuestionFromTemplate(tpl.id, 2025);
      const q2 = generateTwinQuestion(tpl.id, 2025);
      expect(q1).toEqual(q2);

      // Structural & educational validity
      expect(q1.grade).toBe(tpl.grade);
      expect(q1.subjectId).toBe(tpl.subjectId);
      expect(q1.source).toBe('parametric');
      expect(q1.stem.length).toBeGreaterThan(10);
      expect(q1.options).toHaveLength(5);
      expect(q1.options.map((o) => o.key)).toEqual(['A', 'B', 'C', 'D', 'E']);
      expect(['A', 'B', 'C', 'D', 'E']).toContain(q1.correctKey);
      expect(q1.solutionSteps.length).toBeGreaterThanOrEqual(1);

      // No duplicate option texts
      const optionTexts = new Set(q1.options.map((o) => o.text.trim()));
      expect(optionTexts.size, `Duplicate options in ${tpl.id}`).toBe(5);

      // Valid SVG if diagram present
      if (q1.svgDiagram) {
        assertValidSvg(q1.svgDiagram, `parametric:${tpl.id}`);
      }

      // Guaranteed distinct twin
      const twin = generateTwinForTemplate(tpl.id, 2025);
      expect(twin.seed).not.toBe(2025);
      expect(twin.question.stem).not.toBe(q1.stem);
      expect(twin.question.options).toHaveLength(5);
      expect(new Set(twin.question.options.map((o) => o.text.trim())).size).toBe(5);
    }
  });

  it('supports filtering via generateParametricSet and throws on unknown template ID', () => {
    const g11Math = generateParametricSet({ grade: 11, subjectId: 'matematik', count: 5, seed: 77 });
    expect(g11Math).toHaveLength(5);
    for (const q of g11Math) {
      expect(q.grade).toBe(11);
      expect(q.subjectId).toBe('matematik');
    }

    expect(() => generateQuestionFromTemplate('non-existent-template', 1)).toThrow();
  });
});

describe('Reusable Educational SVG Diagram Generators', () => {
  it('renders valid accessible <svg> strings for every entry in SVG_DIAGRAM_REGISTRY', () => {
    const ids = listSvgDiagramIds();
    expect(ids.length).toBeGreaterThanOrEqual(15);

    for (const id of ids) {
      const svg = getSvgDiagramById(id);
      expect(svg, `Missing SVG for ${id}`).toBeDefined();
      assertValidSvg(svg!, `registry:${id}`);
      expect(SVG_DIAGRAM_REGISTRY[id]()).toBe(svg);
    }

    expect(getSvgDiagramById('unknown-svg-id')).toBeUndefined();
  });
});

describe('Interactive Headless Simulations & External Catalog', () => {
  it('registers all 10 interactive simulations with valid math outputs and live SVGs at default, min, and max bounds', () => {
    expect(simulations.length).toBe(10);

    const ids = new Set(simulations.map((s) => s.id));
    expect(ids.size).toBe(10);

    for (const sim of simulations) {
      expect(getSimulationById(sim.id)).toBe(sim);
      expect(sim.title.length).toBeGreaterThan(3);
      expect(sim.parameters.length).toBeGreaterThanOrEqual(1);

      const minParams: Record<string, number> = {};
      const maxParams: Record<string, number> = {};
      for (const p of sim.parameters) {
        expect(p.min).toBeLessThanOrEqual(p.defaultValue);
        expect(p.defaultValue).toBeLessThanOrEqual(p.max);
        expect(p.step).toBeGreaterThan(0);
        minParams[p.key] = p.min;
        maxParams[p.key] = p.max;
      }

      for (const [label, params] of [
        ['default', sim.defaultParams],
        ['min', minParams],
        ['max', maxParams],
      ] as const) {
        const result = sim.compute(params);
        expect(Object.keys(result.outputs).length).toBeGreaterThan(0);
        for (const [k, v] of Object.entries(result.outputs)) {
          if (typeof v === 'number') {
            expect(Number.isNaN(v), `${sim.id} (${label}) output ${k} is NaN`).toBe(false);
          }
        }
        const svg = sim.renderSvg(params);
        assertValidSvg(svg, `sim:${sim.id}:${label}`);
      }
    }

    expect(getSimulationsBySubject('fizik').length).toBeGreaterThanOrEqual(4);
    expect(getSimulationsBySubject('kimya').length).toBeGreaterThanOrEqual(3);
    expect(getSimulationsBySubject('matematik').length).toBeGreaterThanOrEqual(2);
    expect(getSimulationsBySubject('biyoloji').length).toBeGreaterThanOrEqual(1);

    expect(getSimulationsByGrade(9).length).toBeGreaterThanOrEqual(1);
    expect(getSimulationsByGrade(10).length).toBeGreaterThanOrEqual(3);
    expect(getSimulationsByGrade(11).length).toBeGreaterThanOrEqual(5);
  });

  it('provides curated open-source external PhET/GeoGebra simulation links across grades 9, 10, 11', () => {
    expect(externalSimulations.length).toBeGreaterThanOrEqual(10);

    for (const ext of externalSimulations) {
      expect(['phet', 'geogebra']).toContain(ext.provider);
      expect(ext.url.startsWith('https://')).toBe(true);
      expect(ext.grades.length).toBeGreaterThanOrEqual(1);
      for (const g of ext.grades) {
        expect([9, 10, 11]).toContain(g);
      }
      expect(ext.description).not.toMatch(/mtal|mesem/i);
    }

    expect(getExternalSimulationsByGrade(9).length).toBeGreaterThan(0);
    expect(getExternalSimulationsByGrade(10).length).toBeGreaterThan(0);
    expect(getExternalSimulationsByGrade(11).length).toBeGreaterThan(0);
    expect(getExternalSimulationsBySubject('fizik').length).toBeGreaterThan(0);
  });
});
