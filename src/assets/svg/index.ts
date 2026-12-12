/**
 * Reusable Educational SVG Diagram Generators — Barrel Export & Registry
 */

export * from './geometry';
export * from './physics';
export * from './chemistry';
export * from './biology';

import {
  createCircleChordTangentSvg,
  createCoordinateLineSvg,
  createParabolaSvg,
  createRightTriangleSvg,
  createUnitCircleSvg,
} from './geometry';
import {
  createCircuitSvg,
  createInclinedPlaneSvg,
  createProjectileSvg,
  createVectorAdditionSvg,
  createWaveSvg,
} from './physics';
import {
  createBohrAtomSvg,
  createEnthalpyGraphSvg,
  createGasPistonSvg,
  createPhScaleSvg,
} from './chemistry';
import {
  createCellStructureSvg,
  createEnergyPyramidSvg,
  createMitosisPhaseSvg,
} from './biology';

export type SvgDiagramRenderer = () => string;

export const SVG_DIAGRAM_REGISTRY: Record<string, SvgDiagramRenderer> = {
  'geom-right-triangle': () => createRightTriangleSvg({ a: 3, b: 4, c: 5, angleDeg: 37 }),
  'geom-unit-circle': () => createUnitCircleSvg({ angleDeg: 30, showSin: true, showCos: true }),
  'geom-parabola': () => createParabolaSvg({ a: 1, b: -4, c: 3 }),
  'geom-circle-chord-tangent': () => createCircleChordTangentSvg(),
  'geom-coordinate-line': () => createCoordinateLineSvg({ x1: 1, y1: 2, x2: 5, y2: 5 }),

  'phys-inclined-plane': () => createInclinedPlaneSvg({ angleDeg: 30, massKg: 4 }),
  'phys-projectile': () => createProjectileSvg({ v0: 40, angleDeg: 37, g: 10 }),
  'phys-circuit-series': () =>
    createCircuitSvg({ mode: 'series', voltageV: 24, r1Ohm: 4, r2Ohm: 8 }),
  'phys-circuit-parallel': () =>
    createCircuitSvg({ mode: 'parallel', voltageV: 12, r1Ohm: 6, r2Ohm: 3 }),
  'phys-wave': () => createWaveSvg({ amplitude: 2, wavelength: 4, frequencyHz: 5 }),
  'phys-vector-addition': () =>
    createVectorAdditionSvg({ f1: 6, angle1Deg: 0, f2: 8, angle2Deg: 90 }),

  'chem-bohr-atom': () => createBohrAtomSvg({ atomicNumber: 11 }),
  'chem-ph-scale': () => createPhScaleSvg({ ph: 3.5 }),
  'chem-enthalpy-exo': () =>
    createEnthalpyGraphSvg({ reactantsEnergyKj: 80, productsEnergyKj: 20, activationPeakKj: 130 }),
  'chem-enthalpy-endo': () =>
    createEnthalpyGraphSvg({ reactantsEnergyKj: 30, productsEnergyKj: 95, activationPeakKj: 140 }),
  'chem-gas-piston': () =>
    createGasPistonSvg({ volumeL: 8.2, pressureAtm: 3, temperatureK: 300, moles: 1 }),

  'bio-cell-animal': () => createCellStructureSvg({ cellType: 'animal' }),
  'bio-cell-plant': () => createCellStructureSvg({ cellType: 'plant' }),
  'bio-mitosis-profaz': () => createMitosisPhaseSvg({ phase: 'profaz' }),
  'bio-mitosis-metafaz': () => createMitosisPhaseSvg({ phase: 'metafaz' }),
  'bio-mitosis-anafaz': () => createMitosisPhaseSvg({ phase: 'anafaz' }),
  'bio-mitosis-telofaz': () => createMitosisPhaseSvg({ phase: 'telofaz' }),
  'bio-energy-pyramid': () => createEnergyPyramidSvg({ producerEnergyKcal: 10000 }),
};

export function getSvgDiagramById(svgDiagramId: string): string | undefined {
  const renderer = SVG_DIAGRAM_REGISTRY[svgDiagramId];
  return renderer ? renderer() : undefined;
}

export function listSvgDiagramIds(): string[] {
  return Object.keys(SVG_DIAGRAM_REGISTRY);
}
