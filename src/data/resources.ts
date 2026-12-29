import { DirectoryResource, ResourceCategory } from '../types';

export const BIRHAN_TELEGRAM_URL = 'https://t.me/birhantutors2024';

export const HERO_IMAGE_URL = '/src/assets/images/hero_ethiopian_students_1798275500372.jpg';
export const HERO_BANNER_IMAGE_URL = '/src/assets/images/hero_addis_learning_banner_1798525643668.jpg';
export const SCHOOLS_CAMPUS_IMAGE_URL = '/src/assets/images/home_schools_campus_banner_1798525644505.jpg';
export const ENTRANCE_IMAGE_URL = '/src/assets/images/category_entrance_exam_1798275500866.jpg';
export const STEM_IMAGE_URL = '/src/assets/images/category_stem_science_1798275501591.jpg';
export const TELEGRAM_IMAGE_URL = '/src/assets/images/telegram_study_community_1798275502653.jpg';

/**
 * Easy-to-update Ethiopian Educational Websites & Telegram Resources Directory.
 * Add a new object to this array to publish a new resource card automatically.
 */
export const DIRECTORY_RESOURCES: DirectoryResource[] = [
  {
    id: 'ethiopian-education',
    title: 'Ethiopian Education',
    displaySubtitle: {
      en: 'General Secondary Learning & Exam Updates',
      am: 'አጠቃላይ የሁለተኛ ደረጃ ትምህርት እና የፈተና መረጃዎች',
    },
    description: {
      en: 'Broad collection of Grade 9–12 study materials, timely education news, revision sheets, and national exam preparation links.',
      am: 'ከ9ኛ እስከ 12ኛ ክፍል የጥናት ግብዓቶች፣ ወቅታዊ የትምህርት ዜናዎች፣ የክለሳ ወረቀቶች እና የብሔራዊ ፈተና መረጃዎች።',
    },
    url: 'https://t.me/leikovlk',
    handle: '@leikovlk',
    sourceType: 'telegram',
    icon: 'graduation-cap',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['exams', 'textbooks', 'mathematics', 'english'],
    featured: true,
  },
  {
    id: 'ethio-entrance-zone',
    title: 'Ethio Entrance Zone',
    displaySubtitle: {
      en: 'University Entrance Preparation Hub',
      am: 'የዩኒቨርሲቲ መግቢያ ፈተና ዝግጅት ማዕከል',
    },
    description: {
      en: 'Focused on Grade 12 Ethiopian University Entrance Exam questions, timed practice sets, past exam collections, and study strategies.',
      am: 'በ12ኛ ክፍል የዩኒቨርሲቲ መግቢያ ፈተና ጥያቄዎች፣ ልምምዶች፣ ያለፉ ፈተናዎች እና የጥናት ስልቶች ላይ ያተኮረ።',
    },
    url: 'https://t.me/Entrance_Zone',
    handle: '@Entrance_Zone',
    sourceType: 'telegram',
    icon: 'clipboard-check',
    grades: ['grade-12', 'entrance'],
    subjects: ['exams', 'aptitude', 'mathematics', 'physics', 'chemistry', 'biology', 'english'],
    featured: true,
  },
  {
    id: 'fana-education',
    title: 'Fana Education',
    displaySubtitle: {
      en: 'Educational News & Study Resources',
      am: 'የትምህርት ዜናዎች እና የጥናት ግብዓቶች',
    },
    description: {
      en: 'Regular educational announcements, academic calendar reminders, and accessible learning materials for Ethiopian students and teachers.',
      am: 'መደበኛ የትምህርት ማሳወቂያዎች፣ የትምህርት ዘመን መረጃዎች እና ለተማሪዎችና መምህራን ጠቃሚ ግብዓቶች።',
    },
    url: 'https://t.me/fana_education',
    handle: '@fana_education',
    sourceType: 'telegram',
    icon: 'book-open',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['exams', 'textbooks', 'english'],
  },
  {
    id: 'et-maths-network',
    title: 'ET Maths Network',
    displaySubtitle: {
      en: 'Mathematics Revision & Problem Solving',
      am: 'የሒሳብ ትምህርት ክለሳ እና የጥያቄ መፍቻ',
    },
    description: {
      en: 'Dedicated Ethiopian mathematics network sharing step-by-step solved exercises, entrance maths questions, and formula review guides.',
      am: 'ደረጃ በደረጃ የተሰሩ የሒሳብ ልምምዶች፣ የመግቢያ ሒሳብ ጥያቄዎች እና የፎርሙላ ማጠቃለያዎች።',
    },
    url: 'https://t.me/ETMathsNetwork',
    handle: '@ETMathsNetwork',
    sourceType: 'telegram',
    icon: 'calculator',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['mathematics', 'aptitude', 'exams'],
    featured: true,
  },
  {
    id: 'ethiopian-digital-library',
    title: 'Ethiopian Digital Library',
    displaySubtitle: {
      en: 'Digital Textbooks, Guides & Reference Books',
      am: 'ዲጂታል መማሪያ መጽሐፍት እና ማጣቀሻዎች',
    },
    description: {
      en: 'Wide-ranging Telegram library hosting links and files for Ethiopian student textbooks, reference books, and teachers’ guides.',
      am: 'የኢትዮጵያ የተማሪ መማሪያ መጽሐፍት፣ ማጣቀሻ መጽሐፍት እና የመምህራን መመሪያዎችን የሚያጋራ ቤተ-መጽሐፍት።',
    },
    url: 'https://t.me/EthiopiaDigitalLibrary',
    handle: '@EthiopiaDigitalLibrary',
    sourceType: 'telegram',
    icon: 'library',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12'],
    subjects: ['textbooks', 'mathematics', 'physics', 'chemistry', 'biology', 'english'],
    featured: true,
  },
  {
    id: 'bright-academy',
    title: 'Bright Academy',
    displaySubtitle: {
      en: 'Grade 9–12 Subject Notes & Model Tests',
      am: 'የ9–12ኛ ክፍል ማስታወሻዎች እና ሞዴል ፈተናዎች',
    },
    description: {
      en: 'Structured Grade 9 through Grade 12 study notes, short summaries, worksheets, and regional model examination practice.',
      am: 'ከ9ኛ እስከ 12ኛ ክፍል የተዘጋጁ አጫጭር ማስታወሻዎች፣ የልምምድ ወረቀቶች እና የሞዴል ፈተናዎች።',
    },
    url: 'https://t.me/BrightAcademy9_12',
    handle: '@BrightAcademy9_12',
    sourceType: 'telegram',
    icon: 'award',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12'],
    subjects: ['mathematics', 'physics', 'chemistry', 'biology', 'english', 'exams'],
  },
  {
    id: 'top-students',
    title: 'Top Students',
    displaySubtitle: {
      en: 'High-Achiever Study Tips & Practice Questions',
      am: 'የጥናት ምክሮች እና የልምምድ ጥያቄዎች',
    },
    description: {
      en: 'Community-driven study tips, exam motivation, condensed unit notes, and daily challenge questions for ambitious Ethiopian learners.',
      am: 'ለተማሪዎች የጥናት ዘዴዎች፣ ማበረታቻዎች፣ የምዕራፍ ማጠቃለያዎች እና ዕለታዊ የልምምድ ጥያቄዎች።',
    },
    url: 'https://t.me/top_students1',
    handle: '@top_students1',
    sourceType: 'telegram',
    icon: 'compass',
    grades: ['grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['aptitude', 'exams', 'mathematics', 'english'],
  },
  {
    id: 'ethiopian-education-resources',
    title: 'Ethiopian Education Resources',
    displaySubtitle: {
      en: 'Curated Notes, Booklets & Exam Archives',
      am: 'የተመረጡ ማስታወሻዎች እና የፈተና ማህደር',
    },
    description: {
      en: 'General archive sharing educational handouts, revision guides, teachers’ materials, and past Ethiopian national examination papers.',
      am: 'የትምህርት መረጃዎች፣ የክለሳ መመሪያዎች፣ የመምህራን ግብዓቶች እና ያለፉ ብሔራዊ ፈተናዎች ማህደር።',
    },
    url: 'https://t.me/ethioeducation2016',
    handle: '@ethioeducation2016',
    sourceType: 'telegram',
    icon: 'file-text',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['exams', 'textbooks', 'mathematics', 'physics', 'chemistry', 'biology', 'english'],
  },
  {
    id: 'birhan-tutors',
    title: 'Birhan Tutors',
    displaySubtitle: {
      en: 'Official Birhan Resources Community Channel',
      am: 'የብርሀን Resources ይፋዊ የቴሌግራም ቻናል',
    },
    description: {
      en: 'Our flagship channel delivering timely exam updates, curated study reminders, revision notes, and weekly model questions.',
      am: 'ወቅታዊ የፈተና መረጃዎችን፣ የጥናት ማስታወሻዎችን እና ሳምንታዊ ሞዴል ጥያቄዎችን የሚያቀርብ ዋና ቻናላችን።',
    },
    url: BIRHAN_TELEGRAM_URL,
    handle: '@birhantutors2024',
    sourceType: 'telegram',
    icon: 'send',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['mathematics', 'physics', 'chemistry', 'biology', 'english', 'exams', 'aptitude'],
    featured: true,
  },
  {
    id: 'moe-elearning',
    title: 'MoE Digital Library & E-Learning',
    displaySubtitle: {
      en: 'Official Ministry of Education Textbook Portal',
      am: 'የትምህርት ሚኒስቴር ይፋዊ ዲጂታል ቤተ-መጽሐፍት',
    },
    description: {
      en: 'Open-access digital textbooks, teachers’ guides, curriculum syllabi, video lessons, and virtual labs provided by the Ministry of Education Ethiopia.',
      am: 'በኢትዮጵያ ትምህርት ሚኒስቴር የሚቀርቡ የነጻ ዲጂታል መማሪያ መጽሐፍት፣ የመምህራን መመሪያዎች፣ ሲላበስ እና ቪዲዮ ትምህርቶች።',
    },
    url: 'https://elearning.moe.gov.et',
    handle: 'elearning.moe.gov.et',
    sourceType: 'website',
    icon: 'globe',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12'],
    subjects: ['textbooks', 'mathematics', 'physics', 'chemistry', 'biology', 'english'],
    featured: true,
  },
  {
    id: 'moe-official',
    title: 'Ministry of Education Ethiopia',
    displaySubtitle: {
      en: 'Official Policies, News & Announcements',
      am: 'ይፋዊ ፖሊሲዎች፣ ዜናዎች እና ማሳወቂያዎች',
    },
    description: {
      en: 'Official portal for national education announcements, policy documents, curriculum frameworks, and ministry updates across Ethiopia.',
      am: 'ስለ ኢትዮጵያ ብሔራዊ የትምህርት መመሪያዎች፣ ፖሊሲዎች እና ይፋዊ ማሳወቂያዎች የሚገኝበት ዋና ድረ-ገጽ።',
    },
    url: 'https://moe.gov.et',
    handle: 'moe.gov.et',
    sourceType: 'website',
    icon: 'globe',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['textbooks', 'exams'],
  },
  {
    id: 'moe-study',
    title: 'MoE Study LMS',
    displaySubtitle: {
      en: 'Structured Online Courses & Learning Modules',
      am: 'የተደራጁ የኦንላይን ኮርሶች እና ትምህርቶች',
    },
    description: {
      en: 'Interactive Moodle-based platform from the Ministry of Education offering structured K–12 courses and university preparatory modules.',
      am: 'በትምህርት ሚኒስቴር የተዘጋጁ የተደራጁ የመማሪያ ኮርሶች እና የዩኒቨርሲቲ ዝግጅት ትምህርቶች።',
    },
    url: 'https://study.moe.gov.et',
    handle: 'study.moe.gov.et',
    sourceType: 'website',
    icon: 'layers',
    grades: ['grade-9', 'grade-10', 'grade-11', 'grade-12', 'entrance'],
    subjects: ['mathematics', 'physics', 'chemistry', 'biology', 'english', 'textbooks'],
  },
];

/**
 * All 14 Required Educational Resource Categories.
 */
export const RESOURCE_CATEGORIES: ResourceCategory[] = [
  {
    id: 'grade-9-resources',
    number: '01',
    group: 'grades',
    title: {
      en: 'Grade 9 Educational Resources',
      am: 'የ9ኛ ክፍል የትምህርት ግብዓቶች',
    },
    description: {
      en: 'Foundation notes, textbooks, worksheets, and core secondary subject review materials tailored for Grade 9 learners.',
      am: 'ለ9ኛ ክፍል ተማሪዎች የተዘጋጁ መሠረታዊ ማስታወሻዎች፣ መማሪያ መጽሐፍት እና የልምምድ ወረቀቶች።',
    },
    focusLine: {
      en: 'Core Curriculum · Notes & Guides',
      am: 'መሠረታዊ ሥርዓተ ትምህርት · ማስታወሻዎች',
    },
    icon: 'book-open',
    targetGrade: 'grade-9',
    targetSubject: 'all',
    primaryExternalUrl: 'https://t.me/BrightAcademy9_12',
    primaryExternalLabel: { en: 'Open Bright Academy', am: 'Bright Academy ክፈት' },
    primaryDestinationName: 'Bright Academy',
  },
  {
    id: 'grade-10-resources',
    number: '02',
    group: 'grades',
    title: {
      en: 'Grade 10 Educational Resources',
      am: 'የ10ኛ ክፍል የትምህርት ግብዓቶች',
    },
    description: {
      en: 'Unit summaries, practice problem sets, textbooks, and revision notes building readiness for upper secondary streams.',
      am: 'ለከፍተኛ ሁለተኛ ደረጃ የሚያዘጋጁ የምዕራፍ ማጠቃለያዎች፣ ልምምዶች እና መማሪያ መጽሐፍት።',
    },
    focusLine: {
      en: 'Upper-Prep · Summaries & Practice',
      am: 'ቅድመ-ዝግጅት · ማጠቃለያዎች እና ልምምድ',
    },
    icon: 'book-open',
    targetGrade: 'grade-10',
    targetSubject: 'all',
    primaryExternalUrl: 'https://t.me/BrightAcademy9_12',
    primaryExternalLabel: { en: 'Open Bright Academy', am: 'Bright Academy ክፈት' },
    primaryDestinationName: 'Bright Academy',
  },
  {
    id: 'grade-11-resources',
    number: '03',
    group: 'grades',
    title: {
      en: 'Grade 11 Educational Resources',
      am: 'የ11ኛ ክፍል የትምህርት ግብዓቶች',
    },
    description: {
      en: 'Natural and social science stream guides, solved exercises, and official textbooks essential for entrance exam foundations.',
      am: 'ለመግቢያ ፈተና መሠረት የሚሆኑ የተፈጥሮ እና ማህበራዊ ሳይንስ ማስታወሻዎች እና መጽሐፍት።',
    },
    focusLine: {
      en: 'Stream Focus · Grade 11 Curriculum',
      am: 'የትምህርት ዘርፍ · የ11ኛ ክፍል',
    },
    icon: 'layers',
    targetGrade: 'grade-11',
    targetSubject: 'all',
    primaryExternalUrl: 'https://t.me/ethioeducation2016',
    primaryExternalLabel: { en: 'Open Education Archive', am: 'የትምህርት ማህደር ክፈት' },
    primaryDestinationName: 'Ethiopian Education Resources',
  },
  {
    id: 'grade-12-resources',
    number: '04',
    group: 'grades',
    title: {
      en: 'Grade 12 Educational Resources',
      am: 'የ12ኛ ክፍል የትምህርት ግብዓቶች',
    },
    description: {
      en: 'Complete final-year revision packages, short notes, subject handbooks, and focused exam preparation updates.',
      am: 'የመጨረሻ ዓመት የክለሳ ማስታወሻዎች፣ አጫጭር ማጠቃለያዎች እና ወቅታዊ የፈተና ዝግጅት።',
    },
    focusLine: {
      en: 'Senior Year · Final Revision',
      am: 'የመጨረሻ ዓመት · ጠቅላላ ክለሳ',
    },
    icon: 'graduation-cap',
    targetGrade: 'grade-12',
    targetSubject: 'all',
    primaryExternalUrl: 'https://t.me/Entrance_Zone',
    primaryExternalLabel: { en: 'Open Entrance Zone', am: 'Entrance Zone ክፈት' },
    primaryDestinationName: 'Ethio Entrance Zone',
  },
  {
    id: 'university-entrance-exam',
    number: '05',
    group: 'exams',
    title: {
      en: 'Ethiopian University Entrance Exam',
      am: 'የኢትዮጵያ ዩኒቨርሲቲ መግቢያ ፈተና',
    },
    description: {
      en: 'Curated links for ESSLCE / Ethiopian University Entrance Examination blueprints, updates, study schedules, and topic reviews.',
      am: 'ለዩኒቨርሲቲ መግቢያ ፈተና (ESSLCE) ወቅታዊ መረጃዎች፣ የጥናት መርሐግብር እና የርዕስ ክለሳዎች።',
    },
    focusLine: {
      en: 'ESSLCE · Exam Guidance & Updates',
      am: 'ESSLCE · መመሪያዎች እና መረጃዎች',
    },
    icon: 'award',
    targetGrade: 'entrance',
    targetSubject: 'exams',
    primaryExternalUrl: 'https://t.me/Entrance_Zone',
    primaryExternalLabel: { en: 'Open Entrance Zone', am: 'Entrance Zone ክፈት' },
    primaryDestinationName: 'Ethio Entrance Zone',
  },
  {
    id: 'previous-national-exams',
    number: '06',
    group: 'exams',
    title: {
      en: 'Previous National Examination Papers',
      am: 'ያለፉ ብሔራዊ የፈተና ወረቀቶች',
    },
    description: {
      en: 'External Telegram archives collecting prior years’ national examination booklets alongside student answer keys and walkthroughs.',
      am: 'ያለፉ ዓመታት ብሔራዊ የፈተና ጥያቄዎችን እና መልሶቻቸውን የሚያጋሩ የቴሌግራም ማህደሮች።',
    },
    focusLine: {
      en: 'Multi-Year Archives · External Channels',
      am: 'የተለያዩ ዓመታት · የፈተና ማህደር',
    },
    icon: 'file-text',
    targetGrade: 'entrance',
    targetSubject: 'exams',
    primaryExternalUrl: 'https://t.me/ethioeducation2016',
    primaryExternalLabel: { en: 'View Papers on Telegram', am: 'ወረቀቶችን በቴሌግራም እይ' },
    primaryDestinationName: 'Ethiopian Education Resources',
  },
  {
    id: 'model-examinations',
    number: '07',
    group: 'exams',
    title: {
      en: 'Model Examinations',
      am: 'ሞዴል ፈተናዎች',
    },
    description: {
      en: 'Regional education bureau model exams, school mock papers, and weekly self-test sets shared across active Ethiopian channels.',
      am: 'የክልል ትምህርት ቢሮ ሞዴል ፈተናዎች እና ሳምንታዊ የራስ መፈተኛ ጥያቄዎች።',
    },
    focusLine: {
      en: 'Mock Tests · Practice Booklets',
      am: 'ልምምድ · ሞዴል ጥያቄዎች',
    },
    icon: 'clipboard-check',
    targetGrade: 'grade-12',
    targetSubject: 'exams',
    primaryExternalUrl: BIRHAN_TELEGRAM_URL,
    primaryExternalLabel: { en: 'Open Birhan Tutors', am: 'Birhan Tutors ክፈት' },
    primaryDestinationName: 'Birhan Tutors',
  },
  {
    id: 'mathematics-resources',
    number: '08',
    group: 'subjects',
    title: {
      en: 'Mathematics Resources',
      am: 'የሒሳብ ትምህርት ግብዓቶች',
    },
    description: {
      en: 'Algebra, calculus, geometry, matrices, and worked entrance mathematics questions curated for speed and conceptual clarity.',
      am: 'አልጀብራ፣ ካልኩለስ፣ ጂኦሜትሪ እና ደረጃ በደረጃ የተሰሩ የመግቢያ ሒሳብ ጥያቄዎች።',
    },
    focusLine: {
      en: 'Problem Solving · Formulas & Exercises',
      am: 'የጥያቄ መፍቻ · ፎርሙላዎች እና ልምምድ',
    },
    icon: 'calculator',
    targetGrade: 'all',
    targetSubject: 'mathematics',
    primaryExternalUrl: 'https://t.me/ETMathsNetwork',
    primaryExternalLabel: { en: 'Open ET Maths Network', am: 'ET Maths Network ክፈት' },
    primaryDestinationName: 'ET Maths Network',
  },
  {
    id: 'physics-resources',
    number: '09',
    group: 'subjects',
    title: {
      en: 'Physics Resources',
      am: 'የፊዚክስ ትምህርት ግብዓቶች',
    },
    description: {
      en: 'Mechanics, electricity, optics, waves, and modern physics revision guides with conceptual explanations and exam calculations.',
      am: 'ሜካኒክስ፣ ኤሌክትሪሲቲ፣ ኦፕቲክስ፣ ሞገዶች እና የዘመናዊ ፊዚክስ ማስታወሻዎች።',
    },
    focusLine: {
      en: 'Equations · Conceptual Notes',
      am: 'ቀመሮች · ግልጽ ማስታወሻዎች',
    },
    icon: 'atom',
    targetGrade: 'all',
    targetSubject: 'physics',
    primaryExternalUrl: 'https://elearning.moe.gov.et',
    primaryExternalLabel: { en: 'Open MoE E-Learning', am: 'MoE E-Learning ክፈት' },
    primaryDestinationName: 'MoE Digital Library',
  },
  {
    id: 'chemistry-resources',
    number: '10',
    group: 'subjects',
    title: {
      en: 'Chemistry Resources',
      am: 'የኬሚስትሪ ትምህርት ግብዓቶች',
    },
    description: {
      en: 'Atomic structure, chemical bonding, stoichiometry, equilibrium, and organic chemistry summaries aligned with Grades 9–12.',
      am: 'የአቶም አወቃቀር፣ ኬሚካዊ ትስስር፣ ስቶይኪዮሜትሪ እና ኦርጋኒክ ኬሚስትሪ ማጠቃለያዎች።',
    },
    focusLine: {
      en: 'Organic & General · Unit Reviews',
      am: 'ኦርጋኒክ እና አጠቃላይ · የምዕራፍ ክለሳ',
    },
    icon: 'flask-conical',
    targetGrade: 'all',
    targetSubject: 'chemistry',
    primaryExternalUrl: 'https://elearning.moe.gov.et',
    primaryExternalLabel: { en: 'Open MoE E-Learning', am: 'MoE E-Learning ክፈት' },
    primaryDestinationName: 'MoE Digital Library',
  },
  {
    id: 'biology-resources',
    number: '11',
    group: 'subjects',
    title: {
      en: 'Biology Resources',
      am: 'የባዮሎጂ ትምህርት ግብዓቶች',
    },
    description: {
      en: 'Cell biology, genetics, human physiology, ecology, and microbiology outlines supporting high-retention exam study.',
      am: 'ሴል ባዮሎጂ፣ ጄኔቲክስ፣ የሰው አካል አሠራር እና ስነ-ምህዳር ማስታወሻዎች።',
    },
    focusLine: {
      en: 'Genetics & Systems · Key Diagrams',
      am: 'ጄኔቲክስ እና ሥርዓቶች · ማጠቃለያ',
    },
    icon: 'microscope',
    targetGrade: 'all',
    targetSubject: 'biology',
    primaryExternalUrl: 'https://t.me/EthiopiaDigitalLibrary',
    primaryExternalLabel: { en: 'Open Digital Library', am: 'Digital Library ክፈት' },
    primaryDestinationName: 'Ethiopian Digital Library',
  },
  {
    id: 'english-resources',
    number: '12',
    group: 'subjects',
    title: {
      en: 'English Resources',
      am: 'የእንግሊዝኛ ትምህርት ግብዓቶች',
    },
    description: {
      en: 'Grammar guides, reading comprehension passages, vocabulary builders, and writing practice for secondary and entrance exams.',
      am: 'ሰዋስው፣ የማንበብ ግንዛቤ፣ የቃላት እውቀት እና የመጻፍ ልምምዶች ለሁለተኛ ደረጃ ተማሪዎች።',
    },
    focusLine: {
      en: 'Grammar · Reading & Vocabulary',
      am: 'ሰዋስው · ንባብ እና ቃላት',
    },
    icon: 'languages',
    targetGrade: 'all',
    targetSubject: 'english',
    primaryExternalUrl: 'https://t.me/leikovlk',
    primaryExternalLabel: { en: 'Open Ethiopian Education', am: 'Ethiopian Education ክፈት' },
    primaryDestinationName: 'Ethiopian Education',
  },
  {
    id: 'textbooks-teachers-guides',
    number: '13',
    group: 'subjects',
    title: {
      en: 'Textbooks and Teachers’ Guides',
      am: 'የተማሪ መጽሐፍት እና የመምህራን መመሪያዎች',
    },
    description: {
      en: 'Direct pathways to official open-access Ministry of Education student textbooks, syllabi, and teachers’ guide portals.',
      am: 'በትምህርት ሚኒስቴር በይፋ የሚቀርቡ የተማሪ መማሪያ መጽሐፍት፣ ሲላበስ እና የመምህራን መመሪያዎች።',
    },
    focusLine: {
      en: 'Official MoE Portal · Grades 9–12',
      am: 'ይፋዊ የት/ሚ ድረ-ገጽ · ክፍል 9–12',
    },
    icon: 'library',
    targetGrade: 'all',
    targetSubject: 'textbooks',
    primaryExternalUrl: 'https://elearning.moe.gov.et',
    primaryExternalLabel: { en: 'Visit MoE Library', am: 'የት/ሚ ቤተ-መጽሐፍት ጎብኝ' },
    primaryDestinationName: 'MoE Digital Library',
  },
  {
    id: 'university-prep-aptitude',
    number: '14',
    group: 'exams',
    title: {
      en: 'University Preparation and Aptitude Tests',
      am: 'የዩኒቨርሲቲ ዝግጅት እና አፕቲቲዩድ ፈተናዎች',
    },
    description: {
      en: 'Verbal and quantitative Scholastic Aptitude Test (SAT) practice, logical reasoning drills, and campus transition advice.',
      am: 'የአእምሮ ብቃት (SAT) የቃላት እና የቁጥር ልምምዶች እንዲሁም የዩኒቨርሲቲ ሽግግር ምክሮች።',
    },
    focusLine: {
      en: 'SAT · Verbal & Quantitative Drills',
      am: 'SAT · የቃላት እና ቁጥር ልምምድ',
    },
    icon: 'compass',
    targetGrade: 'entrance',
    targetSubject: 'aptitude',
    primaryExternalUrl: 'https://t.me/top_students1',
    primaryExternalLabel: { en: 'Open Top Students', am: 'Top Students ክፈት' },
    primaryDestinationName: 'Top Students',
  },
];
