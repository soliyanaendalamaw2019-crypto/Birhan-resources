import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Check,
  Download,
  Flag,
  Pencil,
  Plus,
  RotateCcw,
  Star,
  Trash2,
} from 'lucide-react';
import {
  EDU_LEVEL_OPTIONS,
  EDU_RESOURCE_TYPE_OPTIONS,
  EDU_SUBCATEGORIES,
} from '../data/educationalDirectory';
import {
  EduBestFor,
  EduLevelFilter,
  EduPricingStatus,
  EduResourceItem,
  EduResourceTypeFilter,
  EduSectionKey,
  EduVerificationStatus,
  SchoolEntry,
} from '../types';
import { isSafeHttpUrl } from '../utils/textbookStorage';
import { SchoolManagerTab } from './SchoolManagerTab';

interface DirectoryManagerPageProps {
  items: EduResourceItem[];
  onSaveItem: (item: EduResourceItem, isEdit: boolean) => void;
  onDeleteItem: (id: string) => void;
  onRestoreDefaults: () => void;
  schools: SchoolEntry[];
  onSaveSchool: (entry: SchoolEntry, isEdit: boolean) => void;
  onDeleteSchool: (id: string) => void;
  onRestoreSchools: () => void;
}

export function DirectoryManagerPage({
  items,
  onSaveItem,
  onDeleteItem,
  onRestoreDefaults,
  schools,
  onSaveSchool,
  onDeleteSchool,
  onRestoreSchools,
}: DirectoryManagerPageProps) {
  const [activeTab, setActiveTab] = useState<'links' | 'schools'>('links');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [url, setUrl] = useState('');
  const [section, setSection] = useState<EduSectionKey>('ethiopian');
  const [subcategory, setSubcategory] = useState(EDU_SUBCATEGORIES.ethiopian[0]);
  const [description, setDescription] = useState('');
  const [levels, setLevels] = useState<EduLevelFilter[]>(['Grade 9–12']);
  const [types, setTypes] = useState<EduResourceTypeFilter[]>(['Websites']);
  const [subjectsText, setSubjectsText] = useState('Mathematics, Science');
  const [origin, setOrigin] = useState<'Ethiopia' | 'International'>('Ethiopia');
  const [pricing, setPricing] = useState<EduPricingStatus>('Free');
  const [pricingNote, setPricingNote] = useState('');
  const [bestFor, setBestFor] = useState<EduBestFor>('Both');
  const [aiPurpose, setAiPurpose] = useState('');
  const [featured, setFeatured] = useState(false);
  const [requiresRegistration, setRequiresRegistration] = useState(false);
  const [offlineFriendly, setOfflineFriendly] = useState(false);
  const [verificationStatus, setVerificationStatus] =
    useState<EduVerificationStatus>('verified');

  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmRestore, setConfirmRestore] = useState(false);

  const toggleLevel = (lvl: EduLevelFilter) => {
    setLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl],
    );
  };

  const toggleType = (rt: EduResourceTypeFilter) => {
    setTypes((prev) =>
      prev.includes(rt) ? prev.filter((t) => t !== rt) : [...prev, rt],
    );
  };

  const handleSectionChange = (next: EduSectionKey) => {
    setSection(next);
    setSubcategory(EDU_SUBCATEGORIES[next][0]);
    if (next === 'ethiopian') setOrigin('Ethiopia');
    if (next !== 'ethiopian') setOrigin('International');
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setUrl('');
    setSection('ethiopian');
    setSubcategory(EDU_SUBCATEGORIES.ethiopian[0]);
    setDescription('');
    setLevels(['Grade 9–12']);
    setTypes(['Websites']);
    setSubjectsText('Mathematics, Science');
    setOrigin('Ethiopia');
    setPricing('Free');
    setPricingNote('');
    setBestFor('Both');
    setAiPurpose('');
    setFeatured(false);
    setRequiresRegistration(false);
    setOfflineFriendly(false);
    setVerificationStatus('verified');
    setError(null);
  };

  const startEdit = (item: EduResourceItem) => {
    setEditingId(item.id);
    setName(item.name);
    setUrl(item.url);
    setSection(item.section);
    setSubcategory(item.subcategory);
    setDescription(item.description);
    setLevels(item.educationLevels);
    setTypes(item.resourceTypes);
    setSubjectsText(item.subjects.join(', '));
    setOrigin(item.origin);
    setPricing(item.pricing);
    setPricingNote(item.pricingNote ?? '');
    setBestFor(item.bestFor ?? 'Both');
    setAiPurpose(item.aiPurpose ?? '');
    setFeatured(Boolean(item.featured));
    setRequiresRegistration(Boolean(item.requiresRegistration));
    setOfflineFriendly(Boolean(item.offlineFriendly));
    setVerificationStatus(item.verificationStatus);
    setError(null);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (!name.trim()) {
      setError('Resource name is required.');
      return;
    }
    if (!isSafeHttpUrl(url)) {
      setError('Please enter a valid https:// or http:// URL.');
      return;
    }
    if (!description.trim()) {
      setError('Please provide a short description.');
      return;
    }
    if (levels.length === 0) {
      setError('Select at least one education level.');
      return;
    }
    if (types.length === 0) {
      setError('Select at least one resource type.');
      return;
    }

    const trimmedUrl = url.trim();
    const isTelegramInvite = trimmedUrl.includes('t.me/+');
    const finalStatus: EduVerificationStatus =
      isTelegramInvite && verificationStatus === 'verified'
        ? 'unverified'
        : verificationStatus;

    const duplicate = items.find(
      (existing) =>
        existing.id !== editingId &&
        existing.url.replace(/\/+$/, '').toLowerCase() ===
          trimmedUrl.replace(/\/+$/, '').toLowerCase(),
    );
    if (duplicate) {
      setError(`This URL already exists in the directory as "${duplicate.name}".`);
      return;
    }

    const entry: EduResourceItem = {
      id: editingId || `custom-edu-${Date.now()}`,
      name: name.trim(),
      url: trimmedUrl,
      section,
      subcategory,
      description: description.trim(),
      educationLevels: levels,
      subjects: subjectsText
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      resourceTypes: types,
      origin,
      pricing,
      pricingNote: pricingNote.trim() || undefined,
      requiresRegistration,
      offlineFriendly,
      bestFor: section === 'ai' ? bestFor : undefined,
      aiPurpose: section === 'ai' ? aiPurpose.trim() || undefined : undefined,
      verificationStatus: finalStatus,
      featured,
      isCustom: true,
    };

    onSaveItem(entry, Boolean(editingId));
    setNotice(
      editingId
        ? `Updated "${entry.name}".`
        : isTelegramInvite && verificationStatus === 'verified'
          ? `Added "${entry.name}" and automatically marked the Telegram invite link as unverified.`
          : `Added "${entry.name}" to the directory.`,
    );
    resetForm();
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(items, null, 2)], {
      type: 'application/json',
    });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = 'birhan-educational-directory.json';
    a.click();
    URL.revokeObjectURL(dlUrl);
    setNotice('Exported educational directory JSON.');
  };

  return (
    <div className="bg-slate-50">
      <section className="bg-navy-900 text-white py-12 border-b border-navy-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-gold-400">Maintainer Tool</p>
            <h1 className="mt-1 font-display font-bold text-3xl sm:text-4xl">
              Educational Directory Manager
            </h1>
            <p className="mt-2 text-sm text-slate-300 max-w-2xl">
              Add, edit, flag broken links, mark featured items, and export JSON. Because no backend database is enabled, edits stay in this browser until exported into the static site catalog.
            </p>
          </div>
          <button
            type="button"
            onClick={handleExport}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold cursor-pointer"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="inline-flex items-center gap-1 p-1 bg-slate-200/80 rounded-lg">
          <button
            type="button"
            onClick={() => setActiveTab('links')}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'links'
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
            }`}
          >
            Educational Links ({items.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('schools')}
            className={`px-4 py-2 rounded-md text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
              activeTab === 'schools'
                ? 'bg-navy-900 text-white shadow-sm'
                : 'text-slate-700 hover:text-navy-900 hover:bg-white/80'
            }`}
          >
            Addis Ababa Schools ({schools.length})
          </button>
        </div>
      </div>

      {activeTab === 'schools' ? (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <SchoolManagerTab
            schools={schools}
            onSaveSchool={onSaveSchool}
            onDeleteSchool={onDeleteSchool}
            onRestoreSchools={onRestoreSchools}
          />
        </div>
      ) : (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <form
          onSubmit={handleSubmit}
          className="lg:col-span-5 p-6 rounded-xl bg-white border border-slate-200 space-y-4"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display font-bold text-lg text-navy-900">
              {editingId ? 'Edit Resource Link' : 'Add Resource Link'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
              >
                Cancel
              </button>
            )}
          </div>

          {error && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800">
              {error}
            </div>
          )}
          {notice && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{notice}</span>
            </div>
          )}

          <div>
            <label htmlFor="dm-name" className="block text-xs font-semibold text-slate-700 mb-1">
              Resource Name
            </label>
            <input
              id="dm-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>

          <div>
            <label htmlFor="dm-url" className="block text-xs font-semibold text-slate-700 mb-1">
              External URL (Website or Telegram)
            </label>
            <input
              id="dm-url"
              type="url"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://..."
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="dm-section" className="block text-xs font-semibold text-slate-700 mb-1">
                Major Section
              </label>
              <select
                id="dm-section"
                value={section}
                onChange={(e) => handleSectionChange(e.target.value as EduSectionKey)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option value="ethiopian">Ethiopian Resources</option>
                <option value="international">International Resources</option>
                <option value="ai">AI Resources</option>
              </select>
            </div>

            <div>
              <label htmlFor="dm-pricing" className="block text-xs font-semibold text-slate-700 mb-1">
                Pricing Status
              </label>
              <select
                id="dm-pricing"
                value={pricing}
                onChange={(e) => setPricing(e.target.value as EduPricingStatus)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option value="Free">Free</option>
                <option value="Freemium">Freemium</option>
                <option value="Paid">Paid</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="dm-subcat" className="block text-xs font-semibold text-slate-700 mb-1">
              Subcategory
            </label>
            <select
              id="dm-subcat"
              value={subcategory}
              onChange={(e) => setSubcategory(e.target.value)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              {EDU_SUBCATEGORIES[section].map((sub) => (
                <option key={sub} value={sub}>
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="dm-desc" className="block text-xs font-semibold text-slate-700 mb-1">
              Description
            </label>
            <textarea
              id="dm-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full p-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Education Levels
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EDU_LEVEL_OPTIONS.map((lvl) => {
                const active = levels.includes(lvl);
                return (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => toggleLevel(lvl)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-navy-900 text-white border-navy-900'
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {lvl}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              Resource Types
            </span>
            <div className="flex flex-wrap gap-1.5">
              {EDU_RESOURCE_TYPE_OPTIONS.map((rt) => {
                const active = types.includes(rt);
                return (
                  <button
                    key={rt}
                    type="button"
                    onClick={() => toggleType(rt)}
                    className={`px-2.5 py-1 rounded-md text-xs font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-gold-400 text-navy-950 border-gold-400'
                        : 'bg-white text-slate-600 border-slate-300 hover:bg-slate-50'
                    }`}
                  >
                    {rt}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="dm-subjects" className="block text-xs font-semibold text-slate-700 mb-1">
                Subjects (comma separated)
              </label>
              <input
                id="dm-subjects"
                type="text"
                value={subjectsText}
                onChange={(e) => setSubjectsText(e.target.value)}
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
              />
            </div>

            <div>
              <label htmlFor="dm-status" className="block text-xs font-semibold text-slate-700 mb-1">
                Link Status
              </label>
              <select
                id="dm-status"
                value={verificationStatus}
                onChange={(e) => setVerificationStatus(e.target.value as EduVerificationStatus)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
              >
                <option value="verified">Verified</option>
                <option value="unverified">Unverified (invite)</option>
                <option value="flagged">Flagged / Broken</option>
              </select>
            </div>
          </div>

          {section === 'ai' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="dm-best" className="block text-xs font-semibold text-slate-700 mb-1">
                  Best Suited For
                </label>
                <select
                  id="dm-best"
                  value={bestFor}
                  onChange={(e) => setBestFor(e.target.value as EduBestFor)}
                  className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
                >
                  <option value="Both">Students & Teachers</option>
                  <option value="Students">Students</option>
                  <option value="Teachers">Teachers</option>
                </select>
              </div>
              <div>
                <label htmlFor="dm-purpose" className="block text-xs font-semibold text-slate-700 mb-1">
                  AI Purpose
                </label>
                <input
                  id="dm-purpose"
                  type="text"
                  value={aiPurpose}
                  onChange={(e) => setAiPurpose(e.target.value)}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
                />
              </div>
            </div>
          )}

          <div>
            <label htmlFor="dm-pnote" className="block text-xs font-semibold text-slate-700 mb-1">
              Pricing / Access Note (optional)
            </label>
            <input
              id="dm-pnote"
              type="text"
              value={pricingNote}
              onChange={(e) => setPricingNote(e.target.value)}
              placeholder="e.g., Free audit; certificate is paid."
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-4 text-xs font-medium text-slate-700">
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={featured}
                onChange={(e) => setFeatured(e.target.checked)}
              />
              <span>Featured</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={requiresRegistration}
                onChange={(e) => setRequiresRegistration(e.target.checked)}
              />
              <span>Requires registration</span>
            </label>
            <label className="flex items-center gap-1.5 cursor-pointer">
              <input
                type="checkbox"
                checked={offlineFriendly}
                onChange={(e) => setOfflineFriendly(e.target.checked)}
              />
              <span>Offline friendly</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>{editingId ? 'Save Changes' : 'Add Link to Directory'}</span>
          </button>
        </form>

        {/* Directory List */}
        <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between gap-3">
            <h2 className="font-display font-bold text-base text-navy-900">
              All Directory Links ({items.length})
            </h2>
            {confirmRestore ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onRestoreDefaults();
                    setConfirmRestore(false);
                    setNotice('Restored default directory links.');
                  }}
                  className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm Reset
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestore(false)}
                  className="px-2 py-1 text-xs text-slate-600 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmRestore(true)}
                className="inline-flex items-center gap-1 text-xs font-medium text-slate-600 hover:text-navy-900 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Restore Defaults</span>
              </button>
            )}
          </div>

          <div className="divide-y divide-slate-200 max-h-[680px] overflow-y-auto">
            {items.map((item) => (
              <div
                key={item.id}
                className="p-4 flex items-start justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    {item.featured && (
                      <Star className="w-3.5 h-3.5 text-gold-600 fill-gold-400 shrink-0" aria-hidden="true" />
                    )}
                    {item.verificationStatus === 'unverified' && (
                      <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                    )}
                    {item.verificationStatus === 'flagged' && (
                      <Flag className="w-3.5 h-3.5 text-red-600 shrink-0" aria-hidden="true" />
                    )}
                    <p className="text-sm font-semibold text-navy-900 truncate">{item.name}</p>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5 truncate">
                    {item.section} · {item.pricing} · {item.url}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(item)}
                    title="Edit link"
                    className="w-8 h-8 rounded-md hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  {confirmDeleteId === item.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteItem(item.id);
                        setConfirmDeleteId(null);
                        setNotice(`Removed "${item.name}".`);
                      }}
                      className="px-2 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(item.id)}
                      title="Delete link"
                      className="w-8 h-8 rounded-md hover:bg-red-50 text-red-600 inline-flex items-center justify-center cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      )}
    </div>
  );
}
