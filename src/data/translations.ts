import { Language } from '../types';

export interface Translations {
  nav: {
    home: string;
    explore: string;
    schools: string;
    textbooks: string;
    resources: string;
    directory: string;
    about: string;
    contact: string;
    joinTelegram: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    kicker: string;
    titleTop: string;
    titleMain: string;
    tagline: string;
    welcome: string;
    description: string;
    searchPlaceholder: string;
    searchButton: string;
    primaryCta: string;
    secondaryCta: string;
    photoCaption: string;
    photoCredit: string;
    stats: {
      categoriesLabel: string;
      categoriesValue: string;
      sourcesLabel: string;
      sourcesValue: string;
      gradesLabel: string;
      gradesValue: string;
      languagesLabel: string;
      languagesValue: string;
    };
  };
  featured: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    entranceTitle: string;
    entranceDesc: string;
    entranceAction: string;
    stemTitle: string;
    stemDesc: string;
    stemAction: string;
    moeTitle: string;
    moeMeta: string;
    moeDesc: string;
    moeAction: string;
    birhanTitle: string;
    birhanMeta: string;
    birhanDesc: string;
    birhanAction: string;
  };
  categories: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    tabs: {
      all: string;
      grades: string;
      exams: string;
      subjects: string;
    };
    filterMatching: string;
    externalNotice: string;
    noResults: string;
    resetSearch: string;
  };
  directory: {
    sectionLabel: string;
    heading: string;
    subheading: string;
    searchPlaceholder: string;
    gradeLabel: string;
    subjectLabel: string;
    showingCount: (count: number, total: number) => string;
    resetFilters: string;
    noResultsTitle: string;
    noResultsDesc: string;
    openTelegram: string;
    visitWebsite: string;
    telegramSource: string;
    websiteSource: string;
    transparencyTitle: string;
    transparencyBody: string;
    grades: {
      all: string;
      'grade-9': string;
      'grade-10': string;
      'grade-11': string;
      'grade-12': string;
      entrance: string;
    };
    subjects: {
      all: string;
      mathematics: string;
      physics: string;
      chemistry: string;
      biology: string;
      english: string;
      textbooks: string;
      exams: string;
      aptitude: string;
    };
  };
  telegram: {
    kicker: string;
    heading: string;
    body: string;
    button: string;
    handleNote: string;
    imageAlt: string;
    highlights: string[];
  };
  about: {
    kicker: string;
    heading: string;
    intro: string;
    missionTitle: string;
    missionBody: string;
    audienceTitle: string;
    audiences: { title: string; desc: string }[];
    curationTitle: string;
    curationPoints: { title: string; desc: string }[];
    disclaimerTitle: string;
    disclaimerBody: string;
    ctaButton: string;
  };
  contact: {
    kicker: string;
    heading: string;
    intro: string;
    directTitle: string;
    telegramCardTitle: string;
    telegramCardDesc: string;
    telegramCardBtn: string;
    suggestTitle: string;
    suggestDesc: string;
    formTitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    topicLabel: string;
    topics: {
      suggest: string;
      brokenLink: string;
      feedback: string;
      partnership: string;
    };
    messageLabel: string;
    messagePlaceholder: string;
    submitBtn: string;
    honestNote: string;
    errors: {
      name: string;
      email: string;
      message: string;
    };
    successTitle: string;
    successBody: string;
    copyBtn: string;
    copiedBtn: string;
    sendTelegramBtn: string;
    resetBtn: string;
  };
  privacy: {
    kicker: string;
    heading: string;
    updated: string;
    intro: string;
    sections: { title: string; body: string }[];
  };
  footer: {
    brand: string;
    tagline: string;
    summary: string;
    usefulLinks: string;
    educationalResources: string;
    contactUs: string;
    privacyPolicy: string;
    telegramLabel: string;
    languageLabel: string;
    externalNote: string;
    copyright: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  en: {
    nav: {
      home: 'Home',
      explore: 'Explore',
      schools: 'Find Schools',
      textbooks: 'Textbooks',
      resources: 'Categories',
      directory: 'Directory',
      about: 'About',
      contact: 'Contact',
      joinTelegram: 'Join Telegram',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      kicker: 'Full Ethiopian and International Resources',
      titleTop: 'ብርሀን Resources',
      titleMain: 'BIRHAN RESOURCES',
      tagline: 'Deep Learning Changes the World',
      welcome: 'One organized home for students, teachers, and lifelong learners.',
      description:
        'Explore Ethiopian KG1–Grade 12 textbooks, national exam preparation, Telegram study communities, free global learning platforms, offline tools, and AI study assistants — verified and organized in one place.',
      searchPlaceholder: 'Search textbooks, grades, subjects, Telegram, or AI tools...',
      searchButton: 'Search Hub',
      primaryCta: 'Join Our Telegram Channel',
      secondaryCta: 'Explore All Hubs',
      photoCaption: 'Built for Ethiopian and international learners, from KG to University.',
      photoCredit: 'Direct original links only — zero sign-up required.',
      stats: {
        categoriesValue: '54+',
        categoriesLabel: 'Curated Resource Links',
        sourcesValue: 'KG–12+',
        sourcesLabel: 'Primary, Secondary & University',
        gradesValue: '3',
        gradesLabel: 'Ethiopian, Global & AI Hubs',
        languagesValue: 'EN / አማ',
        languagesLabel: 'Bilingual Navigation',
      },
    },
    featured: {
      sectionLabel: 'Featured Destinations',
      heading: 'Start where learners need the most help',
      subheading:
        'Jump straight into university entrance preparation, core STEM study channels, or official Ministry of Education digital libraries.',
      entranceTitle: 'University Entrance & Past National Exams',
      entranceDesc:
        'Access verified Ethiopian Telegram channels dedicated to Grade 12 entrance exam booklets, timed model tests, and worked answer keys.',
      entranceAction: 'Filter Exam Resources',
      stemTitle: 'Mathematics, Physics, Chemistry & Biology',
      stemDesc:
        'Explore subject-specific revision notes, formula guides, worked exercises, and problem sets across the Ethiopian natural science curriculum.',
      stemAction: 'Explore STEM Channels',
      moeTitle: 'MoE Digital Library',
      moeMeta: 'Official Portal · elearning.moe.gov.et',
      moeDesc:
        'Open-access Ethiopian student textbooks, teachers’ guides, syllabi, and digital modules hosted directly by the Ministry of Education.',
      moeAction: 'Visit Official Portal',
      birhanTitle: 'Birhan Tutors Channel',
      birhanMeta: 'Telegram Community · @birhantutors2024',
      birhanDesc:
        'Follow our main Telegram channel for curated study announcements, exam updates, short notes, and weekly model questions.',
      birhanAction: 'Open on Telegram',
    },
    categories: {
      sectionLabel: 'Resource Categories',
      heading: 'Fourteen organized paths for every student and teacher',
      subheading:
        'Select any category to filter matching Ethiopian educational channels or jump directly to the corresponding external resource.',
      tabs: {
        all: 'All (14)',
        grades: 'Grades 9–12',
        exams: 'Exams & Prep',
        subjects: 'Subjects & Guides',
      },
      filterMatching: 'Show Matching Links',
      externalNotice: 'Opens external resource in a new tab',
      noResults: 'No categories match your current search term.',
      resetSearch: 'Clear Search',
    },
    directory: {
      sectionLabel: 'Resource Directory',
      heading: 'Ethiopian Educational Websites & Telegram Resources',
      subheading:
        'Direct links to verified official portals and Ethiopian educational Telegram channels. Every link opens safely in a new browser tab.',
      searchPlaceholder: 'Filter directory by name, subject, or handle...',
      gradeLabel: 'Grade Level',
      subjectLabel: 'Subject',
      showingCount: (count, total) => `Showing ${count} of ${total} verified sources`,
      resetFilters: 'Reset Filters',
      noResultsTitle: 'No matching resources found',
      noResultsDesc: 'Try adjusting your grade level, subject filter, or search keywords.',
      openTelegram: 'Open on Telegram',
      visitWebsite: 'Visit Website',
      telegramSource: 'Telegram Channel',
      websiteSource: 'Official Website',
      transparencyTitle: 'Honest Link Transparency',
      transparencyBody:
        'Birhan Resources is a curated directory and does not host PDF files on its own servers. When a channel or official Ministry of Education portal shares downloadable textbooks, teachers’ guides, or past exam papers, we link you directly to that original source.',
      grades: {
        all: 'All Grades',
        'grade-9': 'Grade 9',
        'grade-10': 'Grade 10',
        'grade-11': 'Grade 11',
        'grade-12': 'Grade 12',
        entrance: 'Entrance Exam',
      },
      subjects: {
        all: 'All Subjects',
        mathematics: 'Mathematics',
        physics: 'Physics',
        chemistry: 'Chemistry',
        biology: 'Biology',
        english: 'English',
        textbooks: 'Textbooks & Guides',
        exams: 'Past & Model Exams',
        aptitude: 'Aptitude & Prep',
      },
    },
    telegram: {
      kicker: 'Official Community Channel',
      heading: 'Stay ahead with Birhan Tutors on Telegram',
      body: 'Join Birhan Tutors on Telegram and never miss important educational resources, examination updates, notes, and model questions.',
      button: 'JOIN BIRHAN TUTORS',
      handleNote: 'Opens https://t.me/birhantutors2024 in a new tab',
      imageAlt: 'Ethiopian teacher helping Grade 12 students review science study notes on a tablet and notebooks',
      highlights: [
        'Regular Grade 9–12 revision notes',
        'Entrance exam schedule & updates',
        'Curated model question sets',
      ],
    },
    about: {
      kicker: 'About Birhan Resources',
      heading: 'Making trusted Ethiopian learning resources easy to find',
      intro:
        'ብርሀን (Birhan) means light. Birhan Resources was created to reduce the time students and teachers spend searching across scattered links by bringing dependable Ethiopian and international educational resources into one clear, fast, mobile-friendly directory.',
      missionTitle: 'Our Purpose',
      missionBody:
        'Students across Ethiopia often rely on dozens of separate Telegram channels and portals to find current textbooks, past national examination booklets, and reliable subject notes. Birhan Resources organizes those verified destinations by grade, subject, and exam type—free of clutter, pop-ups, or misleading download buttons.',
      audienceTitle: 'Who We Serve',
      audiences: [
        {
          title: 'Grade 9–12 Students',
          desc: 'Structured access to curriculum-aligned notes, textbooks, and core subject study channels across natural and social sciences.',
        },
        {
          title: 'Entrance Exam Candidates',
          desc: 'Focused directories for Ethiopian University Entrance Exam preparation, previous national papers, model exams, and aptitude practice.',
        },
        {
          title: 'Teachers & Educators',
          desc: 'Quick pathways to official Ministry of Education digital libraries, teachers’ guides, syllabi, and reference booklets.',
        },
      ],
      curationTitle: 'How Links Are Chosen',
      curationPoints: [
        {
          title: 'Verified Destinations Only',
          desc: 'Every website and Telegram channel listed in our directory points directly to its genuine public address.',
        },
        {
          title: 'No Fake Downloads',
          desc: 'We never pretend to host PDFs that do not live on this site. Buttons always state whether they open Telegram or an external website.',
        },
        {
          title: 'Built for Mobile Data Efficiency',
          desc: 'Clean layout, responsive typography, and fast loading so students on phones and limited connections can reach links immediately.',
        },
      ],
      disclaimerTitle: 'Independent Educational Directory',
      disclaimerBody:
        'Birhan Resources is an independent student-focused educational directory and is not officially affiliated with the Ethiopian Ministry of Education or any third-party Telegram channel listed. All external materials remain the responsibility and property of their respective publishers and maintainers.',
      ctaButton: 'Browse Resource Directory',
    },
    contact: {
      kicker: 'Contact & Feedback',
      heading: 'Suggest a resource or share feedback',
      intro:
        'Know a reliable Ethiopian educational website, textbook portal, or Telegram channel that should be added? Found a link that needs updating? Let us know.',
      directTitle: 'Direct Community Contact',
      telegramCardTitle: 'Birhan Tutors on Telegram',
      telegramCardDesc:
        'The fastest way to follow announcements, request study topics, or send link updates directly to the team.',
      telegramCardBtn: 'Open @birhantutors2024',
      suggestTitle: 'What You Can Report',
      suggestDesc:
        'Share broken or outdated links, recommend verified Grade 9–12 study channels, suggest Amharic translation improvements, or send general feedback.',
      formTitle: 'Prepare a Feedback Message',
      nameLabel: 'Your Name',
      namePlaceholder: 'Abebe Bekele',
      emailLabel: 'Email (Optional)',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'Topic',
      topics: {
        suggest: 'Suggest a Resource Link',
        brokenLink: 'Report a Broken Link',
        feedback: 'General Website Feedback',
        partnership: 'Teacher / School Collaboration',
      },
      messageLabel: 'Message or Resource Link',
      messagePlaceholder: 'Share the channel name, URL, grade level, or feedback details...',
      submitBtn: 'Format & Review Message',
      honestNote:
        'Privacy note: Because Birhan Resources is a static site with no backend database, your message is formatted right in your browser so you can copy and share it directly on Telegram.',
      errors: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address or leave this field blank.',
        message: 'Please write a short message (at least 10 characters).',
      },
      successTitle: 'Your message is ready to send',
      successBody:
        'Nothing has been transmitted to a server. Copy the formatted text below and send it via our Telegram channel @birhantutors2024.',
      copyBtn: 'Copy Message',
      copiedBtn: 'Copied to Clipboard',
      sendTelegramBtn: 'Open @birhantutors2024',
      resetBtn: 'Write Another Message',
    },
    privacy: {
      kicker: 'Privacy Policy',
      heading: 'Plain-language privacy commitments',
      updated: 'Last updated: December 2026',
      intro:
        'Birhan Resources is designed to respect the privacy of Ethiopian students and teachers. You can browse every category and resource link without creating an account.',
      sections: [
        {
          title: '1. No Accounts or Personal Data Collection',
          body: 'We do not require registration, passwords, phone numbers, or payment information. Birhan Resources does not collect, store, or sell personal information on a backend server.',
        },
        {
          title: '2. Browser Language Preference',
          body: 'When you switch between English and Amharic (አማርኛ), we save that choice solely inside your browser’s local storage so your preferred language stays active on future visits. You can clear it anytime through your browser settings.',
        },
        {
          title: '3. External Websites & Telegram Channels',
          body: 'This website links to third-party educational Telegram channels (t.me) and official external portals such as the Ministry of Education (moe.gov.et). When you open an external link in a new tab, the privacy policies and terms of those respective websites apply.',
        },
        {
          title: '4. Contact & Feedback Form',
          body: 'Our feedback form runs entirely in your browser to help you format a message for Telegram. Text typed into the form is never uploaded to a database by this website.',
        },
        {
          title: '5. Updates to This Policy',
          body: 'If Birhan Resources introduces new features in the future, this Privacy Policy page will be updated clearly with the latest revision date.',
        },
      ],
    },
    footer: {
      brand: 'BIRHAN RESOURCES',
      tagline: 'Deep Learning Changes the World',
      summary:
        'Connecting Ethiopian KG–12 learners, university students, and teachers with full Ethiopian and international educational websites, textbooks, Telegram channels, and AI study tools.',
      usefulLinks: 'Useful Links',
      educationalResources: 'Educational Resources',
      contactUs: 'Contact Us',
      privacyPolicy: 'Privacy Policy',
      telegramLabel: 'Telegram:',
      languageLabel: 'Language',
      externalNote: 'External links open in a new tab.',
      copyright: 'Copyright © 2026 Birhan Resources. All Rights Reserved.',
    },
  },
  am: {
    nav: {
      home: 'መነሻ',
      explore: 'ያስሱ',
      schools: 'ትምህርት ቤቶች',
      textbooks: 'መጽሐፍት',
      resources: 'ምድቦች',
      directory: 'ማውጫ',
      about: 'ስለ እኛ',
      contact: 'ያግኙን',
      joinTelegram: 'ቴሌግራም ይቀላቀሉ',
      openMenu: 'ማውጫውን ክፈት',
      closeMenu: 'ማውጫውን ዝጋ',
    },
    hero: {
      kicker: 'ሙሉ የኢትዮጵያ እና ዓለም አቀፍ የትምህርት ግብዓቶች',
      titleTop: 'BIRHAN RESOURCES',
      titleMain: 'ብርሀን Resources',
      tagline: 'ጥልቅ ትምህርት ዓለምን ይለውጣል',
      welcome: 'ለተማሪዎች፣ ለመምህራን እና ለሁሉም ተማሪዎች የተደራጀ መድረክ።',
      description:
        'የኢትዮጵያ ከKG1–12ኛ ክፍል መማሪያ መጽሐፍትን፣ የቴሌግራም የጥናት ቻናሎችን፣ ዓለም አቀፍ ነጻ የመማሪያ መድረኮችን እና የኤአይ የጥናት መሣሪያዎችን በአንድ ቦታ ያግኙ።',
      searchPlaceholder: 'መጽሐፍት፣ ክፍል፣ ትምህርት፣ ቴሌግራም ወይም AI ይፈልጉ...',
      searchButton: 'ፈልግ',
      primaryCta: 'የቴሌግራም ቻናላችንን ይቀላቀሉ',
      secondaryCta: 'ሁሉንም ያስሱ',
      photoCaption: 'ከKG እስከ ዩኒቨርሲቲ ለኢትዮጵያ እና ዓለም አቀፍ ተማሪዎች የተዘጋጀ።',
      photoCredit: 'ቀጥተኛ የዋና ምንጮች ሊንኮች ብቻ — ምዝገባ አያስፈልግም።',
      stats: {
        categoriesValue: '54+',
        categoriesLabel: 'የተመረጡ ሊንኮች',
        sourcesValue: 'KG–12+',
        sourcesLabel: 'ቅድመ፣ ሁለተኛ እና ዩኒቨርሲቲ',
        gradesValue: '3',
        gradesLabel: 'የኢትዮጵያ፣ ዓለም አቀፍ እና AI',
        languagesValue: 'አማ / EN',
        languagesLabel: 'ሁለት ቋንቋ ድጋፍ',
      },
    },
    featured: {
      sectionLabel: 'ተመራጭ ምንጮች',
      heading: 'ተማሪዎች በብዛት ከሚፈልጉት ይጀምሩ',
      subheading:
        'ወደ ዩኒቨርሲቲ መግቢያ ፈተና ዝግጅት፣ ዋና የሳይንስ ትምህርቶች ወይም ወደ ትምህርት ሚኒስቴር ዲጂታል ቤተ-መጽሐፍት በቀጥታ ይግቡ።',
      entranceTitle: 'የዩኒቨርሲቲ መግቢያ እና ያለፉ ብሔራዊ ፈተናዎች',
      entranceDesc:
        'የ12ኛ ክፍል መግቢያ ፈተና ጥያቄዎች፣ ሞዴል ፈተናዎች እና መልሶች የሚገኙባቸውን የታመኑ የቴሌግራም ቻናሎች ያግኙ።',
      entranceAction: 'የፈተና ምንጮችን አሳይ',
      stemTitle: 'ሒሳብ፣ ፊዚክስ፣ ኬሚስትሪ እና ባዮሎጂ',
      stemDesc:
        'በኢትዮጵያ ሥርዓተ ትምህርት መሠረት የተዘጋጁ የክለሳ ማስታወሻዎችን፣ ፎርሙላዎችን እና ልምምዶችን ያስሱ።',
      stemAction: 'የሳይንስ ቻናሎችን ይመልከቱ',
      moeTitle: 'የትምህርት ሚኒስቴር ዲጂታል ቤተ-መጽሐፍት',
      moeMeta: 'ይፋዊ ድረ-ገጽ · elearning.moe.gov.et',
      moeDesc:
        'በትምህርት ሚኒስቴር በቀጥታ የሚቀርቡ የነጻ መማሪያ መጽሐፍት፣ የመምህራን መመሪያዎች፣ ሲላበስ እና ዲጂታል ሞጁሎች።',
      moeAction: 'ይፋዊ ድረ-ገጹን ይክፈቱ',
      birhanTitle: 'ብርሀን ቱተርስ ቻናል',
      birhanMeta: 'የቴሌግራም ማህበረሰብ · @birhantutors2024',
      birhanDesc:
        'የተመረጡ የትምህርት መረጃዎችን፣ የፈተና ማሳወቂያዎችን፣ ማስታወሻዎችን እና ሳምንታዊ ሞዴል ጥያቄዎችን ያግኙ።',
      birhanAction: 'በቴሌግራም ይክፈቱ',
    },
    categories: {
      sectionLabel: 'የትምህርት ምድቦች',
      heading: 'ለተማሪዎችና ለመምህራን የተደራጁ 14 ምድቦች',
      subheading:
        'ተዛማጅ የኢትዮጵያ ትምህርታዊ ቻናሎችን ለማጣራት ወይም በቀጥታ ወደ ውጭ ምንጩ ለመሄድ ማንኛውንም ምድብ ይምረጡ።',
      tabs: {
        all: 'ሁሉም (14)',
        grades: 'ክፍል 9–12',
        exams: 'ፈተና እና ዝግጅት',
        subjects: 'ትምህርቶች እና መመሪያዎች',
      },
      filterMatching: 'ተዛማጅ ሊንኮችን አሳይ',
      externalNotice: 'የውጭ ምንጩን በአዲስ ትር ይከፍታል',
      noResults: 'ከፍለጋዎ ጋር የሚዛመድ ምድብ አልተገኘም።',
      resetSearch: 'ፍለጋ አጽዳ',
    },
    directory: {
      sectionLabel: 'የምንጮች ማውጫ',
      heading: 'የኢትዮጵያ ትምህርታዊ ድረ-ገጾች እና የቴሌግራም ምንጮች',
      subheading:
        'ወደ ተረጋገጡ ይፋዊ ድረ-ገጾች እና ትምህርታዊ የቴሌግራም ቻናሎች የሚያደርሱ ቀጥተኛ ሊንኮች። ሁሉም ሊንኮች በአዲስ ትር ይከፈታሉ።',
      searchPlaceholder: 'ማውጫውን በስም፣ ትምህርት ወይም መለያ ያጣሩ...',
      gradeLabel: 'የክፍል ደረጃ',
      subjectLabel: 'የትምህርት ዓይነት',
      showingCount: (count, total) => `ከ ${total} የተረጋገጡ ምንጮች ውስጥ ${count} እየታዩ ነው`,
      resetFilters: 'ማጣሪያዎችን ዳግም አስጀምር',
      noResultsTitle: 'ተዛማጅ ምንጭ አልተገኘም',
      noResultsDesc: 'እባክዎ የክፍል ደረጃ፣ ትምህርት ወይም የፍለጋ ቃልዎን ይቀይሩ።',
      openTelegram: 'በቴሌግራም ክፈት',
      visitWebsite: 'ድረ-ገጹን ጎብኝ',
      telegramSource: 'የቴሌግራም ቻናል',
      websiteSource: 'ይፋዊ ድረ-ገጽ',
      transparencyTitle: 'ስለ ሊንኮች ግልጽነት',
      transparencyBody:
        'ብርሀን Resources የፒዲኤፍ ፋይሎችን በራሱ ሰርቨር አያስቀምጥም። የመማሪያ መጽሐፍትን፣ የመምህራን መመሪያዎችን እና ያለፉ ፈተናዎችን በቀጥታ ወደሚያቀርቡት ኦሪጅናል ቻናሎች እና የትምህርት ሚኒስቴር ድረ-ገጾች ይመራዎታል።',
      grades: {
        all: 'ሁሉም ክፍሎች',
        'grade-9': '9ኛ ክፍል',
        'grade-10': '10ኛ ክፍል',
        'grade-11': '11ኛ ክፍል',
        'grade-12': '12ኛ ክፍል',
        entrance: 'መግቢያ ፈተና',
      },
      subjects: {
        all: 'ሁሉም ትምህርቶች',
        mathematics: 'ሒሳብ',
        physics: 'ፊዚክስ',
        chemistry: 'ኬሚስትሪ',
        biology: 'ባዮሎጂ',
        english: 'እንግሊዝኛ',
        textbooks: 'መጽሐፍት እና መመሪያዎች',
        exams: 'ያለፉ እና ሞዴል ፈተናዎች',
        aptitude: 'አፕቲቲዩድ እና ዝግጅት',
      },
    },
    telegram: {
      kicker: 'ይፋዊ የማህበረሰብ ቻናል',
      heading: 'በቴሌግራም ብርሀን ቱተርስን ይቀላቀሉ',
      body: 'ብርሀን ቱተርስን በቴሌግራም በመቀላቀል አስፈላጊ የትምህርት ግብዓቶች፣ የፈተና ወቅታዊ መረጃዎች፣ ማስታወሻዎች እና ሞዴል ጥያቄዎች እንዳያመልጥዎ።',
      button: 'ብርሀን ቱተርስን ይቀላቀሉ',
      handleNote: 'https://t.me/birhantutors2024 በአዲስ ትር ይከፈታል',
      imageAlt: 'የኢትዮጵያ መምህር ለ12ኛ ክፍል ተማሪዎች የሳይንስ ማስታወሻ በታብሌት እና ደብተር ሲያስረዱ',
      highlights: [
        'መደበኛ የ9–12ኛ ክፍል ማስታወሻዎች',
        'የመግቢያ ፈተና መርሐግብር እና መረጃ',
        'የተመረጡ ሞዴል ጥያቄዎች',
      ],
    },
    about: {
      kicker: 'ስለ ብርሀን Resources',
      heading: 'የታመኑ የኢትዮጵያ ትምህርታዊ ምንጮችን በቀላሉ ተደራሽ ማድረግ',
      intro:
        'ብርሀን ማለት ብርሃን ወይም መንገድ አሳይ ማለት ነው። ብርሀን Resources ተማሪዎችና መምህራን የተበታተኑ ሊንኮችን በመፈለግ የሚያባክኑትን ጊዜ ለመቀነስ የታመኑ የኢትዮጵያ የትምህርት ምንጮችን በአንድ ግልጽ እና ፈጣን ቦታ ያሰባስባል።',
      missionTitle: 'ዓላማችን',
      missionBody:
        'በኢትዮጵያ የሚገኙ ተማሪዎች ወቅታዊ መጽሐፍትን፣ ያለፉ ብሔራዊ ፈተናዎችን እና ጥሩ ማስታወሻዎችን ለማግኘት ብዙ የተለያዩ ቻናሎችን ይፈልጋሉ። እኛ እነዚህን የተረጋገጡ ምንጮች በክፍል፣ በትምህርት እና በፈተና ዓይነት አደራጅተን ያለ አሰልቺ ማስታወቂያ ወይም የውሸት ዳውንሎድ በተን እናቀርባለን።',
      audienceTitle: 'ለማን ያገለግላል',
      audiences: [
        {
          title: 'ከ9–12ኛ ክፍል ተማሪዎች',
          desc: 'ከሥርዓተ ትምህርቱ ጋር የተጣጣሙ ማስታወሻዎችን፣ መጽሐፍትን እና የትምህርት ቻናሎችን በቀላሉ ያገኛሉ።',
        },
        {
          title: 'የመግቢያ ፈተና ተፈታኞች',
          desc: 'ለኢትዮጵያ ዩኒቨርሲቲ መግቢያ ፈተና ዝግጅት፣ ያለፉ ፈተናዎች፣ ሞዴል ፈተናዎች እና አፕቲቲዩድ ልምምድ የተዘጋጀ ማውጫ።',
        },
        {
          title: 'መምህራን እና አስተማሪዎች',
          desc: 'ወደ ትምህርት ሚኒስቴር ዲጂታል ቤተ-መጽሐፍት፣ የመምህራን መመሪያዎች እና ሲላበስ ፈጣን መዳረሻ።',
        },
      ],
      curationTitle: 'ሊንኮች እንዴት ይመረጣሉ?',
      curationPoints: [
        {
          title: 'የተረጋገጡ ምንጮች ብቻ',
          desc: 'በማውጫው ውስጥ ያለ እያንዳንዱ ድረ-ገጽና የቴሌግራም ቻናል ወደ ትክክለኛው ይፋዊ አድራሻ ይመራል።',
        },
        {
          title: 'ምንም የውሸት ዳውንሎድ የለም',
          desc: 'በዚህ ድረ-ገጽ የሌሉ ፒዲኤፍ ፋይሎችን አንጠቅስም፤ እያንዳንዱ አዝራር ቴሌግራም ወይም የውጭ ድረ-ገጽ እንደሚከፍት በግልጽ ያሳያል።',
        },
        {
          title: 'ለሞባይል እና ፈጣን አገልግሎት የተሰራ',
          desc: 'በስልክ እና በዝቅተኛ ኢንተርኔት ግንኙነት በፍጥነት እንዲከፈት ቀላል እና ንጹህ ንድፍ።',
        },
      ],
      disclaimerTitle: 'ገለልተኛ የትምህርት ማውጫ',
      disclaimerBody:
        'ብርሀን Resources ገለልተኛ የተማሪዎች መድረክ ሲሆን ከኢትዮጵያ ትምህርት ሚኒስቴር ወይም ከተጠቀሱት የቴሌግራም ቻናሎች ጋር ይፋዊ ቁርኝት የለውም። ሁሉም የውጭ ግብዓቶች የየራሳቸው ባለቤቶች ናቸው።',
      ctaButton: 'የምንጮች ማውጫውን ይመልከቱ',
    },
    contact: {
      kicker: 'ያግኙን እና አስተያየት',
      heading: 'ምንጭ ይጠቁሙ ወይም አስተያየት ያጋሩ',
      intro:
        'መጨመር ያለበት የታመነ የኢትዮጵያ ትምህርታዊ ድረ-ገጽ ወይም የቴሌግራም ቻናል ያውቃሉ? የማይሰራ ሊንክ አጋጥሞዎታል? ያሳውቁን።',
      directTitle: 'ቀጥተኛ የማህበረሰብ ግንኙነት',
      telegramCardTitle: 'ብርሀን ቱተርስ በቴሌግራም',
      telegramCardDesc:
        'ማሳወቂያዎችን ለመከታተል፣ የትምህርት ርዕሶችን ለመጠየቅ ወይም ሊንኮችን በቀጥታ ለመላክ ፈጣኑ መንገድ።',
      telegramCardBtn: '@birhantutors2024 ክፈት',
      suggestTitle: 'ምን ማሳወቅ ይችላሉ?',
      suggestDesc:
        'የማይሰሩ ሊንኮችን፣ አዳዲስ የ9–12ኛ ክፍል ቻናሎችን፣ የትርጉም ማሻሻያዎችን ወይም አጠቃላይ አስተያየቶችን ያጋሩ።',
      formTitle: 'የአስተያየት መልዕክት ያዘጋጁ',
      nameLabel: 'ስምዎ',
      namePlaceholder: 'አበበ በቀለ',
      emailLabel: 'ኢሜይል (አማራጭ)',
      emailPlaceholder: 'you@example.com',
      topicLabel: 'ርዕስ',
      topics: {
        suggest: 'አዲስ ምንጭ ይጠቁሙ',
        brokenLink: 'የማይሰራ ሊንክ ያሳውቁ',
        feedback: 'አጠቃላይ አስተያየት',
        partnership: 'የመምህራን / ት/ቤት ትብብር',
      },
      messageLabel: 'መልዕክት ወይም የሊንክ አድራሻ',
      messagePlaceholder: 'የቻናሉን ስም፣ ሊንክ፣ የክፍል ደረጃ ወይም አስተያየትዎን ይጻፉ...',
      submitBtn: 'መልዕክቱን አዘጋጅ',
      honestNote:
        'ማሳሰቢያ፡ ብርሀን Resources የጀርባ ዳታቤዝ የሌለው ስታቲክ ድረ-ገጽ ስለሆነ፣ መልዕክትዎ በቀጥታ በብራውዘርዎ ተቀናብሮ ኮፒ በማድረግ በቴሌግራም እንዲልኩት ይዘጋጃል።',
      errors: {
        name: 'እባክዎ ስምዎን ያስገቡ።',
        email: 'እባክዎ ትክክለኛ ኢሜይል ያስገቡ ወይም ባዶ ይተዉት።',
        message: 'እባክዎ ቢያንስ 10 ፊደላት ያለው አጭር መልዕክት ይጻፉ።',
      },
      successTitle: 'መልዕክትዎ ለመላክ ዝግጁ ነው',
      successBody:
        'ምንም መረጃ ወደ ሰርቨር አልተላከም። ከታች ያለውን መልዕክት ኮፒ አድርገው በ @birhantutors2024 ቴሌግራም ቻናል ይላኩት።',
      copyBtn: 'መልዕክቱን ኮፒ አድርግ',
      copiedBtn: 'ኮፒ ተደርጓል',
      sendTelegramBtn: '@birhantutors2024 ክፈት',
      resetBtn: 'ሌላ መልዕክት ጻፍ',
    },
    privacy: {
      kicker: 'የግላዊነት ፖሊሲ',
      heading: 'ግልጽ የሆነ የግላዊነት ቁርጠኝነት',
      updated: 'መጨረሻ የተሻሻለው፡ ታኅሣሥ 2019 (Dec 2026)',
      intro:
        'ብርሀን Resources የተማሪዎችን እና የመምህራንን ግላዊነት ለማክበር የተነደፈ ነው። ያለምንም ምዝገባ ሁሉንም ምድቦች እና ሊንኮች መጠቀም ይችላሉ።',
      sections: [
        {
          title: '1. ምዝገባ እና የግል መረጃ መሰብሰብ የለም',
          body: 'የተጠቃሚ መለያ፣ የይለፍ ቃል፣ ስልክ ቁጥር ወይም ክፍያ አንጠይቅም። ብርሀን Resources የግል መረጃዎችን አያስቀምጥም ወይም አይሸጥም።',
        },
        {
          title: '2. የቋንቋ ምርጫ ማስቀመጥ',
          body: 'በአማርኛ እና በእንግሊዝኛ መካከል ሲቀይሩ ምርጫዎ በቀጣይ ጉብኝት እንዲቆይ በብራውዘርዎ local storage ውስጥ ብቻ ይቀመጣል።',
        },
        {
          title: '3. የውጭ ድረ-ገጾች እና የቴሌግራም ቻናሎች',
          body: 'ይህ ድረ-ገጽ ወደ ቴሌግራም ቻናሎች (t.me) እና እንደ ትምህርት ሚኒስቴር (moe.gov.et) ያሉ ይፋዊ ድረ-ገጾች ይመራል። የውጭ ሊንክ ሲከፍቱ የየራሳቸው የግላዊነት ፖሊሲ ይተገበራል።',
        },
        {
          title: '4. የአስተያየት መስጫ ቅጽ',
          body: 'የአስተያየት ቅጹ ሙሉ በሙሉ በብራውዘርዎ ውስጥ ብቻ ይሰራል፤ የጻፉት ጽሑፍ ወደ ማንኛውም ዳታቤዝ አይላክም።',
        },
        {
          title: '5. የፖሊሲው ማሻሻያዎች',
          body: 'ወደፊት አዳዲስ አገልግሎቶች ሲጨመሩ ይህ የግላዊነት ፖሊሲ በግልጽ ይሻሻላል።',
        },
      ],
    },
    footer: {
      brand: 'ብርሀን RESOURCES',
      tagline: 'ጥልቅ ትምህርት ዓለምን ይለውጣል',
      summary:
        'ከ9–12ኛ ክፍል ተማሪዎችን፣ የመግቢያ ተፈታኞችን እና መምህራንን ከታመኑ የኢትዮጵያ ትምህርታዊ ድረ-ገጾችና የቴሌግራም ቻናሎች ጋር የሚያገናኝ ማውጫ።',
      usefulLinks: 'ጠቃሚ ሊንኮች',
      educationalResources: 'የትምህርት ምንጮች',
      contactUs: 'ያግኙን',
      privacyPolicy: 'የግላዊነት ፖሊሲ',
      telegramLabel: 'ቴሌግራም፡',
      languageLabel: 'ቋንቋ',
      externalNote: 'የውጭ ሊንኮች በአዲስ ትር ይከፈታሉ።',
      copyright: 'Copyright © 2026 Birhan Resources. All Rights Reserved.',
    },
  },
};
