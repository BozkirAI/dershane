import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Grade, QuestionTelemetry, SubjectId } from '../types';
import {
  buildKazanimXRay,
  getAllTelemetry,
  recordTelemetryBatch,
  type KazanimXRayReport,
} from '../engines/telemetry';

export interface UseTelemetryFilter {
  grade?: Grade;
  subjectId?: SubjectId;
  weakestLimit?: number;
}

export interface UseTelemetryReturn {
  records: QuestionTelemetry[];
  xray: KazanimXRayReport;
  isLoading: boolean;
  refresh: () => Promise<void>;
  recordBatch: (items: QuestionTelemetry[]) => Promise<number>;
}

export function useTelemetry(
  filter?: UseTelemetryFilter
): UseTelemetryReturn {
  const [allRecords, setAllRecords] = useState<QuestionTelemetry[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const loaded = await getAllTelemetry();
      setAllRecords(loaded);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const records = useMemo(
    () =>
      allRecords.filter((rec) => {
        if (filter?.grade !== undefined && rec.grade !== filter.grade)
          return false;
        if (
          filter?.subjectId !== undefined &&
          rec.subjectId !== filter.subjectId
        )
          return false;
        return true;
      }),
    [allRecords, filter?.grade, filter?.subjectId]
  );

  const xray = useMemo(
    () => buildKazanimXRay(records, filter?.weakestLimit ?? 5),
    [records, filter?.weakestLimit]
  );

  const recordBatch = useCallback(
    async (items: QuestionTelemetry[]) => {
      const count = await recordTelemetryBatch(items);
      await refresh();
      return count;
    },
    [refresh]
  );

  return {
    records,
    xray,
    isLoading,
    refresh,
    recordBatch,
  };
}
