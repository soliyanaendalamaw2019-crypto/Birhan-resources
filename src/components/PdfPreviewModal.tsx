import { useEffect, useState } from 'react';
import { Download, ExternalLink, Loader2, X } from 'lucide-react';
import { TextbookEntry } from '../types';

interface PdfPreviewModalProps {
  book: TextbookEntry;
  previewUrl: string | null;
  loading: boolean;
  error: string | null;
  onClose: () => void;
  onDownload: () => void;
}

export function PdfPreviewModal({
  book,
  previewUrl,
  loading,
  error,
  onClose,
  onDownload,
}: PdfPreviewModalProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  useEffect(() => {
    setIframeLoaded(false);
  }, [previewUrl]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-navy-950/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdf-preview-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-5xl h-[85vh] bg-white rounded-xl overflow-hidden flex flex-col border border-slate-200 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="px-5 py-4 bg-navy-900 text-white flex items-center justify-between gap-4 border-b border-navy-800">
          <div className="min-w-0">
            <h2 id="pdf-preview-title" className="font-display font-bold text-base sm:text-lg truncate">
              {book.title}
            </h2>
            <p className="text-xs text-slate-300 truncate">
              {book.grade} <span aria-hidden="true">·</span> {book.subject}{' '}
              <span aria-hidden="true">·</span> {book.language}
              {book.fileSizeLabel ? ` · ${book.fileSizeLabel}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onDownload}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span className="hidden sm:inline">Download PDF</span>
            </button>

            {book.resourceKind !== 'uploaded-pdf' && book.downloadUrl && (
              <a
                href={book.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-navy-800 hover:bg-navy-700 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                <span className="hidden sm:inline">Open Tab</span>
              </a>
            )}

            <button
              type="button"
              onClick={onClose}
              aria-label="Close preview"
              className="w-9 h-9 rounded-lg hover:bg-navy-800 text-slate-200 hover:text-white inline-flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="relative flex-1 bg-slate-100 flex items-center justify-center">
          {(loading || (previewUrl && !error && !iframeLoaded)) && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-100/95 z-10 text-slate-700">
              <Loader2 className="w-7 h-7 animate-spin text-navy-900 mb-2" aria-hidden="true" />
              <p className="text-sm font-medium">Loading PDF preview...</p>
            </div>
          )}

          {error ? (
            <div className="max-w-md p-6 text-center bg-white rounded-xl border border-slate-200 mx-4">
              <p className="font-display font-bold text-lg text-navy-900">
                Preview Unavailable
              </p>
              <p className="mt-2 text-sm text-slate-600">{error}</p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={onDownload}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-navy-900 hover:bg-navy-800 text-white text-sm font-semibold cursor-pointer"
                >
                  <Download className="w-4 h-4" aria-hidden="true" />
                  <span>Download PDF</span>
                </button>
                {book.downloadUrl && (
                  <a
                    href={book.downloadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gold-400 hover:bg-gold-300 text-navy-950 text-sm font-bold"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    <span>Open in New Tab</span>
                  </a>
                )}
              </div>
            </div>
          ) : previewUrl ? (
            <iframe
              src={previewUrl}
              title={`PDF Preview: ${book.title}`}
              onLoad={() => setIframeLoaded(true)}
              className="w-full h-full border-0"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
