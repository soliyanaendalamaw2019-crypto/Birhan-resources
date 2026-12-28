import { FormEvent, useState } from 'react';
import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Download,
  Pencil,
  Plus,
  RotateCcw,
  Trash2,
  X,
} from 'lucide-react';
import {
  ADDIS_SUB_CITIES,
  buildSchoolMapsUrl,
  createSchoolSlug,
  SCHOOL_LEVEL_OPTIONS,
  SCHOOL_TYPE_OPTIONS,
} from '../data/schools';
import {
  AddisSubCity,
  SchoolApprovalStatus,
  SchoolEntry,
  SchoolLevel,
  SchoolType,
  SchoolVerificationStatus,
} from '../types';
import { isSafeHttpUrl } from '../utils/textbookStorage';

interface SchoolManagerTabProps {
  schools: SchoolEntry[];
  onSaveSchool: (entry: SchoolEntry, isEdit: boolean) => void;
  onDeleteSchool: (id: string) => void;
  onRestoreSchools: () => void;
}

export function SchoolManagerTab({
  schools,
  onSaveSchool,
  onDeleteSchool,
  onRestoreSchools,
}: SchoolManagerTabProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [name, setName] = useState('');
  const [schoolType, setSchoolType] = useState<SchoolType>('Private');
  const [levels, setLevels] = useState<SchoolLevel[]>(['Primary']);
  const [subCity, setSubCity] = useState<AddisSubCity>('Bole');
  const [woreda, setWoreda] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [socialUrl, setSocialUrl] = useState('');
  const [logoUrl, setLogoUrl] = useState('');
  const [description, setDescription] = useState('');
  const [verificationStatus, setVerificationStatus] =
    useState<SchoolVerificationStatus>('unverified');
  const [approvalStatus, setApprovalStatus] = useState<SchoolApprovalStatus>('approved');

  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [confirmRestore, setConfirmRestore] = useState(false);

  const pendingCount = schools.filter((s) => s.approvalStatus === 'pending').length;

  const toggleLevel = (lvl: SchoolLevel) => {
    setLevels((prev) =>
      prev.includes(lvl) ? prev.filter((l) => l !== lvl) : [...prev, lvl],
    );
  };

  const resetForm = () => {
    setEditingId(null);
    setName('');
    setSchoolType('Private');
    setLevels(['Primary']);
    setSubCity('Bole');
    setWoreda('');
    setAddress('');
    setPhone('');
    setEmail('');
    setWebsite('');
    setSocialUrl('');
    setLogoUrl('');
    setDescription('');
    setVerificationStatus('unverified');
    setApprovalStatus('approved');
    setError(null);
  };

  const startEdit = (school: SchoolEntry) => {
    setEditingId(school.id);
    setName(school.name);
    setSchoolType(school.schoolType);
    setLevels(school.levels);
    setSubCity(school.subCity);
    setWoreda(school.woreda ?? '');
    setAddress(school.address);
    setPhone(school.phone ?? '');
    setEmail(school.email ?? '');
    setWebsite(school.website ?? '');
    setSocialUrl(school.socialUrl ?? '');
    setLogoUrl(school.logoUrl ?? '');
    setDescription(school.description);
    setVerificationStatus(school.verificationStatus);
    setApprovalStatus(school.approvalStatus);
    setError(null);
    setNotice(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setNotice(null);

    if (!name.trim()) {
      setError('School name is required.');
      return;
    }
    if (!address.trim()) {
      setError('Physical address or area is required.');
      return;
    }
    if (levels.length === 0) {
      setError('Select at least one educational level.');
      return;
    }
    if (website.trim() && !isSafeHttpUrl(website)) {
      setError('Website URL must start with https:// or http://.');
      return;
    }
    if (socialUrl.trim() && !isSafeHttpUrl(socialUrl)) {
      setError('Social / Telegram URL must start with https:// or http://.');
      return;
    }
    if (logoUrl.trim() && !isSafeHttpUrl(logoUrl)) {
      setError('Logo URL must start with https:// or http://.');
      return;
    }
    if (!description.trim()) {
      setError('Short school description is required.');
      return;
    }

    const existing = editingId ? schools.find((s) => s.id === editingId) : null;
    const baseSlug = createSchoolSlug(name.trim());
    const slug =
      existing?.slug ??
      (schools.some((s) => s.slug === baseSlug)
        ? `${baseSlug}-${Date.now().toString().slice(-4)}`
        : baseSlug);

    const entry: SchoolEntry = {
      id: editingId || `custom-school-${Date.now()}`,
      slug,
      name: name.trim(),
      schoolType,
      levels,
      subCity,
      woreda: woreda.trim() || undefined,
      address: address.trim(),
      phone: phone.trim() || undefined,
      email: email.trim() || undefined,
      website: website.trim() || undefined,
      socialUrl: socialUrl.trim() || undefined,
      logoUrl: logoUrl.trim() || undefined,
      mapsUrl: buildSchoolMapsUrl(name.trim(), subCity),
      description: description.trim(),
      verificationStatus,
      approvalStatus,
      dateAdded: existing?.dateAdded ?? new Date().toISOString().slice(0, 10),
      isCustom: true,
    };

    onSaveSchool(entry, Boolean(editingId));
    setNotice(editingId ? `Updated "${entry.name}".` : `Added "${entry.name}".`);
    resetForm();
  };

  const handleQuickUpdate = (
    school: SchoolEntry,
    patch: Partial<Pick<SchoolEntry, 'approvalStatus' | 'verificationStatus'>>,
    msg: string,
  ) => {
    onSaveSchool({ ...school, ...patch, isCustom: true }, true);
    setNotice(msg);
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(schools, null, 2)], {
      type: 'application/json',
    });
    const dlUrl = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = dlUrl;
    a.download = 'addis-ababa-schools.json';
    a.click();
    URL.revokeObjectURL(dlUrl);
    setNotice('Exported schools JSON file.');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 p-6 rounded-xl bg-white border border-slate-200 space-y-4"
      >
        <div className="flex items-center justify-between">
          <h2 className="font-display font-bold text-lg text-navy-900">
            {editingId ? 'Edit School Listing' : 'Add School Listing'}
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
          <label htmlFor="sm-name" className="block text-xs font-semibold text-slate-700 mb-1">
            School Name *
          </label>
          <input
            id="sm-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="sm-type" className="block text-xs font-semibold text-slate-700 mb-1">
              School Type
            </label>
            <select
              id="sm-type"
              value={schoolType}
              onChange={(e) => setSchoolType(e.target.value as SchoolType)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              {SCHOOL_TYPE_OPTIONS.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="sm-subcity" className="block text-xs font-semibold text-slate-700 mb-1">
              Sub-City
            </label>
            <select
              id="sm-subcity"
              value={subCity}
              onChange={(e) => setSubCity(e.target.value as AddisSubCity)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              {ADDIS_SUB_CITIES.map((sc) => (
                <option key={sc} value={sc}>
                  {sc}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="sm-woreda" className="block text-xs font-semibold text-slate-700 mb-1">
              Woreda (optional)
            </label>
            <input
              id="sm-woreda"
              type="text"
              value={woreda}
              onChange={(e) => setWoreda(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label htmlFor="sm-phone" className="block text-xs font-semibold text-slate-700 mb-1">
              Phone (optional)
            </label>
            <input
              id="sm-phone"
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sm-address" className="block text-xs font-semibold text-slate-700 mb-1">
            Physical Address *
          </label>
          <input
            id="sm-address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div>
          <span className="block text-xs font-semibold text-slate-700 mb-1.5">
            Educational Levels
          </span>
          <div className="flex flex-wrap gap-1.5">
            {SCHOOL_LEVEL_OPTIONS.map((lvl) => {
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

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="sm-email" className="block text-xs font-semibold text-slate-700 mb-1">
              Email (optional)
            </label>
            <input
              id="sm-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label htmlFor="sm-website" className="block text-xs font-semibold text-slate-700 mb-1">
              Official Website (optional)
            </label>
            <input
              id="sm-website"
              type="url"
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="https://..."
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="sm-social" className="block text-xs font-semibold text-slate-700 mb-1">
              Telegram / Social (optional)
            </label>
            <input
              id="sm-social"
              type="url"
              value={socialUrl}
              onChange={(e) => setSocialUrl(e.target.value)}
              placeholder="https://..."
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>
          <div>
            <label htmlFor="sm-logo" className="block text-xs font-semibold text-slate-700 mb-1">
              Logo URL (optional)
            </label>
            <input
              id="sm-logo"
              type="url"
              value={logoUrl}
              onChange={(e) => setLogoUrl(e.target.value)}
              placeholder="https://..."
              className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm"
            />
          </div>
        </div>

        <div>
          <label htmlFor="sm-desc" className="block text-xs font-semibold text-slate-700 mb-1">
            Short Description *
          </label>
          <textarea
            id="sm-desc"
            rows={2}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-3 rounded-lg border border-slate-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label htmlFor="sm-verif" className="block text-xs font-semibold text-slate-700 mb-1">
              Verification Status
            </label>
            <select
              id="sm-verif"
              value={verificationStatus}
              onChange={(e) => setVerificationStatus(e.target.value as SchoolVerificationStatus)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              <option value="verified">Verified</option>
              <option value="unverified">Unverified</option>
            </select>
          </div>
          <div>
            <label htmlFor="sm-approval" className="block text-xs font-semibold text-slate-700 mb-1">
              Approval Status
            </label>
            <select
              id="sm-approval"
              value={approvalStatus}
              onChange={(e) => setApprovalStatus(e.target.value as SchoolApprovalStatus)}
              className="w-full h-10 px-2.5 rounded-lg border border-slate-300 text-sm bg-white"
            >
              <option value="approved">Approved (Published)</option>
              <option value="pending">Pending Review</option>
              <option value="rejected">Rejected (Hidden)</option>
            </select>
          </div>
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
        >
          <Plus className="w-4 h-4" aria-hidden="true" />
          <span>{editingId ? 'Save School Changes' : 'Add School'}</span>
        </button>
      </form>

      {/* School List & Moderation Queue */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="font-display font-bold text-base text-navy-900">
              All Schools ({schools.length})
              {pendingCount > 0 ? ` · ${pendingCount} pending review` : ''}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900 hover:text-gold-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Export JSON</span>
            </button>

            {confirmRestore ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onRestoreSchools();
                    setConfirmRestore(false);
                    setNotice('Restored default Addis Ababa schools.');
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
        </div>

        <div className="divide-y divide-slate-200 max-h-[720px] overflow-y-auto">
          {schools.map((school) => (
            <div
              key={school.id}
              className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  {school.verificationStatus === 'verified' ? (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700 shrink-0" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="w-3.5 h-3.5 text-amber-600 shrink-0" aria-hidden="true" />
                  )}
                  <p className="text-sm font-semibold text-navy-900 truncate">{school.name}</p>
                </div>
                <p className="text-xs text-slate-500 mt-0.5 truncate">
                  {school.schoolType} · {school.subCity} ·{' '}
                  <span
                    className={
                      school.approvalStatus === 'pending'
                        ? 'text-amber-700 font-semibold'
                        : school.approvalStatus === 'rejected'
                          ? 'text-red-700 font-semibold'
                          : 'text-emerald-700 font-medium'
                    }
                  >
                    {school.approvalStatus}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                {school.approvalStatus === 'pending' && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        handleQuickUpdate(
                          school,
                          { approvalStatus: 'approved' },
                          `Approved "${school.name}".`,
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Check className="w-3 h-3" aria-hidden="true" />
                      <span>Approve</span>
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleQuickUpdate(
                          school,
                          { approvalStatus: 'rejected' },
                          `Rejected "${school.name}".`,
                        )
                      }
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold cursor-pointer"
                    >
                      <X className="w-3 h-3" aria-hidden="true" />
                      <span>Reject</span>
                    </button>
                  </>
                )}
                <button
                  type="button"
                  onClick={() =>
                    handleQuickUpdate(
                      school,
                      {
                        verificationStatus:
                          school.verificationStatus === 'verified' ? 'unverified' : 'verified',
                      },
                      school.verificationStatus === 'verified'
                        ? `Marked "${school.name}" as unverified.`
                        : `Marked "${school.name}" as verified.`,
                    )
                  }
                  className="px-2 py-1 rounded border border-slate-300 hover:bg-slate-100 text-xs font-medium text-slate-700 cursor-pointer"
                >
                  {school.verificationStatus === 'verified' ? 'Unverify' : 'Verify'}
                </button>
                <button
                  type="button"
                  onClick={() => startEdit(school)}
                  title="Edit school"
                  className="w-8 h-8 rounded-md hover:bg-slate-200 text-slate-700 inline-flex items-center justify-center cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                </button>
                {confirmDeleteId === school.id ? (
                  <button
                    type="button"
                    onClick={() => {
                      onDeleteSchool(school.id);
                      setConfirmDeleteId(null);
                      setNotice(`Removed "${school.name}".`);
                    }}
                    className="px-2 py-1 rounded bg-red-600 text-white text-xs font-semibold cursor-pointer"
                  >
                    Delete
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setConfirmDeleteId(school.id)}
                    title="Delete school"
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
  );
}
