import type { Grade, SubjectId } from '../types/curriculum';
import {
  buildCanonicalUrl,
  SITE_NAME,
  SITE_URL,
  SUBJECT_LABELS,
  subjectIdToSlug,
} from './meta';

export interface CourseSchemaInput {
  grade: Grade;
  subjectId: SubjectId;
  description: string;
  unitsCount?: number;
}

export interface QuizSchemaInput {
  title: string;
  description: string;
  canonicalPath: string;
  grade?: Grade;
  subjectId?: SubjectId;
  questionCount?: number;
}

export interface FaqSchemaItem {
  question: string;
  answer: string;
}

export interface BreadcrumbSchemaItem {
  name: string;
  path: string;
}

export function buildOrganizationAndWebsiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        sameAs: ['https://bozkiredu.org', 'https://github.com/BozkirAI/dershane'],
        description:
          'BozkırEdu Dershane, T.C. Millî Eğitim Bakanlığı (MEB) veya herhangi bir resmi kurum ile bağlantılı değildir; 5580 sayılı Kanun kapsamında ticari/özel öğretim kurumu (kurs/dershane) hizmeti sunmaz. Tamamen ücretsiz, açık kaynak ve bağımsız bir bireysel çalışma aracıdır.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        inLanguage: 'tr',
        isAccessibleForFree: true,
        publisher: {
          '@id': `${SITE_URL}/#organization`,
        },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_URL}/soru-bankasi?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };
}

export function buildCourseSchema(
  input: CourseSchemaInput,
): Record<string, unknown> {
  const subjectName = SUBJECT_LABELS[input.subjectId];
  const slug = subjectIdToSlug(input.subjectId);
  const url = buildCanonicalUrl(`/ders/${input.grade}/${slug}`);

  return {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: `${input.grade}. Sınıf ${subjectName}`,
    description: input.description,
    url,
    inLanguage: 'tr',
    isAccessibleForFree: true,
    educationalLevel: `${input.grade}. Sınıf Anadolu ve Fen Lisesi`,
    ...(input.unitsCount !== undefined
      ? { numberOfCredits: input.unitsCount }
      : {}),
    provider: {
      '@type': 'EducationalOrganization',
      name: SITE_NAME,
      sameAs: `${SITE_URL}/`,
    },
  };
}

export function buildQuizSchema(
  input: QuizSchemaInput,
): Record<string, unknown> {
  const url = buildCanonicalUrl(input.canonicalPath);
  const subjectName = input.subjectId ? SUBJECT_LABELS[input.subjectId] : undefined;

  return {
    '@context': 'https://schema.org',
    '@type': 'Quiz',
    name: input.title,
    description: input.description,
    url,
    inLanguage: 'tr',
    isAccessibleForFree: true,
    educationalAlignment: [
      ...(input.grade
        ? [
            {
              '@type': 'AlignmentObject',
              alignmentType: 'educationalLevel',
              targetName: `${input.grade}. Sınıf Anadolu ve Fen Lisesi`,
            },
          ]
        : []),
      ...(subjectName
        ? [
            {
              '@type': 'AlignmentObject',
              alignmentType: 'educationalSubject',
              targetName: subjectName,
            },
          ]
        : []),
    ],
    ...(input.questionCount !== undefined
      ? {
          about: `${input.questionCount} soru içeren çevrimdışı pratik sınavı`,
        }
      : {}),
  };
}

export function buildFaqSchema(
  items: FaqSchemaItem[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'tr',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbSchema(
  items: BreadcrumbSchemaItem[],
): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function setRouteJsonLd(
  scriptId: string,
  schema: Record<string, unknown> | null,
): void {
  if (typeof document === 'undefined') return;
  const selector = `script[type="application/ld+json"][data-seo-id="${scriptId}"]`;
  const existing = document.head.querySelector<HTMLScriptElement>(selector);

  if (!schema) {
    existing?.remove();
    return;
  }

  const script = existing ?? document.createElement('script');
  script.type = 'application/ld+json';
  script.setAttribute('data-seo-id', scriptId);
  script.textContent = JSON.stringify(schema);

  if (!existing) {
    document.head.appendChild(script);
  }
}
