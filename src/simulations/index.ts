/**
 * Interactive Headless Simulations Registry
 * Exports all built-in pure-math + pure-SVG simulations and curated external PhET/GeoGebra links.
 */

import type { Grade, SubjectId } from '../types/curriculum';
import type { ExternalSimulationLink, SimulationDefinition } from '../types/engines';
import { bohrAtomBuilder } from './bohrAtomBuilder';
import { EXTERNAL_SIMULATIONS } from './externalCatalog';
import { idealGasPiston } from './idealGasPiston';
import { ohmCircuitLab } from './ohmCircuitLab';
import { parabolaExplorer } from './parabolaExplorer';
import { phTitrationLab } from './phTitrationLab';
import { populationEcology } from './populationEcology';
import { projectileMotion } from './projectileMotion';
import { trigonometryUnitCircle } from './trigonometryUnitCircle';
import { vectorAddition } from './vectorAddition';
import { waveOpticsLab } from './waveOpticsLab';

export {
  trigonometryUnitCircle,
  parabolaExplorer,
  projectileMotion,
  ohmCircuitLab,
  vectorAddition,
  waveOpticsLab,
  idealGasPiston,
  bohrAtomBuilder,
  phTitrationLab,
  populationEcology,
};

export const simulations: SimulationDefinition[] = [
  trigonometryUnitCircle,
  parabolaExplorer,
  projectileMotion,
  ohmCircuitLab,
  vectorAddition,
  waveOpticsLab,
  idealGasPiston,
  bohrAtomBuilder,
  phTitrationLab,
  populationEcology,
];

export const externalSimulations: ExternalSimulationLink[] = EXTERNAL_SIMULATIONS;

export function getSimulationById(id: string): SimulationDefinition | undefined {
  return simulations.find((sim) => sim.id === id);
}

export function getSimulationsBySubject(subjectId: SubjectId): SimulationDefinition[] {
  return simulations.filter((sim) => sim.subjectId === subjectId);
}

export function getSimulationsByGrade(grade: Grade): SimulationDefinition[] {
  return simulations.filter((sim) =>
    Array.isArray(sim.grade) ? sim.grade.includes(grade) : sim.grade === grade,
  );
}

export function getExternalSimulationsBySubject(subjectId: SubjectId): ExternalSimulationLink[] {
  return externalSimulations.filter((sim) => sim.subjectId === subjectId);
}

export function getExternalSimulationsByGrade(grade: Grade): ExternalSimulationLink[] {
  return externalSimulations.filter((sim) => sim.grades.includes(grade));
}
