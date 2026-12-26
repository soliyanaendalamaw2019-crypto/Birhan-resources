import { useEffect, useState } from 'react';
import { BookOpen } from 'lucide-react';
import { getCoverImageByTheme } from '../data/textbooks';
import { TextbookEntry } from '../types';
import { getStoredBlob } from '../utils/textbookStorage';

interface TextbookCoverProps {
  book: TextbookEntry;
  compact?: boolean;
}

export function TextbookCover({ book, compact = false }: TextbookCoverProps) {
  const [resolvedCover, setResolvedCover] = useState<string>(
    book.coverImageUrl || getCoverImageByTheme(book.coverTheme),
  );
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    let active = true;
    let objectUrl: string | null = null;
    setImgFailed(false);

    if (book.coverStorageKey) {
      getStoredBlob(book.coverStorageKey)
        .then((blob) => {
          if (!active) return;
          if (blob) {
            objectUrl = URL.createObjectURL(blob);
            setResolvedCover(objectUrl);
          } else {
            setResolvedCover(book.coverImageUrl || getCoverImageByTheme(book.coverTheme));
          }
        })
        .catch(() => {
          if (active) {
            setResolvedCover(book.coverImageUrl || getCoverImageByTheme(book.coverTheme));
          }
        });
    } else {
      setResolvedCover(book.coverImageUrl || getCoverImageByTheme(book.coverTheme));
    }

    return () => {
      active = false;
      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [book.coverImageUrl, book.coverStorageKey, book.coverTheme]);

  const hasCustomImage = Boolean(book.coverStorageKey || book.coverImageUrl);
  const isEarlyTheme = book.coverTheme === 'early' && !hasCustomImage;

  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden rounded-lg bg-navy-900 border border-slate-200/80">
      {!imgFailed ? (
        <img
          src={resolvedCover}
          alt={`${book.title} textbook cover`}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center transition-transform duration-300 ease-settle group-hover:scale-[1.03]"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-navy-800 via-navy-900 to-navy-950">
          <BookOpen className="w-10 h-10 text-gold-400" aria-hidden="true" />
        </div>
      )}

      {/* Editorial typographic overlay when using generated cover artwork */}
      {!hasCustomImage && (
        <div
          className={`absolute inset-0 flex flex-col justify-between p-4 ${
            isEarlyTheme
              ? 'bg-gradient-to-b from-navy-950/75 via-navy-900/25 to-navy-950/85'
              : 'bg-gradient-to-b from-navy-950/80 via-navy-900/45 to-navy-950/85'
          }`}
        >
          <div className="flex items-start justify-between gap-2">
            <span className="text-[11px] font-semibold tracking-wide text-gold-300">
              {book.grade}
            </span>
            <span className="text-[10px] font-medium text-slate-200/90">
              {book.language}
            </span>
          </div>

          <div>
            <p className="text-[11px] font-medium text-gold-300/95 truncate">
              {book.subject}
            </p>
            <p
              className={`mt-1 font-display font-bold text-white leading-tight ${
                compact ? 'text-sm line-clamp-3' : 'text-base sm:text-lg line-clamp-3'
              }`}
            >
              {book.title}
            </p>
            <p className="mt-2 pt-2 border-t border-white/20 text-[10px] text-slate-200/90 truncate">
              Birhan Resources Library
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
