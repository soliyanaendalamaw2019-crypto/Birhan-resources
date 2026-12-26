export type Language = 'en' | 'am';

export type PageRoute = 'home' | 'resources' | 'directory' | 'about' | 'contact' | 'privacy';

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
