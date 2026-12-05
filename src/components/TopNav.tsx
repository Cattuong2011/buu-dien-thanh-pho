import { useEffect } from 'react';
import { BookOpen, X, ArrowUpRight } from 'lucide-react';
import { CHAPTERS, ChapterMeta } from '../data/heritageData';

interface TopNavProps {
  activeChapter: number;
  scrollProgress: number;
  onNavigateChapter: (index: number) => void;
  isIndexOpen: boolean;
  onToggleIndex: (open: boolean) => void;
}

export function TopNav({
  activeChapter,
  scrollProgress,
  onNavigateChapter,
  isIndexOpen,
  onToggleIndex,
}: TopNavProps) {
  const navChapters = CHAPTERS.slice(1); // Chapters 02–06; Zone 1 wordmark navigates to Chapter 01

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isIndexOpen) {
        onToggleIndex(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isIndexOpen, onToggleIndex]);

  const handleNavClick = (chapterIndex: number) => {
    onNavigateChapter(chapterIndex);
    onToggleIndex(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 bg-[#F5EFE4]/92 backdrop-blur-md border-b border-[#D9CEBC]">
        <div className="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-8 px-6 lg:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#chuong-1"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick(1);
            }}
            className="font-serif text-lg font-semibold tracking-tight text-[#241B12] hover:text-[#8E5B20] transition-colors whitespace-nowrap shrink-0"
          >
            Bưu điện Sài Gòn
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Điều hướng chương"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5C4B3B]"
          >
            {navChapters.map((chapter) => {
              const isActive = activeChapter === chapter.index;
              return (
                <a
                  key={chapter.id}
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(chapter.index);
                  }}
                  aria-current={isActive ? 'step' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    isActive
                      ? 'text-[#8E5B20] font-semibold'
                      : 'text-[#5C4B3B] hover:text-[#241B12]'
                  }`}
                >
                  {chapter.shortTitle}
                  <span
                    className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#8E5B20] transition-transform duration-200 origin-left ${
                      isActive ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Single primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => onToggleIndex(!isIndexOpen)}
              aria-expanded={isIndexOpen}
              aria-controls="chapter-index-drawer"
              className="inline-flex items-center gap-2 border border-[#8E5B20]/40 bg-[#FAF6ED] px-4 py-2 text-xs font-semibold text-[#241B12] hover:border-[#8E5B20] hover:bg-[#8E5B20] hover:text-[#FAF6ED] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Mục lục</span>
            </button>
          </div>
        </div>

        {/* Continuous horizontal reading progress bar */}
        <div
          className="h-[2px] w-full bg-[#EAE1D0]"
          role="progressbar"
          aria-label="Tiến trình đọc chuyên khảo"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div
            className="h-full bg-[#8E5B20] transition-[width] duration-150 ease-out"
            style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
          />
        </div>
      </header>

      {/* Slide-over Chapter Index Drawer */}
      {isIndexOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <div
            className="fixed inset-0 bg-[#241B12]/35 backdrop-blur-[2px] transition-opacity"
            onClick={() => onToggleIndex(false)}
            aria-hidden="true"
          />
          <aside
            id="chapter-index-drawer"
            aria-label="Mục lục sáu chương di sản"
            className="relative z-10 flex h-full w-full max-w-md flex-col justify-between border-l border-[#D9CEBC] bg-[#FAF6ED] p-6 sm:p-8 shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-[#D9CEBC] pb-5">
                <div>
                  <p className="text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
                    Chuyên khảo Di sản
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-semibold text-[#241B12]">
                    Mục lục 06 Chương
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleIndex(false)}
                  aria-label="Đóng mục lục"
                  className="inline-flex h-10 w-10 items-center justify-center border border-[#D9CEBC] text-[#5C4B3B] hover:border-[#8E5B20] hover:text-[#241B12] transition-colors cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-5 flex items-center justify-between text-xs text-[#5C4B3B]">
                <span>Tiến trình đọc hiện tại</span>
                <span className="font-mono tabular-nums font-medium text-[#8E5B20]">
                  Chương 0{activeChapter} / 06 · {Math.round(scrollProgress)}%
                </span>
              </div>

              <ol className="mt-6 divide-y divide-[#D9CEBC] border-t border-b border-[#D9CEBC]">
                {CHAPTERS.map((chapter: ChapterMeta) => {
                  const isActive = activeChapter === chapter.index;
                  return (
                    <li key={chapter.id}>
                      <button
                        type="button"
                        onClick={() => handleNavClick(chapter.index)}
                        className={`group flex w-full items-start justify-between gap-4 py-4 text-left transition-colors cursor-pointer ${
                          isActive ? 'text-[#8E5B20]' : 'text-[#241B12] hover:text-[#8E5B20]'
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span className="font-mono text-xs font-medium tabular-nums text-[#8E5B20]">
                            {chapter.number}
                          </span>
                          <div>
                            <p className="font-serif text-lg font-medium leading-snug">
                              {chapter.shortTitle} — {chapter.title}
                            </p>
                            <p className="mt-1 text-xs leading-relaxed text-[#5C4B3B]">
                              {chapter.subtitle}
                            </p>
                          </div>
                        </div>
                        <ArrowUpRight
                          className={`mt-1 h-4 w-4 shrink-0 transition-transform duration-150 ${
                            isActive
                              ? 'text-[#8E5B20] translate-x-0.5 -translate-y-0.5'
                              : 'text-[#826E5A] group-hover:translate-x-0.5 group-hover:-translate-y-0.5'
                          }`}
                        />
                      </button>
                    </li>
                  );
                })}
              </ol>
            </div>

            <div className="mt-8 border-t border-[#D9CEBC] pt-5 text-xs leading-relaxed text-[#5C4B3B]">
              <p className="font-semibold text-[#241B12]">Phím tắt điều hướng slide</p>
              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5">
                <span>
                  <kbd className="border border-[#D9CEBC] bg-[#F5EFE4] px-1.5 py-0.5 font-mono text-[11px] text-[#241B12]">
                    PageDown
                  </kbd>{' '}
                  Chương tiếp
                </span>
                <span>
                  <kbd className="border border-[#D9CEBC] bg-[#F5EFE4] px-1.5 py-0.5 font-mono text-[11px] text-[#241B12]">
                    PageUp
                  </kbd>{' '}
                  Chương trước
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
