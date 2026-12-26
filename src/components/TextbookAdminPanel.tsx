import { ChangeEvent, FormEvent, useState } from 'react';
import {
  Check,
  Download,
  FileUp,
  ImagePlus,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  ALL_TEXTBOOK_LANGUAGES,
  ALL_TEXTBOOK_SUBJECTS,
  GRADE_ORDER,
  getGradeBand,
} from '../data/textbooks';
import {
  TextbookCoverTheme,
  TextbookEntry,
  TextbookGrade,
  TextbookLanguage,
  TextbookResourceKind,
  TextbookSubject,
} from '../types';
import {
  deleteStoredBlob,
  formatFileSize,
  isSafeHttpUrl,
  saveStoredBlob,
} from '../utils/textbookStorage';

interface TextbookAdminPanelProps {
  textbooks: TextbookEntry[];
  onSaveBook: (entry: TextbookEntry, isEdit: boolean) => void;
  onDeleteBook: (entry: TextbookEntry) => void;
  onRestoreDefaults: () => void;
  onClose: () => void;
}

export function TextbookAdminPanel({
  textbooks,
  onSaveBook,
  onDeleteBook,
  onRestoreDefaults,
  onClose,
}: TextbookAdminPanelProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [grade, setGrade] = useState<TextbookGrade>('Grade 9');
  const [subject, setSubject] = useState<TextbookSubject>('Mathematics');
  const [language, setLanguage] = useState<TextbookLanguage>('English');
  const [resourceKind, setResourceKind] = useState<TextbookResourceKind>('direct-pdf');
  const [sourceName, setSourceName] = useState('');
  const [downloadUrl, setDownloadUrl] = useState('');
  const [fileSizeLabel, setFileSizeLabel] = useState('');
  const [coverTheme, setCoverTheme] = useState<TextbookCoverTheme>('stem');
  const [coverImageUrl, setCoverImageUrl] = useState('');
  const [previewAvailable, setPreviewAvailable] = useState(true);
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [coverFile, setCoverFile] = useState<File | null>(null);
  const [existingPdfKey, setExistingPdfKey] = useState<string | undefined>(undefined);
  const [existingPdfName, setExistingPdfName] = useState<string | undefined>(undefined);
  const [existingCoverKey, setExistingCoverKey] = useState<string | undefined>(undefined);

  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmRestore, setConfirmRestore] = useState(false);

  const resetForm = () => {
    setEditingId(null);
    setTitle('');
    setDescription('');
    setGrade('Grade 9');
    setSubject('Mathematics');
    setLanguage('English');
    setResourceKind('direct-pdf');
    setSourceName('');
    setDownloadUrl('');
    setFileSizeLabel('');
    setCoverTheme('stem');
    setCoverImageUrl('');
    setPreviewAvailable(true);
    setPdfFile(null);
    setCoverFile(null);
    setExistingPdfKey(undefined);
    setExistingPdfName(undefined);
    setExistingCoverKey(undefined);
    setFormError(null);
  };

  const startEdit = (book: TextbookEntry) => {
    setEditingId(book.id);
    setTitle(book.title);
    setDescription(book.description);
    setGrade(book.grade);
    setSubject(book.subject);
    setLanguage(book.language);
    setResourceKind(book.resourceKind);
    setSourceName(book.sourceName);
    setDownloadUrl(book.downloadUrl);
    setFileSizeLabel(book.fileSizeLabel ?? '');
    setCoverTheme(book.coverTheme);
    setCoverImageUrl(book.coverImageUrl ?? '');
    setPreviewAvailable(book.previewAvailable);
    setPdfFile(null);
    setCoverFile(null);
    setExistingPdfKey(book.pdfStorageKey);
    setExistingPdfName(book.pdfFileName);
    setExistingCoverKey(book.coverStorageKey);
    setFormError(null);
    setStatusMessage(null);
  };

  const handlePdfChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setFormError('Please select a valid PDF (.pdf) file.');
      return;
    }
    setFormError(null);
    setPdfFile(file);
    setResourceKind('uploaded-pdf');
    setFileSizeLabel(formatFileSize(file.size));
    setPreviewAvailable(true);
    if (!sourceName.trim()) {
      setSourceName('Local Upload');
    }
  };

  const handleCoverChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setFormError('Please select a valid image file for the cover.');
      return;
    }
    setFormError(null);
    setCoverFile(file);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setStatusMessage(null);

    if (!title.trim()) {
      setFormError('Please enter a textbook title.');
      return;
    }
    if (!description.trim()) {
      setFormError('Please enter a short description.');
      return;
    }

    if (resourceKind === 'uploaded-pdf') {
      if (!pdfFile && !existingPdfKey) {
        setFormError('Please upload a PDF file or switch to an external link.');
        return;
      }
    } else {
      if (!isSafeHttpUrl(downloadUrl)) {
        setFormError('Please enter a valid https:// or http:// URL.');
        return;
      }
    }

    if (coverImageUrl.trim() && !isSafeHttpUrl(coverImageUrl)) {
      setFormError('Cover image URL must start with https:// or http://.');
      return;
    }

    setSubmitting(true);
    try {
      const id = editingId || `tb-custom-${Date.now()}`;
      let pdfStorageKey = existingPdfKey;
      let pdfFileName = existingPdfName;
      let computedSize = fileSizeLabel.trim() || undefined;

      if (resourceKind === 'uploaded-pdf' && pdfFile) {
        if (existingPdfKey && existingPdfKey !== `pdf-${id}`) {
          await deleteStoredBlob(existingPdfKey);
        }
        pdfStorageKey = `pdf-${id}-${Date.now()}`;
        pdfFileName = pdfFile.name;
        computedSize = formatFileSize(pdfFile.size);
        await saveStoredBlob(pdfStorageKey, pdfFile);
      } else if (resourceKind !== 'uploaded-pdf') {
        pdfStorageKey = undefined;
        pdfFileName = undefined;
      }

      let coverStorageKey = existingCoverKey;
      if (coverFile) {
        if (existingCoverKey) {
          await deleteStoredBlob(existingCoverKey);
        }
        coverStorageKey = `cover-${id}-${Date.now()}`;
        await saveStoredBlob(coverStorageKey, coverFile);
      }

      const entry: TextbookEntry = {
        id,
        title: title.trim(),
        description: description.trim(),
        grade,
        gradeBand: getGradeBand(grade),
        subject,
        language,
        resourceKind,
        downloadUrl: resourceKind === 'uploaded-pdf' ? '' : downloadUrl.trim(),
        pdfStorageKey,
        pdfFileName,
        previewAvailable:
          resourceKind === 'source-portal' ? false : previewAvailable,
        fileSizeLabel: computedSize,
        sourceName: sourceName.trim() || (resourceKind === 'uploaded-pdf' ? 'Uploaded PDF' : 'Official Source'),
        coverImageUrl: coverFile ? undefined : coverImageUrl.trim() || undefined,
        coverStorageKey,
        coverTheme,
        dateAdded: new Date().toISOString().slice(0, 10),
        isCustom: true,
      };

      onSaveBook(entry, Boolean(editingId));
      setStatusMessage(
        editingId
          ? `Updated "${entry.title}" successfully.`
          : `Added "${entry.title}" to the library.`,
      );
      resetForm();
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Could not save textbook. Please try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleExportJson = () => {
    const exportPayload = textbooks.map(({ coverStorageKey: _cs, pdfStorageKey: _ps, ...rest }) => rest);
    const blob = new Blob([JSON.stringify(exportPayload, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'birhan-textbooks-catalog.json';
    a.click();
    URL.revokeObjectURL(url);
    setStatusMessage('Exported textbook catalog JSON.');
  };

  return (
    <div className="mt-8 rounded-xl border border-navy-900/20 bg-white overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 bg-navy-900 text-white flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="font-display font-bold text-lg">Textbook Library Manager</h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Changes and uploaded PDF files are saved locally in this browser. Export JSON anytime to update the permanent site catalog.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-semibold transition-colors cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Export JSON</span>
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close library manager"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg hover:bg-navy-800 text-slate-200 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="p-6 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-6 space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-display font-bold text-base text-navy-900">
              {editingId ? 'Edit Textbook Entry' : 'Add New Textbook'}
            </h4>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-xs font-semibold text-slate-600 hover:text-navy-900 cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          {formError && (
            <div className="p-3 rounded-lg bg-red-50 border border-red-200 text-xs font-medium text-red-800">
              {formError}
            </div>
          )}

          {statusMessage && (
            <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200 text-xs font-medium text-emerald-800 flex items-center gap-2">
              <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{statusMessage}</span>
            </div>
          )}

          <div>
            <label htmlFor="admin-tb-title" className="block text-xs font-semibold text-slate-700 mb-1">
              Textbook Title
            </label>
            <input
              id="admin-tb-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Grade 12 Physics Student Textbook"
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>

          <div>
            <label htmlFor="admin-tb-desc" className="block text-xs font-semibold text-slate-700 mb-1">
              Description
            </label>
            <textarea
              id="admin-tb-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Brief overview of units or curriculum edition..."
              className="w-full p-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label htmlFor="admin-tb-grade" className="block text-xs font-semibold text-slate-700 mb-1">
                Grade
              </label>
              <select
                id="admin-tb-grade"
                value={grade}
                onChange={(e) => setGrade(e.target.value as TextbookGrade)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {GRADE_ORDER.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="admin-tb-subject" className="block text-xs font-semibold text-slate-700 mb-1">
                Subject
              </label>
              <select
                id="admin-tb-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value as TextbookSubject)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {ALL_TEXTBOOK_SUBJECTS.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="admin-tb-lang" className="block text-xs font-semibold text-slate-700 mb-1">
                Language
              </label>
              <select
                id="admin-tb-lang"
                value={language}
                onChange={(e) => setLanguage(e.target.value as TextbookLanguage)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                {ALL_TEXTBOOK_LANGUAGES.map((l) => (
                  <option key={l} value={l}>
                    {l}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Resource source mode */}
          <div>
            <span className="block text-xs font-semibold text-slate-700 mb-1.5">
              PDF Source Type
            </span>
            <div className="inline-flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg">
              {(
                [
                  { key: 'direct-pdf', label: 'External PDF URL' },
                  { key: 'source-portal', label: 'Official Source Page' },
                  { key: 'uploaded-pdf', label: 'Upload PDF File' },
                ] as { key: TextbookResourceKind; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setResourceKind(opt.key)}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                    resourceKind === opt.key
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-600 hover:text-navy-900'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {resourceKind === 'uploaded-pdf' ? (
            <div className="p-4 rounded-lg border border-dashed border-slate-300 bg-slate-50">
              <label
                htmlFor="admin-tb-pdf-upload"
                className="flex flex-col items-center justify-center gap-1.5 text-center cursor-pointer"
              >
                <FileUp className="w-6 h-6 text-navy-700" aria-hidden="true" />
                <span className="text-xs font-semibold text-navy-900">
                  {pdfFile
                    ? `Selected: ${pdfFile.name} (${formatFileSize(pdfFile.size)})`
                    : existingPdfName
                      ? `Stored: ${existingPdfName} (click to replace)`
                      : 'Click to select a PDF file from your device'}
                </span>
                <span className="text-[11px] text-slate-500">
                  Stored locally in your browser with preview & download support
                </span>
                <input
                  id="admin-tb-pdf-upload"
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handlePdfChange}
                  className="sr-only"
                />
              </label>
            </div>
          ) : (
            <div>
              <label htmlFor="admin-tb-url" className="block text-xs font-semibold text-slate-700 mb-1">
                {resourceKind === 'direct-pdf' ? 'Verified External PDF URL' : 'Official Source Page URL'}
              </label>
              <input
                id="admin-tb-url"
                type="url"
                value={downloadUrl}
                onChange={(e) => setDownloadUrl(e.target.value)}
                placeholder="https://lib.moe.gov.et/..."
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="admin-tb-source" className="block text-xs font-semibold text-slate-700 mb-1">
                Source Name
              </label>
              <input
                id="admin-tb-source"
                type="text"
                value={sourceName}
                onChange={(e) => setSourceName(e.target.value)}
                placeholder="e.g., MoE Digital Library"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              />
            </div>

            <div>
              <label htmlFor="admin-tb-size" className="block text-xs font-semibold text-slate-700 mb-1">
                File Size (optional)
              </label>
              <input
                id="admin-tb-size"
                type="text"
                value={fileSizeLabel}
                onChange={(e) => setFileSizeLabel(e.target.value)}
                placeholder="e.g., 14.2 MB"
                className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-end">
            <div>
              <label htmlFor="admin-tb-theme" className="block text-xs font-semibold text-slate-700 mb-1">
                Default Cover Theme
              </label>
              <select
                id="admin-tb-theme"
                value={coverTheme}
                onChange={(e) => setCoverTheme(e.target.value as TextbookCoverTheme)}
                className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
              >
                <option value="stem">STEM (Navy & Gold Grid)</option>
                <option value="humanities">Humanities (Topographic)</option>
                <option value="early">Early Learning (Birhan Sun)</option>
              </select>
            </div>

            <label
              htmlFor="admin-tb-cover-upload"
              className="h-10 px-3 rounded-lg border border-slate-300 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-navy-900 inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              <ImagePlus className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="truncate">
                {coverFile ? coverFile.name : 'Upload Cover Image'}
              </span>
              <input
                id="admin-tb-cover-upload"
                type="file"
                accept="image/*"
                onChange={handleCoverChange}
                className="sr-only"
              />
            </label>
          </div>

          <div>
            <label htmlFor="admin-tb-cover-url" className="block text-xs font-semibold text-slate-700 mb-1">
              Or Cover Image URL (optional)
            </label>
            <input
              id="admin-tb-cover-url"
              type="url"
              value={coverImageUrl}
              onChange={(e) => setCoverImageUrl(e.target.value)}
              placeholder="https://..."
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            />
          </div>

          {resourceKind !== 'source-portal' && (
            <label className="flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
              <input
                type="checkbox"
                checked={previewAvailable}
                onChange={(e) => setPreviewAvailable(e.target.checked)}
                className="rounded border-slate-300 text-navy-900 focus:ring-gold-500"
              />
              <span>Enable in-page PDF preview button</span>
            </label>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>
              {submitting
                ? 'Saving...'
                : editingId
                  ? 'Save Changes'
                  : 'Add Textbook to Library'}
            </span>
          </button>
        </form>

        {/* Existing Entries Management List */}
        <div className="lg:col-span-6 flex flex-col">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h4 className="font-display font-bold text-base text-navy-900">
              Catalog Entries ({textbooks.length})
            </h4>
            {confirmRestore ? (
              <div className="flex items-center gap-2">
                <span className="text-xs text-slate-600">Reset all?</span>
                <button
                  type="button"
                  onClick={() => {
                    onRestoreDefaults();
                    setConfirmRestore(false);
                    setStatusMessage('Restored default textbook catalog.');
                  }}
                  className="px-2.5 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                >
                  Confirm
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmRestore(false)}
                  className="px-2 py-1 text-xs font-medium text-slate-600 cursor-pointer"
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

          <div className="border border-slate-200 rounded-lg divide-y divide-slate-200 max-h-[520px] overflow-y-auto">
            {textbooks.map((book) => (
              <div
                key={book.id}
                className="p-3.5 flex items-start justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-navy-900 truncate">{book.title}</p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {book.grade} <span aria-hidden="true">·</span> {book.subject}{' '}
                    <span aria-hidden="true">·</span> {book.language}
                    {book.isCustom ? ' · Custom' : ''}
                  </p>
                </div>

                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => startEdit(book)}
                    title="Edit textbook"
                    className="w-8 h-8 rounded-md hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center cursor-pointer"
                  >
                    <Pencil className="w-4 h-4" />
                  </button>
                  {confirmDeleteId === book.id ? (
                    <button
                      type="button"
                      onClick={() => {
                        onDeleteBook(book);
                        setConfirmDeleteId(null);
                        setStatusMessage(`Removed "${book.title}".`);
                      }}
                      className="px-2 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                    >
                      Delete
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteId(book.id)}
                      title="Delete textbook"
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
    </div>
  );
}
