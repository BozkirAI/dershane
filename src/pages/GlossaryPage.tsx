import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Badge,
  Button,
  EmptyState,
  IconArrowRight,
  IconBookA,
  IconSearch,
  IconX,
} from '../components/ui';
import { loadGradeCurriculum } from '../data/curriculum/loader';
import { useStorage } from '../hooks';
import { subjectIdToSlug, usePageSeo } from '../seo';
import type { Grade, SubjectCurriculum, SubjectId } from '../types';

const TR_ALPHABET = [
  'A',
  'B',
  'C',
  'Ç',
  'D',
  'E',
  'F',
  'G',
  'Ğ',
  'H',
  'I',
  'İ',
  'J',
  'K',
  'L',
  'M',
  'N',
  'O',
  'Ö',
  'P',
  'R',
  'S',
  'Ş',
  'T',
  'U',
  'Ü',
  'V',
  'Y',
  'Z',
] as const;

const SUBJECT_CODES: Record<SubjectId, string> = {
  matematik: 'MAT',
  fizik: 'FİZ',
  kimya: 'KİM',
  biyoloji: 'BİY',
  edebiyat: 'EDB',
  tarih: 'TAR',
  cografya: 'COĞ',
  felsefe: 'FEL',
  ingilizce: 'İNG',
  din_kulturu: 'DİN',
};

interface GlossaryEntry {
  id: string;
  term: string;
  definition: string;
  initialLetter: string;
  grade: Grade;
  subjectId: SubjectId;
  subjectName: string;
  unitTitle: string;
  topicId: string;
  topicTitle: string;
}

/**
 * Turkish İ/i and I/ı aware search normalization.
 */
function normalizeTrSearch(input: string): string {
  return input
    .replace(/İ/g, 'i')
    .replace(/I/g, 'ı')
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c');
}

function getTurkishInitial(term: string): string {
  const first = term.trim().charAt(0);
  if (!first) return '#';
  const upper = first.toLocaleUpperCase('tr-TR');
  if ((TR_ALPHABET as readonly string[]).includes(upper)) {
    return upper;
  }
  const fallback = upper.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  if ((TR_ALPHABET as readonly string[]).includes(fallback)) {
    return fallback;
  }
  return '#';
}

export function GlossaryPage() {
  const meta = usePageSeo('/sozluk');
  const { preferences } = useStorage();

  const [selectedGrade, setSelectedGrade] = useState<Grade>(preferences.selectedGrade);
  const [subjects, setSubjects] = useState<SubjectCurriculum[]>([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [selectedSubject, setSelectedSubject] = useState<SubjectId | 'all'>('all');
  const [selectedLetter, setSelectedLetter] = useState<string>('ALL');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setSelectedSubject('all');
    setSelectedLetter('ALL');

    void loadGradeCurriculum(selectedGrade)
      .then((data) => {
        if (!cancelled) {
          setSubjects(data);
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setSubjects([]);
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [selectedGrade]);

  const allEntries = useMemo<GlossaryEntry[]>(() => {
    const items: GlossaryEntry[] = [];
    for (const subject of subjects) {
      for (const unit of subject.units) {
        for (const topic of unit.topics) {
          topic.anahtarKavramlar.forEach((concept, idx) => {
            items.push({
              id: `${subject.grade}-${subject.id}-${topic.id}-${idx}`,
              term: concept.term,
              definition: concept.definition,
              initialLetter: getTurkishInitial(concept.term),
              grade: subject.grade,
              subjectId: subject.id,
              subjectName: subject.name,
              unitTitle: unit.title,
              topicId: topic.id,
              topicTitle: topic.title,
            });
          });
        }
      }
    }
    return items.sort((a, b) => a.term.localeCompare(b.term, 'tr-TR'));
  }, [subjects]);

  const subjectAndSearchEntries = useMemo(() => {
    const normalizedQuery = normalizeTrSearch(query.trim());
    const exactLowerQuery = query.trim().toLocaleLowerCase('tr-TR');

    return allEntries.filter((entry) => {
      if (selectedSubject !== 'all' && entry.subjectId !== selectedSubject) {
        return false;
      }
      if (!normalizedQuery) return true;

      const exactHay = `${entry.term} ${entry.definition} ${entry.topicTitle}`.toLocaleLowerCase(
        'tr-TR',
      );
      if (exactHay.includes(exactLowerQuery)) return true;

      const looseHay = normalizeTrSearch(
        `${entry.term} ${entry.definition} ${entry.topicTitle} ${entry.subjectName}`,
      );
      return looseHay.includes(normalizedQuery);
    });
  }, [allEntries, selectedSubject, query]);

  const letterCounts = useMemo(() => {
    const counts = new Map<string, number>();
    for (const entry of subjectAndSearchEntries) {
      counts.set(entry.initialLetter, (counts.get(entry.initialLetter) ?? 0) + 1);
    }
    return counts;
  }, [subjectAndSearchEntries]);

  const filteredEntries = useMemo(() => {
    if (selectedLetter === 'ALL') return subjectAndSearchEntries;
    return subjectAndSearchEntries.filter(
      (entry) => entry.initialLetter === selectedLetter,
    );
  }, [subjectAndSearchEntries, selectedLetter]);

  const resetFilters = () => {
    setQuery('');
    setSelectedSubject('all');
    setSelectedLetter('ALL');
  };

  return (
    <article className="stack-lg ds-panel-enter">
      {/* Header & Controls Panel */}
      <section className="ds-panel stack">
        <div className="cluster-between" style={{ alignItems: 'flex-start' }}>
          <div className="stack-xs">
            <div className="cluster-sm">
              <Badge tone="accent" size="md" icon={<IconBookA size={14} />}>
                {selectedGrade}. Sınıf Kavramları
              </Badge>
              <Badge tone="neutral" size="md">
                <span className="tabular-nums">{allEntries.length} terim</span>
              </Badge>
            </div>
            <h1>{meta.h1}</h1>
            <p className="text-sm text-muted prose">
              Seçili sınıftaki tüm ünite kavramlarını Türkçe harf duyarlı aramayla incele ve
              doğrudan ilgili konu anlatımına geç.
            </p>
          </div>

          <div className="ds-segmented" role="group" aria-label="Sözlük sınıf seçimi">
            {([9, 10, 11] as const).map((g) => (
              <button
                key={g}
                type="button"
                className="ds-segmented-btn"
                aria-pressed={selectedGrade === g}
                onClick={() => setSelectedGrade(g)}
              >
                {g}. Sınıf
              </button>
            ))}
          </div>
        </div>

        {/* Search & Subject Filter */}
        <div className="grid-2">
          <div className="ds-field">
            <label htmlFor="glossary-search" className="ds-label">
              Kavram veya Tanım Ara
            </label>
            <div style={{ position: 'relative' }}>
              <span
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  insetInlineStart: '0.75rem',
                  insetBlockStart: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)',
                  pointerEvents: 'none',
                  display: 'inline-flex',
                }}
              >
                <IconSearch size={15} />
              </span>
              <input
                id="glossary-search"
                type="search"
                className="ds-input"
                style={{ paddingInlineStart: '2.25rem' }}
                placeholder="Örn. ışık, birim çember, özdeşlik, İslam..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="ds-field">
            <label htmlFor="glossary-subject" className="ds-label">
              Derse Göre Filtrele
            </label>
            <select
              id="glossary-subject"
              className="ds-select"
              value={selectedSubject}
              onChange={(e) => {
                setSelectedSubject(e.target.value as SubjectId | 'all');
                setSelectedLetter('ALL');
              }}
            >
              <option value="all">Tüm Dersler ({subjects.length})</option>
              {subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* A-Z Turkish Letter Filter Bar */}
        <div className="stack-xs">
          <span className="ds-label">Harfe Göre Süz (A–Z)</span>
          <div className="ds-unit-pills" role="group" aria-label="Alfabetik harf filtresi">
            <button
              type="button"
              className={selectedLetter === 'ALL' ? 'ds-unit-pill is-active' : 'ds-unit-pill'}
              aria-pressed={selectedLetter === 'ALL'}
              onClick={() => setSelectedLetter('ALL')}
            >
              Tümü
            </button>
            {TR_ALPHABET.map((letter) => {
              const count = letterCounts.get(letter) ?? 0;
              const isSelected = selectedLetter === letter;
              return (
                <button
                  key={letter}
                  type="button"
                  className={isSelected ? 'ds-unit-pill is-active' : 'ds-unit-pill'}
                  aria-pressed={isSelected}
                  disabled={count === 0 && !isSelected}
                  style={
                    count === 0 && !isSelected
                      ? { opacity: 0.36, cursor: 'not-allowed' }
                      : undefined
                  }
                  title={`${letter} harfi (${count} kavram)`}
                  onClick={() => setSelectedLetter(letter)}
                >
                  {letter}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Results Header */}
      <div className="cluster-between">
        <p className="text-sm text-muted tabular-nums" role="status" aria-live="polite">
          {loading
            ? `${selectedGrade}. sınıf kavramları yükleniyor...`
            : `${filteredEntries.length} kavram gösteriliyor`}
        </p>
        {query || selectedSubject !== 'all' || selectedLetter !== 'ALL' ? (
          <Button
            variant="ghost"
            size="sm"
            leftIcon={<IconX size={14} />}
            onClick={resetFilters}
          >
            Filtreleri Temizle
          </Button>
        ) : null}
      </div>

      {/* Editorial Glossary Ledger */}
      {loading ? (
        <div className="ds-panel">
          <div className="cluster-sm">
            <span className="ds-spinner" aria-hidden="true" />
            <span className="text-sm text-muted">Sözlük hazırlanıyor...</span>
          </div>
        </div>
      ) : filteredEntries.length === 0 ? (
        <EmptyState
          compact
          title="Eşleşen kavram bulunamadı"
          description="Farklı bir arama kelimesi deneyebilir veya harf ve ders filtresini sıfırlayabilirsin."
          action={
            <Button variant="secondary" size="sm" onClick={resetFilters}>
              Tüm Kavramları Göster
            </Button>
          }
        />
      ) : (
        <section className="ds-panel" style={{ paddingBlock: 'var(--space-2)' }}>
          <div className="ds-ledger" style={{ borderBlockStart: 0 }}>
            {filteredEntries.map((entry, idx) => {
              const slug = subjectIdToSlug(entry.subjectId);
              const topicPath = `/konu/${entry.grade}/${slug}/${entry.topicId}`;
              return (
                <div
                  key={entry.id}
                  className="ds-ledger-row cv-auto-sm"
                  style={{
                    alignItems: 'flex-start',
                    flexWrap: 'wrap',
                    paddingBlock: 'var(--space-4)',
                    borderBlockEnd:
                      idx === filteredEntries.length - 1
                        ? 0
                        : '1px solid var(--border)',
                  }}
                >
                  <div className="stack-xs min-w-0" style={{ flex: '1 1 24rem' }}>
                    <div className="cluster-sm">
                      <span className="ds-course-code">
                        {String(entry.grade).padStart(2, '0')}·{SUBJECT_CODES[entry.subjectId]}
                      </span>
                      <h2 style={{ fontSize: 'var(--text-lg)' }}>{entry.term}</h2>
                    </div>
                    <p className="text-sm text-muted prose">{entry.definition}</p>
                    <span className="text-xs text-muted">
                      {entry.subjectName} · {entry.topicTitle}
                    </span>
                  </div>

                  <Link to={topicPath} className="ds-btn ds-btn--ghost ds-btn--sm">
                    <span>Konuya Git</span>
                    <IconArrowRight size={14} />
                  </Link>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </article>
  );
}

export default GlossaryPage;
