import type {
  ErrorBoxEntry,
  FSRSCardState,
  Grade,
  QuestionTelemetry,
  SkillMasteryLevel,
  SkillTreeNode,
  SubjectCurriculum,
  SubjectId,
} from '../types';
import { getAllItems, putMany } from '../storage/indexedDb';

export interface SkillTreeBuildInputs {
  telemetry: QuestionTelemetry[];
  errorBox: ErrorBoxEntry[];
  flashcardStates: FSRSCardState[];
  prerequisiteOverrides?: Record<string, string[]>;
}

export function makeSkillNodeId(
  grade: Grade,
  subjectId: SubjectId,
  topicId: string
): string {
  return `skill_${grade}_${subjectId}_${topicId}`;
}

function round2(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Builds a prerequisite DAG and computes mastery levels (locked / unlocked / practicing / mastered)
 * for every topic in a SubjectCurriculum from telemetry, error box entries, and FSRS flashcard states.
 */
export function buildSubjectSkillTree(
  subject: SubjectCurriculum,
  inputs: SkillTreeBuildInputs
): SkillTreeNode[] {
  const orderedUnits = [...subject.units].sort((a, b) => a.order - b.order);

  const flashcardStateMap = new Map<string, FSRSCardState>();
  for (const state of inputs.flashcardStates) {
    flashcardStateMap.set(state.id, state);
  }

  // Group telemetry, error box, and flashcards by topicId
  const telemetryByTopic = new Map<string, QuestionTelemetry[]>();
  for (const rec of inputs.telemetry) {
    if (rec.grade !== subject.grade || rec.subjectId !== subject.id) continue;
    const list = telemetryByTopic.get(rec.topicId) ?? [];
    list.push(rec);
    telemetryByTopic.set(rec.topicId, list);
  }

  const activeErrorsByTopic = new Map<string, number>();
  const totalErrorsByTopic = new Map<string, number>();
  for (const entry of inputs.errorBox) {
    if (entry.grade !== subject.grade || entry.subjectId !== subject.id) continue;
    totalErrorsByTopic.set(
      entry.topicId,
      (totalErrorsByTopic.get(entry.topicId) ?? 0) + 1
    );
    if (entry.status === 'active') {
      activeErrorsByTopic.set(
        entry.topicId,
        (activeErrorsByTopic.get(entry.topicId) ?? 0) + 1
      );
    }
  }

  const cardsByTopic = new Map<string, string[]>();
  for (const card of subject.flashcards) {
    const list = cardsByTopic.get(card.topicId) ?? [];
    list.push(card.id);
    cardsByTopic.set(card.topicId, list);
  }

  // First pass: flatten topics and assign sequential prerequisite DAG across topics & units
  const nodes: SkillTreeNode[] = [];
  const masteryByNodeId = new Map<string, SkillMasteryLevel>();
  let previousNodeId: string | null = null;

  for (const unit of orderedUnits) {
    for (const topic of unit.topics) {
      const nodeId = makeSkillNodeId(subject.grade, subject.id, topic.id);
      const prerequisiteIds =
        inputs.prerequisiteOverrides?.[topic.id] ??
        (previousNodeId ? [previousNodeId] : []);

      const topicTelemetry = telemetryByTopic.get(topic.id) ?? [];
      const attempts = topicTelemetry.length;
      const correctCount = topicTelemetry.filter((t) => t.isCorrect).length;
      const accuracyPercent =
        attempts > 0 ? round2((correctCount / attempts) * 100) : 0;

      const unresolvedErrors = activeErrorsByTopic.get(topic.id) ?? 0;
      const totalErrors = totalErrorsByTopic.get(topic.id) ?? 0;

      const topicCardIds = cardsByTopic.get(topic.id) ?? [];
      const totalCards = topicCardIds.length;
      let seenCards = 0;
      let masteredCards = 0;

      for (const cardId of topicCardIds) {
        const st = flashcardStateMap.get(cardId);
        if (st && st.state !== 'new') {
          seenCards += 1;
          if (st.stability >= 14 || st.scheduledDays >= 14) {
            masteredCards += 1;
          }
        }
      }

      // Compute progress percent (0..100)
      const questionSignal =
        attempts > 0 ? Math.min(1, attempts / 3) * (accuracyPercent / 100) : 0;
      const cardSignal =
        totalCards > 0 ? masteredCards / totalCards : questionSignal;
      const errorPenalty = Math.min(0.35, unresolvedErrors * 0.12);
      const rawProgress = (questionSignal * 0.7 + cardSignal * 0.3 - errorPenalty) * 100;
      const progressPercent = Math.round(Math.min(100, Math.max(0, rawProgress)));

      const hasActivity = attempts > 0 || seenCards > 0 || totalErrors > 0;
      const prereqsSatisfied =
        prerequisiteIds.length === 0 ||
        prerequisiteIds.every((pid) => {
          const m = masteryByNodeId.get(pid);
          return m === 'mastered';
        });

      const prereqsStarted =
        prerequisiteIds.length === 0 ||
        prerequisiteIds.every((pid) => {
          const m = masteryByNodeId.get(pid);
          return m === 'mastered' || m === 'practicing';
        });

      let mastery: SkillMasteryLevel;
      const meetsMasteryBar =
        progressPercent >= 80 &&
        unresolvedErrors === 0 &&
        ((attempts >= 3 && accuracyPercent >= 80) ||
          (attempts === 0 &&
            totalCards > 0 &&
            masteredCards >= Math.ceil(totalCards * 0.75)));

      if (meetsMasteryBar && (prereqsSatisfied || hasActivity)) {
        mastery = 'mastered';
      } else if (hasActivity && (prereqsStarted || prerequisiteIds.length === 0)) {
        mastery = 'practicing';
      } else if (prereqsSatisfied) {
        mastery = 'unlocked';
      } else {
        mastery = 'locked';
      }

      const node: SkillTreeNode = {
        id: nodeId,
        grade: subject.grade,
        subjectId: subject.id,
        unitId: unit.id,
        topicId: topic.id,
        title: topic.title,
        prerequisiteIds,
        mastery,
        progressPercent,
        accuracyPercent,
        unresolvedErrors,
        masteredCards,
        totalCards,
      };

      nodes.push(node);
      masteryByNodeId.set(nodeId, mastery);
      previousNodeId = nodeId;
    }
  }

  return nodes;
}

export function getNextRecommendedSkillNode(
  nodes: SkillTreeNode[]
): SkillTreeNode | undefined {
  const candidates = nodes.filter(
    (n) => n.mastery === 'practicing' || n.mastery === 'unlocked'
  );
  if (candidates.length === 0) return undefined;
  return [...candidates].sort((a, b) => {
    if (a.unresolvedErrors !== b.unresolvedErrors) {
      return b.unresolvedErrors - a.unresolvedErrors;
    }
    return a.progressPercent - b.progressPercent;
  })[0];
}

export async function syncSubjectSkillTree(
  subject: SubjectCurriculum,
  prerequisiteOverrides?: Record<string, string[]>
): Promise<SkillTreeNode[]> {
  const [telemetry, errorBox, flashcardStates] = await Promise.all([
    getAllItems('telemetry'),
    getAllItems('errorBox'),
    getAllItems('flashcardStates'),
  ]);

  const nodes = buildSubjectSkillTree(subject, {
    telemetry,
    errorBox,
    flashcardStates,
    prerequisiteOverrides,
  });

  if (nodes.length > 0) {
    await putMany('skillProgress', nodes);
  }
  return nodes;
}

export async function getStoredSkillTree(
  grade?: Grade,
  subjectId?: SubjectId
): Promise<SkillTreeNode[]> {
  const all = await getAllItems('skillProgress');
  return all.filter((n) => {
    if (grade !== undefined && n.grade !== grade) return false;
    if (subjectId !== undefined && n.subjectId !== subjectId) return false;
    return true;
  });
}
