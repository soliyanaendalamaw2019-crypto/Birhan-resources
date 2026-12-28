export type Language = 'en' | 'am';

export type PageRoute =
  | 'home'
  | 'hub'
  | 'schools'
  | 'textbooks'
  | 'resources'
  | 'directory'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'manage';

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

/* ---- Comprehensive Educational Link Directory Types ---- */

export type EduSectionKey = 'ethiopian' | 'international' | 'ai';

export type EduLevelFilter =
  | 'KG1–KG3'
  | 'Grade 1–4'
  | 'Grade 5–8'
  | 'Grade 9–12'
  | 'University'
  | 'Teachers';

export type EduResourceTypeFilter =
  | 'Textbooks'
  | 'PDF resources'
  | 'Websites'
  | 'YouTube'
  | 'Telegram'
  | 'Online courses'
  | 'AI tools'
  | 'Examination preparation'
  | 'Educational games';

export type EduPricingStatus = 'Free' | 'Freemium' | 'Paid';

export type EduVerificationStatus = 'verified' | 'unverified' | 'flagged';

export type EduBestFor = 'Students' | 'Teachers' | 'Both';

export interface EduResourceItem {
  id: string;
  name: string;
  url: string;
  section: EduSectionKey;
  subcategory: string;
  description: string;
  educationLevels: EduLevelFilter[];
  subjects: string[];
  resourceTypes: EduResourceTypeFilter[];
  origin: 'Ethiopia' | 'International';
  pricing: EduPricingStatus;
  pricingNote?: string;
  requiresRegistration?: boolean;
  offlineFriendly?: boolean;
  bestFor?: EduBestFor;
  aiPurpose?: string;
  verificationStatus: EduVerificationStatus;
  featured?: boolean;
  isCustom?: boolean;
}

/* ---- Addis Ababa Schools Directory Types ---- */

export type SchoolType = 'Government' | 'Private' | 'International';

export type SchoolLevel = 'Kindergarten' | 'Primary' | 'Secondary' | 'Preparatory';

export type AddisSubCity =
  | 'Bole'
  | 'Yeka'
  | 'Kirkos'
  | 'Arada'
  | 'Lideta'
  | 'Gulele'
  | 'Kolfe Keranio'
  | 'Nifas Silk-Lafto'
  | 'Akaky Kaliti'
  | 'Addis Ketema';

export type SchoolVerificationStatus = 'verified' | 'unverified';

export type SchoolApprovalStatus = 'approved' | 'pending' | 'rejected';

export type SchoolCategoryFilter =
  | 'all'
  | SchoolType
  | SchoolLevel;

export type SchoolSortOption = 'name-asc' | 'name-desc' | 'verified' | 'sub-city';

export interface SchoolEntry {
  id: string;
  slug: string;
  name: string;
  logoUrl?: string;
  schoolType: SchoolType;
  levels: SchoolLevel[];
  subCity: AddisSubCity;
  woreda?: string;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  socialUrl?: string;
  mapsUrl?: string;
  description: string;
  verificationStatus: SchoolVerificationStatus;
  approvalStatus: SchoolApprovalStatus;
  dateAdded: string;
  isCustom?: boolean;
}

