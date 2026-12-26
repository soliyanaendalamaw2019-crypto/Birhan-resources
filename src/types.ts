export type Language = 'en' | 'am';

export type PageRoute =
  | 'home'
  | 'textbooks'
  | 'resources'
  | 'directory'
  | 'about'
  | 'contact'
  | 'privacy';

export type GradeFilter =
  | 'all'
  | 'grade-9'
  | 'grade-10'
  | 'grade-11'
  | 'grade-12'
  | 'entrance';

export type SubjectFilter =
  | 'all'
  | 'mathematics'
  | 'physics'
  | 'chemistry'
  | 'biology'
  | 'english'
  | 'textbooks'
  | 'exams'
  | 'aptitude';

export type CategoryGroup = 'all' | 'grades' | 'exams' | 'subjects';

export type ResourceIconKey =
  | 'book-open'
  | 'graduation-cap'
  | 'file-text'
  | 'clipboard-check'
  | 'calculator'
  | 'atom'
  | 'flask-conical'
  | 'microscope'
  | 'languages'
  | 'library'
  | 'compass'
  | 'globe'
  | 'send'
  | 'award'
  | 'layers';

export interface BilingualText {
  en: string;
  am: string;
}

export interface ResourceCategory {
  id: string;
  number: string;
  group: Exclude<CategoryGroup, 'all'>;
  title: BilingualText;
  description: BilingualText;
  focusLine: BilingualText;
  icon: ResourceIconKey;
  targetGrade: GradeFilter;
  targetSubject: SubjectFilter;
  primaryExternalUrl: string;
  primaryExternalLabel: BilingualText;
  primaryDestinationName: string;
}

export interface DirectoryResource {
  id: string;
  title: string;
  displaySubtitle: BilingualText;
  description: BilingualText;
  url: string;
  handle: string;
  sourceType: 'telegram' | 'website';
  icon: ResourceIconKey;
  grades: GradeFilter[];
  subjects: SubjectFilter[];
  featured?: boolean;
}

/* ---- Ethiopian Textbooks Library Types ---- */

export type TextbookGradeBand =
  | 'all'
  | 'kg'
  | 'grade-1-6'
  | 'grade-7-8'
  | 'grade-9-10'
  | 'grade-11-12';

export type TextbookGrade =
  | 'KG 1'
  | 'KG 2'
  | 'KG 3'
  | 'Grade 1'
  | 'Grade 2'
  | 'Grade 3'
  | 'Grade 4'
  | 'Grade 5'
  | 'Grade 6'
  | 'Grade 7'
  | 'Grade 8'
  | 'Grade 9'
  | 'Grade 10'
  | 'Grade 11'
  | 'Grade 12';

export type TextbookSubject =
  | 'Mathematics'
  | 'English'
  | 'Amharic'
  | 'Afaan Oromo'
  | 'Tigrinya'
  | 'Biology'
  | 'Chemistry'
  | 'Physics'
  | 'General Science'
  | 'Social Studies'
  | 'Geography'
  | 'History'
  | 'ICT'
  | 'Economics'
  | 'Civics'
  | 'Technical and Vocational Education';

export type TextbookLanguage = 'English' | 'Amharic' | 'Afaan Oromo' | 'Tigrinya';

export type TextbookSort = 'recent' | 'title-asc' | 'title-desc' | 'grade';

export type TextbookCoverTheme = 'stem' | 'humanities' | 'early';

export type TextbookResourceKind = 'source-portal' | 'direct-pdf' | 'uploaded-pdf';

export interface TextbookEntry {
  id: string;
  title: string;
  description: string;
  grade: TextbookGrade;
  gradeBand: Exclude<TextbookGradeBand, 'all'>;
  subject: TextbookSubject;
  language: TextbookLanguage;
  resourceKind: TextbookResourceKind;
  downloadUrl: string;
  pdfStorageKey?: string;
  pdfFileName?: string;
  previewAvailable: boolean;
  fileSizeLabel?: string;
  sourceName: string;
  coverImageUrl?: string;
  coverStorageKey?: string;
  coverTheme: TextbookCoverTheme;
  dateAdded: string;
  featured?: boolean;
  isCustom?: boolean;
}
