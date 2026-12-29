/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { BackToTopButton } from './components/BackToTopButton';
import { CategoryDirectorySection } from './components/CategoryDirectorySection';
import { ContactPage } from './components/ContactPage';
import { DirectoryManagerPage } from './components/DirectoryManagerPage';
import { EducationalHubPage } from './components/EducationalHubPage';
import { FeaturedSection } from './components/FeaturedSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeExploreResourcesSection } from './components/HomeExploreResourcesSection';
import { HomeSchoolsSpotlight } from './components/HomeSchoolsSpotlight';
import { HomeTextbooksSpotlight } from './components/HomeTextbooksSpotlight';
import { PrivacyPage } from './components/PrivacyPage';
import { ResourceDirectory } from './components/ResourceDirectory';
import { SchoolsDirectoryPage } from './components/SchoolsDirectoryPage';
import { TelegramSection } from './components/TelegramSection';
import { TextbookLibrarySection } from './components/TextbookLibrarySection';
import { INITIAL_EDU_DIRECTORY } from './data/educationalDirectory';
import { INITIAL_SCHOOLS } from './data/schools';
import { INITIAL_TEXTBOOKS } from './data/textbooks';
import { TRANSLATIONS } from './data/translations';
import {
  EduResourceItem,
  EduSectionKey,
  GradeFilter,
  Language,
  PageRoute,
  SchoolCategoryFilter,
  SchoolEntry,
  SubjectFilter,
  TextbookEntry,
  TextbookGradeBand,
} from './types';
import {
  deleteStoredBlob,
  loadCustomTextbooks,
  loadDeletedSeedIds,
  saveCustomTextbooks,
  saveDeletedSeedIds,
} from './utils/textbookStorage';

const VALID_ROUTES: PageRoute[] = [
  'home',
  'hub',
  'schools',
  'textbooks',
  'resources',
  'directory',
  'about',
  'contact',
  'privacy',
  'manage',
];

const EDU_CUSTOM_KEY = 'birhan_edu_custom_v1';
const EDU_DELETED_KEY = 'birhan_edu_deleted_v1';
const SCHOOLS_CUSTOM_KEY = 'birhan_schools_custom_v1';
const SCHOOLS_DELETED_KEY = 'birhan_schools_deleted_v1';

function parseHashRoute(): { page: PageRoute; schoolSlug: string | null } {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  const lower = raw.toLowerCase();
  if (lower.startsWith('schools/')) {
    const slug = raw.slice('schools/'.length).trim();
    return { page: 'schools', schoolSlug: slug || null };
  }
  if (VALID_ROUTES.includes(lower as PageRoute)) {
    return { page: lower as PageRoute, schoolSlug: null };
  }
  return { page: 'home', schoolSlug: null };
}

function readRouteFromHash(): PageRoute {
  return parseHashRoute().page;
}

function readSchoolsCustom(): SchoolEntry[] {
  try {
    const raw = window.localStorage.getItem(SCHOOLS_CUSTOM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as SchoolEntry[]) : [];
  } catch {
    return [];
  }
}

function readSchoolsDeleted(): string[] {
  try {
    const raw = window.localStorage.getItem(SCHOOLS_DELETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

function readInitialLanguage(): Language {
  try {
    const saved = window.localStorage.getItem('birhan_lang');
    if (saved === 'am' || saved === 'en') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'en';
}

function readEduCustom(): EduResourceItem[] {
  try {
    const raw = window.localStorage.getItem(EDU_CUSTOM_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EduResourceItem[]) : [];
  } catch {
    return [];
  }
}

function readEduDeleted(): string[] {
  try {
    const raw = window.localStorage.getItem(EDU_DELETED_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as string[]) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [currentPage, setCurrentPage] = useState<PageRoute>(readRouteFromHash);
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');

  // Comprehensive Educational Link Directory state
  const [customEduItems, setCustomEduItems] = useState<EduResourceItem[]>(readEduCustom);
  const [deletedEduIds, setDeletedEduIds] = useState<string[]>(readEduDeleted);
  const [hubInitialSection, setHubInitialSection] = useState<'all' | EduSectionKey>('all');
  const [hubInitialSearch, setHubInitialSearch] = useState('');

  // Addis Ababa Schools Directory state (local-only, no Firebase)
  const [selectedSchoolSlug, setSelectedSchoolSlug] = useState<string | null>(
    () => parseHashRoute().schoolSlug,
  );
  const [schoolInitialCategory, setSchoolInitialCategory] = useState<SchoolCategoryFilter>('all');
  const [customSchools, setCustomSchools] = useState<SchoolEntry[]>(readSchoolsCustom);
  const [deletedSchoolIds, setDeletedSchoolIds] = useState<string[]>(readSchoolsDeleted);

  const schools = useMemo(() => {
    const customIds = new Set(customSchools.map((s) => s.id));
    const activeSeeded = INITIAL_SCHOOLS.filter(
      (s) => !deletedSchoolIds.includes(s.id) && !customIds.has(s.id),
    );
    return [...customSchools, ...activeSeeded];
  }, [customSchools, deletedSchoolIds]);

  const eduDirectoryItems = useMemo(() => {
    const customIds = new Set(customEduItems.map((item) => item.id));
    const activeSeeded = INITIAL_EDU_DIRECTORY.filter(
      (item) => !deletedEduIds.includes(item.id) && !customIds.has(item.id),
    );
    return [...activeSeeded, ...customEduItems];
  }, [customEduItems, deletedEduIds]);

  // Existing Ethiopian Textbooks Library State (preserved)
  const [customTextbooks, setCustomTextbooks] = useState<TextbookEntry[]>(loadCustomTextbooks);
  const [deletedSeedIds, setDeletedSeedIds] = useState<string[]>(loadDeletedSeedIds);
  const [textbookInitialBand, setTextbookInitialBand] = useState<TextbookGradeBand>('all');

  const textbooks = useMemo(() => {
    const customIds = new Set(customTextbooks.map((b) => b.id));
    const activeSeeded = INITIAL_TEXTBOOKS.filter(
      (seed) => !deletedSeedIds.includes(seed.id) && !customIds.has(seed.id),
    );
    return [...customTextbooks, ...activeSeeded];
  }, [customTextbooks, deletedSeedIds]);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    document.documentElement.lang = language === 'am' ? 'am' : 'en';
    try {
      window.localStorage.setItem('birhan_lang', language);
    } catch {
      // Ignore storage access errors
    }
  }, [language]);

  useEffect(() => {
    const onHashChange = () => {
      const parsed = parseHashRoute();
      setCurrentPage(parsed.page);
      setSelectedSchoolSlug(parsed.schoolSlug);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    setSelectedSchoolSlug(null);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSchool = (slug: string | null) => {
    setCurrentPage('schools');
    setSelectedSchoolSlug(slug);
    const targetHash = slug ? `#schools/${slug}` : '#schools';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSchools = (category: SchoolCategoryFilter = 'all') => {
    setSchoolInitialCategory(category);
    handleSelectSchool(null);
  };

  const scrollToElementId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearchSubmit = () => {
    setHubInitialSection('all');
    setHubInitialSearch(searchQuery);
    navigateTo('hub');
  };

  const handleBrowseHub = (section: 'all' | EduSectionKey = 'all') => {
    setHubInitialSection(section);
    setHubInitialSearch('');
    navigateTo('hub');
  };

  const handleExploreEduSection = (section: EduSectionKey) => {
    handleBrowseHub(section);
  };

  const handleSaveEduItem = (entry: EduResourceItem, isEdit: boolean) => {
    setCustomEduItems((prev) => {
      const next = isEdit
        ? [...prev.filter((i) => i.id !== entry.id), entry]
        : [...prev, entry];
      try {
        window.localStorage.setItem(EDU_CUSTOM_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleDeleteEduItem = (id: string) => {
    const inSeed = INITIAL_EDU_DIRECTORY.some((s) => s.id === id);
    if (inSeed) {
      setDeletedEduIds((prev) => {
        const next = prev.includes(id) ? prev : [...prev, id];
        try {
          window.localStorage.setItem(EDU_DELETED_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage error
        }
        return next;
      });
    }
    setCustomEduItems((prev) => {
      const next = prev.filter((i) => i.id !== id);
      try {
        window.localStorage.setItem(EDU_CUSTOM_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleRestoreDefaultEdu = () => {
    setCustomEduItems([]);
    setDeletedEduIds([]);
    try {
      window.localStorage.removeItem(EDU_CUSTOM_KEY);
      window.localStorage.removeItem(EDU_DELETED_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleSaveSchool = (entry: SchoolEntry, isEdit: boolean) => {
    setCustomSchools((prev) => {
      const next = isEdit
        ? [entry, ...prev.filter((s) => s.id !== entry.id)]
        : [entry, ...prev];
      try {
        window.localStorage.setItem(SCHOOLS_CUSTOM_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleDeleteSchool = (id: string) => {
    const inSeed = INITIAL_SCHOOLS.some((s) => s.id === id);
    if (inSeed) {
      setDeletedSchoolIds((prev) => {
        const next = prev.includes(id) ? prev : [...prev, id];
        try {
          window.localStorage.setItem(SCHOOLS_DELETED_KEY, JSON.stringify(next));
        } catch {
          // Ignore storage error
        }
        return next;
      });
    }
    setCustomSchools((prev) => {
      const next = prev.filter((s) => s.id !== id);
      try {
        window.localStorage.setItem(SCHOOLS_CUSTOM_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage error
      }
      return next;
    });
  };

  const handleRestoreDefaultSchools = () => {
    setCustomSchools([]);
    setDeletedSchoolIds([]);
    try {
      window.localStorage.removeItem(SCHOOLS_CUSTOM_KEY);
      window.localStorage.removeItem(SCHOOLS_DELETED_KEY);
    } catch {
      // Ignore storage error
    }
  };

  const handleJumpToDirectoryFilter = (grade: GradeFilter, subject: SubjectFilter) => {
    setGradeFilter(grade);
    setSubjectFilter(subject);
    if (currentPage === 'home') {
      scrollToElementId('resource-directory');
    } else {
      navigateTo('directory');
    }
  };

  const handleExploreAllTextbooks = (band: TextbookGradeBand = 'all') => {
    setTextbookInitialBand(band);
    navigateTo('textbooks');
  };

  const handleSaveTextbook = (entry: TextbookEntry, isEdit: boolean) => {
    setCustomTextbooks((prev) => {
      const next = isEdit
        ? [entry, ...prev.filter((b) => b.id !== entry.id)]
        : [entry, ...prev];
      saveCustomTextbooks(next);
      return next;
    });
  };

  const handleDeleteTextbook = (entry: TextbookEntry) => {
    if (entry.pdfStorageKey) {
      void deleteStoredBlob(entry.pdfStorageKey);
    }
    if (entry.coverStorageKey) {
      void deleteStoredBlob(entry.coverStorageKey);
    }

    const existsInSeed = INITIAL_TEXTBOOKS.some((s) => s.id === entry.id);
    if (existsInSeed) {
      setDeletedSeedIds((prev) => {
        const next = prev.includes(entry.id) ? prev : [...prev, entry.id];
        saveDeletedSeedIds(next);
        return next;
      });
    }

    setCustomTextbooks((prev) => {
      const next = prev.filter((b) => b.id !== entry.id);
      saveCustomTextbooks(next);
      return next;
    });
  };

  const handleRestoreDefaultTextbooks = () => {
    customTextbooks.forEach((entry) => {
      if (entry.pdfStorageKey) void deleteStoredBlob(entry.pdfStorageKey);
      if (entry.coverStorageKey) void deleteStoredBlob(entry.coverStorageKey);
    });
    setCustomTextbooks([]);
    setDeletedSeedIds([]);
    saveCustomTextbooks([]);
    saveDeletedSeedIds([]);
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setGradeFilter('all');
    setSubjectFilter('all');
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header currentPage={currentPage} onNavigate={navigateTo} t={t} />

      <main className="flex-1">
        {currentPage === 'home' && (
          <>
            <Hero
              language={language}
              onLanguageChange={setLanguage}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              onSearchSubmit={handleHeroSearchSubmit}
              onBrowseHub={handleBrowseHub}
              onOpenTextbooks={() => handleExploreAllTextbooks('all')}
              onOpenSchools={() => handleOpenSchools('all')}
              totalLinksCount={eduDirectoryItems.length}
              totalSchoolsCount={schools.filter((s) => s.approvalStatus === 'approved').length}
              t={t}
            />
            <HomeExploreResourcesSection
              language={language}
              items={eduDirectoryItems}
              onExploreSection={handleExploreEduSection}
            />
            <HomeTextbooksSpotlight
              language={language}
              textbooks={textbooks}
              onExploreAll={handleExploreAllTextbooks}
            />
            <HomeSchoolsSpotlight
              language={language}
              schools={schools}
              onOpenSchools={handleOpenSchools}
            />
            <FeaturedSection t={t} onJumpToDirectoryFilter={handleJumpToDirectoryFilter} />
            <CategoryDirectorySection
              language={language}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              onSelectCategoryFilter={handleJumpToDirectoryFilter}
              t={t}
            />
            <ResourceDirectory
              language={language}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              gradeFilter={gradeFilter}
              onGradeChange={setGradeFilter}
              subjectFilter={subjectFilter}
              onSubjectChange={setSubjectFilter}
              onResetFilters={handleResetFilters}
              t={t}
            />
            <TelegramSection t={t} />
          </>
        )}

        {currentPage === 'hub' && (
          <>
            <EducationalHubPage
              language={language}
              items={eduDirectoryItems}
              initialSection={hubInitialSection}
              initialSearchQuery={hubInitialSearch}
            />
            <TelegramSection t={t} />
          </>
        )}

        {currentPage === 'schools' && (
          <>
            <SchoolsDirectoryPage
              language={language}
              schools={schools}
              selectedSlug={selectedSchoolSlug}
              initialCategory={schoolInitialCategory}
              onSelectSchool={handleSelectSchool}
              onSubmitSchool={(entry) => handleSaveSchool(entry, false)}
            />
            <TelegramSection t={t} />
          </>
        )}

        {currentPage === 'textbooks' && (
          <>
            <TextbookLibrarySection
              language={language}
              textbooks={textbooks}
              initialBand={textbookInitialBand}
              onSaveBook={handleSaveTextbook}
              onDeleteBook={handleDeleteTextbook}
              onRestoreDefaults={handleRestoreDefaultTextbooks}
            />
            <TelegramSection t={t} />
          </>
        )}

        {currentPage === 'resources' && (
          <>
            <CategoryDirectorySection
              language={language}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              onSelectCategoryFilter={handleJumpToDirectoryFilter}
              t={t}
              standalone
            />
            <TelegramSection t={t} />
          </>
        )}

        {currentPage === 'directory' && (
          <>
            <ResourceDirectory
              language={language}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              gradeFilter={gradeFilter}
              onGradeChange={setGradeFilter}
              subjectFilter={subjectFilter}
              onSubjectChange={setSubjectFilter}
              onResetFilters={handleResetFilters}
              t={t}
              standalone
            />
            <TelegramSection t={t} />
          </>
        )}

        {currentPage === 'about' && (
          <AboutPage t={t} onBrowseDirectory={() => navigateTo('directory')} />
        )}

        {currentPage === 'contact' && <ContactPage t={t} />}

        {currentPage === 'privacy' && <PrivacyPage t={t} />}

        {currentPage === 'manage' && (
          <DirectoryManagerPage
            items={eduDirectoryItems}
            onSaveItem={handleSaveEduItem}
            onDeleteItem={handleDeleteEduItem}
            onRestoreDefaults={handleRestoreDefaultEdu}
            schools={schools}
            onSaveSchool={handleSaveSchool}
            onDeleteSchool={handleDeleteSchool}
            onRestoreSchools={handleRestoreDefaultSchools}
          />
        )}
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={navigateTo}
        onJumpToDirectoryFilter={handleJumpToDirectoryFilter}
        t={t}
      />
      <BackToTopButton />
    </div>
  );
}
