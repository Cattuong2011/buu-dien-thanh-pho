import { ChevronUp, ChevronDown } from 'lucide-react';
import { CHAPTERS } from '../data/heritageData';

interface ReadingProgressRailProps {
  activeChapter: number;
  scrollProgress: number;
  onNavigateChapter: (index: number) => void;
}

export function ReadingProgressRail({
  activeChapter,
  scrollProgress,
  onNavigateChapter,
}: ReadingProgressRailProps) {
  const canGoPrev = activeChapter > 1;
  const canGoNext = activeChapter < CHAPTERS.length;

  return (
    <>
      {/* Desktop right-side vertical reading progress & chapter index rail */}
      <aside
        aria-label="Thanh chỉ mục tiến trình đọc"
        className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 xl:flex flex-col items-end gap-5"
      >
        <div className="border border-[#D9CEBC] bg-[#FAF6ED]/92 backdrop-blur-sm px-3.5 py-4 shadow-sm">
          <div className="mb-3 flex items-center justify-end gap-2 border-b border-[#D9CEBC] pb-2">
            <span className="font-mono text-[11px] font-medium tabular-nums text-[#8E5B20]">
              0{activeChapter}/06
            </span>
            <span className="text-[11px] text-[#826E5A]">·</span>
            <span className="font-mono text-[11px] tabular-nums text-[#5C4B3B]">
              {Math.round(scrollProgress)}%
            </span>
          </div>

          <nav aria-label="Danh sách chương">
            <ul className="relative space-y-2.5">
              {CHAPTERS.map((chapter) => {
                const isActive = chapter.index === activeChapter;
                const isPassed = chapter.index < activeChapter;

                return (
                  <li key={chapter.id}>
                    <button
                      type="button"
                      onClick={() => onNavigateChapter(chapter.index)}
                      aria-current={isActive ? 'step' : undefined}
                      className="group flex w-full items-center justify-end gap-3 text-right cursor-pointer"
                    >
                      <span
                        className={`text-xs transition-colors duration-150 whitespace-nowrap ${
                          isActive
                            ? 'font-semibold text-[#8E5B20]'
                            : isPassed
                              ? 'text-[#5C4B3B] group-hover:text-[#241B12]'
                              : 'text-[#826E5A] group-hover:text-[#241B12]'
                        }`}
                      >
                        {chapter.shortTitle}
                      </span>
                      <span
                        className={`font-mono text-[11px] tabular-nums transition-colors ${
                          isActive
                            ? 'font-semibold text-[#8E5B20]'
                            : 'text-[#826E5A] group-hover:text-[#241B12]'
                        }`}
                      >
                        {chapter.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-[2px] transition-all duration-200 ${
                          isActive
                            ? 'w-5 bg-[#8E5B20]'
                            : isPassed
                              ? 'w-2.5 bg-[#B8863B]/70 group-hover:w-4'
                              : 'w-2.5 bg-[#D9CEBC] group-hover:w-4 group-hover:bg-[#826E5A]'
                        }`}
                      />
                    </button>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* PageUp / PageDown controls */}
          <div className="mt-4 flex items-center justify-end gap-1.5 border-t border-[#D9CEBC] pt-3">
            <button
              type="button"
              onClick={() => canGoPrev && onNavigateChapter(activeChapter - 1)}
              disabled={!canGoPrev}
              title="Chương trước (PageUp)"
              aria-label="Chuyển về chương trước (PageUp)"
              className="inline-flex h-8 w-8 items-center justify-center border border-[#D9CEBC] bg-[#F5EFE4] text-[#241B12] hover:border-[#8E5B20] hover:text-[#8E5B20] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronUp className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => canGoNext && onNavigateChapter(activeChapter + 1)}
              disabled={!canGoNext}
              title="Chương tiếp (PageDown)"
              aria-label="Chuyển tới chương tiếp theo (PageDown)"
              className="inline-flex h-8 w-8 items-center justify-center border border-[#D9CEBC] bg-[#F5EFE4] text-[#241B12] hover:border-[#8E5B20] hover:text-[#8E5B20] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Compact mobile/tablet slide pager tucked cleanly at bottom-right (<= 44px height) */}
      <div className="fixed bottom-4 right-4 z-30 flex xl:hidden items-center border border-[#D9CEBC] bg-[#FAF6ED]/95 backdrop-blur-sm shadow-md">
        <button
          type="button"
          onClick={() => canGoPrev && onNavigateChapter(activeChapter - 1)}
          disabled={!canGoPrev}
          aria-label="Chương trước"
          className="inline-flex h-11 w-11 items-center justify-center border-r border-[#D9CEBC] text-[#241B12] disabled:opacity-35 cursor-pointer"
        >
          <ChevronUp className="h-4 w-4" />
        </button>
        <span className="px-3 font-mono text-xs font-medium tabular-nums text-[#241B12]">
          0{activeChapter}/06
        </span>
        <button
          type="button"
          onClick={() => canGoNext && onNavigateChapter(activeChapter + 1)}
          disabled={!canGoNext}
          aria-label="Chương tiếp theo"
          className="inline-flex h-11 w-11 items-center justify-center border-l border-[#D9CEBC] text-[#241B12] disabled:opacity-35 cursor-pointer"
        >
          <ChevronDown className="h-4 w-4" />
        </button>
      </div>
    </>
  );
}
