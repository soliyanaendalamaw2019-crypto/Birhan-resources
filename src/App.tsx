/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { AboutPage } from './components/AboutPage';
import { CategoryDirectorySection } from './components/CategoryDirectorySection';
import { ContactPage } from './components/ContactPage';
import { FeaturedSection } from './components/FeaturedSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { HomeTextbooksSpotlight } from './components/HomeTextbooksSpotlight';
import { PrivacyPage } from './components/PrivacyPage';
import { ResourceDirectory } from './components/ResourceDirectory';
import { TelegramSection } from './components/TelegramSection';
import { TextbookLibrarySection } from './components/TextbookLibrarySection';
import { INITIAL_TEXTBOOKS } from './data/textbooks';
import { TRANSLATIONS } from './data/translations';
import {
  GradeFilter,
  Language,
  PageRoute,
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
  'textbooks',
  'resources',
  'directory',
  'about',
  'contact',
  'privacy',
];

function readRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (VALID_ROUTES.includes(raw as PageRoute)) {
    return raw as PageRoute;
  }
  return 'home';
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

export default function App() {
  const [language, setLanguage] = useState<Language>(readInitialLanguage);
  const [currentPage, setCurrentPage] = useState<PageRoute>(readRouteFromHash);
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [subjectFilter, setSubjectFilter] = useState<SubjectFilter>('all');

  // Ethiopian Textbooks Library State (persisted locally — zero Firebase)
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
      setCurrentPage(readRouteFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigateTo = (page: PageRoute) => {
    setCurrentPage(page);
    const targetHash = page === 'home' ? '#home' : `#${page}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToElementId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearchSubmit = () => {
    if (currentPage === 'home') {
      scrollToElementId('resource-directory');
    } else {
      navigateTo('directory');
    }
  };

  const handleBrowseCategories = () => {
    if (currentPage === 'home') {
      scrollToElementId('resource-categories');
    } else {
      navigateTo('resources');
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
              onBrowseCategories={handleBrowseCategories}
              t={t}
            />
            <HomeTextbooksSpotlight
              language={language}
              textbooks={textbooks}
              onExploreAll={handleExploreAllTextbooks}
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
      </main>

      <Footer
        language={language}
        onLanguageChange={setLanguage}
        onNavigate={navigateTo}
        onJumpToDirectoryFilter={handleJumpToDirectoryFilter}
        t={t}
      />
    </div>
  );
}
