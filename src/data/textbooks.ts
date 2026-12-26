import {
  TextbookCoverTheme,
  TextbookEntry,
  TextbookGrade,
  TextbookGradeBand,
  TextbookLanguage,
  TextbookSubject,
} from '../types';

export const TEXTBOOKS_BANNER_URL =
  '/src/assets/images/textbooks_library_banner_1798277231870.jpg';
export const COVER_STEM_URL =
  '/src/assets/images/cover_stem_textbook_1798277231681.jpg';
export const COVER_HUMANITIES_URL =
  '/src/assets/images/cover_humanities_textbook_1798277231035.jpg';
export const COVER_EARLY_URL =
  '/src/assets/images/cover_early_learning_1798277232898.jpg';

export const GRADE_ORDER: TextbookGrade[] = [
  'KG 1',
  'KG 2',
  'KG 3',
  'Grade 1',
  'Grade 2',
  'Grade 3',
  'Grade 4',
  'Grade 5',
  'Grade 6',
  'Grade 7',
  'Grade 8',
  'Grade 9',
  'Grade 10',
  'Grade 11',
  'Grade 12',
];

export const ALL_TEXTBOOK_SUBJECTS: TextbookSubject[] = [
  'Mathematics',
  'English',
  'Amharic',
  'Afaan Oromo',
  'Tigrinya',
  'Biology',
  'Chemistry',
  'Physics',
  'General Science',
  'Social Studies',
  'Geography',
  'History',
  'ICT',
  'Economics',
  'Civics',
  'Technical and Vocational Education',
];

export const ALL_TEXTBOOK_LANGUAGES: TextbookLanguage[] = [
  'English',
  'Amharic',
  'Afaan Oromo',
  'Tigrinya',
];

export const GRADE_BAND_OPTIONS: {
  key: TextbookGradeBand;
  labelEn: string;
  labelAm: string;
}[] = [
  { key: 'all', labelEn: 'All Grades', labelAm: 'ሁሉም ክፍሎች' },
  { key: 'kg', labelEn: 'Kindergarten (KG 1–3)', labelAm: 'መዋዕለ ሕፃናት (KG 1–3)' },
  { key: 'grade-1-6', labelEn: 'Grade 1–6', labelAm: '1ኛ–6ኛ ክፍል' },
  { key: 'grade-7-8', labelEn: 'Grade 7–8', labelAm: '7ኛ–8ኛ ክፍል' },
  { key: 'grade-9-10', labelEn: 'Grade 9–10', labelAm: '9ኛ–10ኛ ክፍል' },
  { key: 'grade-11-12', labelEn: 'Grade 11–12', labelAm: '11ኛ–12ኛ ክፍል' },
];

export function getGradeBand(grade: TextbookGrade): Exclude<TextbookGradeBand, 'all'> {
  if (grade.startsWith('KG')) return 'kg';
  const num = Number(grade.replace('Grade ', ''));
  if (num <= 6) return 'grade-1-6';
  if (num <= 8) return 'grade-7-8';
  if (num <= 10) return 'grade-9-10';
  return 'grade-11-12';
}

export function getCoverImageByTheme(theme: TextbookCoverTheme): string {
  switch (theme) {
    case 'stem':
      return COVER_STEM_URL;
    case 'humanities':
      return COVER_HUMANITIES_URL;
    case 'early':
      return COVER_EARLY_URL;
  }
}

export interface OfficialTextbookSource {
  id: string;
  name: string;
  url: string;
  descriptionEn: string;
  descriptionAm: string;
}

export const OFFICIAL_TEXTBOOK_SOURCES: OfficialTextbookSource[] = [
  {
    id: 'moe-lib',
    name: 'MoE Digital Library (lib.moe.gov.et)',
    url: 'https://lib.moe.gov.et/',
    descriptionEn: 'Official Ministry of Education textbook library portal.',
    descriptionAm: 'ይፋዊ የትምህርት ሚኒስቴር ዲጂታል ቤተ-መጽሐፍት።',
  },
  {
    id: 'moe-elearning',
    name: 'MoE E-Learning (elearning.moe.gov.et)',
    url: 'https://elearning.moe.gov.et',
    descriptionEn: 'Open-access student textbooks, syllabi, and teachers’ guides.',
    descriptionAm: 'የነጻ መማሪያ መጽሐፍት፣ ሲላበስ እና የመምህራን መመሪያዎች።',
  },
  {
    id: 'ethiopian-teachers-com',
    name: 'Ethiopian Teachers (ethiopianteachers.com)',
    url: 'https://www.ethiopianteachers.com/',
    descriptionEn: 'Curated educator guides and curriculum support resources.',
    descriptionAm: 'የተመረጡ የመምህራን መመሪያዎች እና የሥርዓተ ትምህርት ግብዓቶች።',
  },
  {
    id: 'kehulum',
    name: 'Kehulum Student Textbooks',
    url: 'https://kehulum.com/student-textbook',
    descriptionEn: 'Grade 1–12 new and old curriculum Ethiopian textbooks in PDF.',
    descriptionAm: 'ከ1ኛ–12ኛ ክፍል አዲስ እና የቀድሞ ሥርዓተ ትምህርት መጽሐፍት።',
  },
  {
    id: 'ethiobookreview',
    name: 'Ethio Book Review',
    url: 'https://ethiobookreview.com',
    descriptionEn: 'Indexed new-curriculum student textbook PDFs by grade level.',
    descriptionAm: 'በክፍል ደረጃ የተደራጁ አዲስ ሥርዓተ ትምህርት መጽሐፍት።',
  },
];

/**
 * Curated initial textbook catalog linking ONLY to verified official / free authorized
 * Ethiopian educational textbook portals. No fake PDF URLs are included.
 * Use the built-in Library Manager to attach direct PDF URLs or upload actual PDF files.
 */
export const INITIAL_TEXTBOOKS: TextbookEntry[] = [
  {
    id: 'tb-kg1-amharic-early',
    title: 'Kindergarten Pre-Primary Learning Pack (KG 1)',
    description:
      'Early childhood readiness guide, Amharic alphabet foundations, and activity resources hosted on the Ministry of Education portal.',
    grade: 'KG 1',
    gradeBand: 'kg',
    subject: 'Amharic',
    language: 'Amharic',
    resourceKind: 'source-portal',
    downloadUrl: 'https://elearning.moe.gov.et',
    previewAvailable: false,
    sourceName: 'MoE E-Learning',
    coverTheme: 'early',
    dateAdded: '2026-12-01',
    featured: true,
  },
  {
    id: 'tb-kg2-afaan-oromo',
    title: 'Pre-Primary Foundational Guide (KG 2)',
    description:
      'KG 2 early literacy and numeracy resources in Afaan Oromo available through official Ethiopian pre-primary curriculum collections.',
    grade: 'KG 2',
    gradeBand: 'kg',
    subject: 'Afaan Oromo',
    language: 'Afaan Oromo',
    resourceKind: 'source-portal',
    downloadUrl: 'https://elearning.moe.gov.et',
    previewAvailable: false,
    sourceName: 'MoE E-Learning',
    coverTheme: 'early',
    dateAdded: '2026-11-28',
  },
  {
    id: 'tb-kg3-english-readiness',
    title: 'KG 3 English & Early Numeracy Workbook Index',
    description:
      'Access pre-primary KG 3 reading, speaking, and counting preparation resources from verified Ethiopian educational libraries.',
    grade: 'KG 3',
    gradeBand: 'kg',
    subject: 'English',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://lib.moe.gov.et/',
    previewAvailable: false,
    sourceName: 'MoE Digital Library',
    coverTheme: 'early',
    dateAdded: '2026-11-25',
  },
  {
    id: 'tb-g3-amharic',
    title: 'Grade 3 Amharic Student Textbook Index',
    description:
      'Official Ethiopian primary curriculum Amharic student textbook and reading comprehension modules via Kehulum.',
    grade: 'Grade 3',
    gradeBand: 'grade-1-6',
    subject: 'Amharic',
    language: 'Amharic',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'early',
    dateAdded: '2026-12-04',
  },
  {
    id: 'tb-g4-tigrinya',
    title: 'Grade 4 Tigrinya Language Student Book Index',
    description:
      'Primary-level Tigrinya mother-tongue curriculum materials and teacher support resources through the official MoE digital portal.',
    grade: 'Grade 4',
    gradeBand: 'grade-1-6',
    subject: 'Tigrinya',
    language: 'Tigrinya',
    resourceKind: 'source-portal',
    downloadUrl: 'https://elearning.moe.gov.et',
    previewAvailable: false,
    sourceName: 'MoE E-Learning',
    coverTheme: 'early',
    dateAdded: '2026-11-22',
  },
  {
    id: 'tb-g5-math',
    title: 'Grade 5 Mathematics Student Textbook',
    description:
      'Ethiopian new curriculum Grade 5 Mathematics covering fractions, decimals, geometry, and word problems.',
    grade: 'Grade 5',
    gradeBand: 'grade-1-6',
    subject: 'Mathematics',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'stem',
    dateAdded: '2026-12-08',
  },
  {
    id: 'tb-g6-social-studies',
    title: 'Grade 6 Social Studies Student Textbook',
    description:
      'Covers Ethiopian geography, heritage, community life, and regional resources in line with the Grade 6 curriculum.',
    grade: 'Grade 6',
    gradeBand: 'grade-1-6',
    subject: 'Social Studies',
    language: 'Amharic',
    resourceKind: 'source-portal',
    downloadUrl: 'https://ethiobookreview.com',
    previewAvailable: false,
    sourceName: 'Ethio Book Review',
    coverTheme: 'humanities',
    dateAdded: '2026-12-06',
  },
  {
    id: 'tb-g7-general-science',
    title: 'Grade 7 General Science Student Textbook',
    description:
      'Middle school foundation textbook introducing living systems, matter, energy, and laboratory safety skills.',
    grade: 'Grade 7',
    gradeBand: 'grade-7-8',
    subject: 'General Science',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'stem',
    dateAdded: '2026-12-10',
    featured: true,
  },
  {
    id: 'tb-g8-civics',
    title: 'Grade 8 Citizenship & Civics Textbook',
    description:
      'Ethiopian Grade 8 Citizenship Education covering democratic values, constitutional rights, and ethical responsibility.',
    grade: 'Grade 8',
    gradeBand: 'grade-7-8',
    subject: 'Civics',
    language: 'Amharic',
    resourceKind: 'source-portal',
    downloadUrl: 'https://ethiobookreview.com',
    previewAvailable: false,
    sourceName: 'Ethio Book Review',
    coverTheme: 'humanities',
    dateAdded: '2026-12-09',
  },
  {
    id: 'tb-g8-afaan-oromo',
    title: 'Grade 8 Afaan Oromo Student Textbook',
    description:
      'Upper-primary Afaan Oromo reading, grammar, literature, and writing skills aligned with regional education standards.',
    grade: 'Grade 8',
    gradeBand: 'grade-7-8',
    subject: 'Afaan Oromo',
    language: 'Afaan Oromo',
    resourceKind: 'source-portal',
    downloadUrl: 'https://elearning.moe.gov.et',
    previewAvailable: false,
    sourceName: 'MoE E-Learning',
    coverTheme: 'humanities',
    dateAdded: '2026-11-30',
  },
  {
    id: 'tb-g9-mathematics',
    title: 'Grade 9 Mathematics Student Textbook',
    description:
      'New curriculum Grade 9 Mathematics covering sets, real numbers, functions, linear equations, and geometry.',
    grade: 'Grade 9',
    gradeBand: 'grade-9-10',
    subject: 'Mathematics',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'stem',
    dateAdded: '2026-12-18',
    featured: true,
  },
  {
    id: 'tb-g9-english',
    title: 'Grade 9 English for Ethiopia Student Textbook',
    description:
      'Official Grade 9 reading passages, grammar practice, listening activities, vocabulary, and structured writing units.',
    grade: 'Grade 9',
    gradeBand: 'grade-9-10',
    subject: 'English',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://elearning.moe.gov.et',
    previewAvailable: false,
    sourceName: 'MoE E-Learning',
    coverTheme: 'humanities',
    dateAdded: '2026-12-15',
  },
  {
    id: 'tb-g9-ict',
    title: 'Grade 9 Information Technology (ICT) Textbook',
    description:
      'Covers computer organization, operating systems, productivity software, networking basics, and digital safety.',
    grade: 'Grade 9',
    gradeBand: 'grade-9-10',
    subject: 'ICT',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'stem',
    dateAdded: '2026-12-14',
  },
  {
    id: 'tb-g10-physics',
    title: 'Grade 10 Physics Student Textbook',
    description:
      'Comprehensive Grade 10 Physics textbook covering vector quantities, motion, electromagnetism, optics, and waves.',
    grade: 'Grade 10',
    gradeBand: 'grade-9-10',
    subject: 'Physics',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'stem',
    dateAdded: '2026-12-19',
  },
  {
    id: 'tb-g10-chemistry',
    title: 'Grade 10 Chemistry Student Textbook',
    description:
      'Chemical reactions, stoichiometry, solutions, acids & bases, electrochemistry, and introductory organic chemistry.',
    grade: 'Grade 10',
    gradeBand: 'grade-9-10',
    subject: 'Chemistry',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://ethiobookreview.com',
    previewAvailable: false,
    sourceName: 'Ethio Book Review',
    coverTheme: 'stem',
    dateAdded: '2026-12-17',
  },
  {
    id: 'tb-g10-geography',
    title: 'Grade 10 Geography Student Textbook',
    description:
      'Landforms, climate systems, natural resources, population dynamics, and geographic map reading for Ethiopia and Africa.',
    grade: 'Grade 10',
    gradeBand: 'grade-9-10',
    subject: 'Geography',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://lib.moe.gov.et/',
    previewAvailable: false,
    sourceName: 'MoE Digital Library',
    coverTheme: 'humanities',
    dateAdded: '2026-12-12',
  },
  {
    id: 'tb-g11-biology',
    title: 'Grade 11 Biology Student Textbook',
    description:
      'Preparatory biology covering biochemistry, enzymes, cell structure, cellular respiration, and genetics fundamentals.',
    grade: 'Grade 11',
    gradeBand: 'grade-11-12',
    subject: 'Biology',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'stem',
    dateAdded: '2026-12-20',
  },
  {
    id: 'tb-g11-economics',
    title: 'Grade 11 Economics Student Textbook',
    description:
      'Microeconomics, market equilibrium, elasticity, national income accounting, and Ethiopian economic development.',
    grade: 'Grade 11',
    gradeBand: 'grade-11-12',
    subject: 'Economics',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://ethiobookreview.com',
    previewAvailable: false,
    sourceName: 'Ethio Book Review',
    coverTheme: 'humanities',
    dateAdded: '2026-12-16',
  },
  {
    id: 'tb-g12-mathematics',
    title: 'Grade 12 Mathematics Student Textbook',
    description:
      'Sequences, limits, differential and integral calculus, vectors, statistics, and linear programming for entrance exam prep.',
    grade: 'Grade 12',
    gradeBand: 'grade-11-12',
    subject: 'Mathematics',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://elearning.moe.gov.et',
    previewAvailable: false,
    sourceName: 'MoE E-Learning',
    coverTheme: 'stem',
    dateAdded: '2026-12-24',
    featured: true,
  },
  {
    id: 'tb-g12-history',
    title: 'Grade 12 History Student Textbook',
    description:
      'Modern Ethiopian and world history, regional developments, and critical historical analysis aligned with national exams.',
    grade: 'Grade 12',
    gradeBand: 'grade-11-12',
    subject: 'History',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://kehulum.com/student-textbook',
    previewAvailable: false,
    sourceName: 'Kehulum Textbooks',
    coverTheme: 'humanities',
    dateAdded: '2026-12-21',
  },
  {
    id: 'tb-g12-tvet',
    title: 'Technical and Vocational Education (TVET) Resources',
    description:
      'Occupational standards, technical modules, and practical trade guides provided through Ethiopian teacher and MoE portals.',
    grade: 'Grade 12',
    gradeBand: 'grade-11-12',
    subject: 'Technical and Vocational Education',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://www.ethiopianteachers.com/',
    previewAvailable: false,
    sourceName: 'Ethiopian Teachers',
    coverTheme: 'stem',
    dateAdded: '2026-12-11',
  },
  {
    id: 'tb-g12-teacher-guides',
    title: 'Ethiopian Digital Library Textbook Collection',
    description:
      'Community-maintained Telegram channel sharing links to Grade 9–12 student textbooks, reference PDFs, and teacher guides.',
    grade: 'Grade 12',
    gradeBand: 'grade-11-12',
    subject: 'Biology',
    language: 'English',
    resourceKind: 'source-portal',
    downloadUrl: 'https://t.me/EthiopiaDigitalLibrary',
    previewAvailable: false,
    sourceName: 'Ethiopian Digital Library',
    coverTheme: 'humanities',
    dateAdded: '2026-12-23',
  },
];
