import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CHAPTERS, HERITAGE_IMAGES, HISTORICAL_MILESTONES } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

interface ChapterHistoryProps {
  onNavigateChapter: (index: number) => void;
}

export function ChapterHistory({ onNavigateChapter }: ChapterHistoryProps) {
  const ch3 = CHAPTERS[2];
  const [selectedIndex, setSelectedIndex] = useState(2); // Default to 1886–1891 reconstruction milestone
  const activeMilestone = HISTORICAL_MILESTONES[selectedIndex];

  const handlePrev = () => {
    setSelectedIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setSelectedIndex((prev) => (prev < HISTORICAL_MILESTONES.length - 1 ? prev + 1 : prev));
  };

  return (
    <section
      id={ch3.id}
      data-chapter={ch3.index}
      className="scroll-mt-16 border-b border-[#D9CEBC] bg-[#F5EFE4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="border-b border-[#D9CEBC] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
              {ch3.kicker}
            </p>
            <span className="font-mono text-xs text-[#826E5A] tabular-nums">
              Niên đại 1860 — 2026
            </span>
          </div>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#241B12] sm:text-4xl text-balance">
            {ch3.title}
          </h2>
          <p className="mt-2 text-base text-[#5C4B3B] max-w-2xl">
            Chọn từng cột mốc trên trục biên niên sử để tra cứu hồ sơ lưu trữ và những chuyển biến
            kiến trúc qua hơn 160 năm.
          </p>
        </div>

        {/* Interactive Historical Timeline Split */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left: Chronological Milestone List */}
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-semibold tracking-widest text-[#5C4B3B] uppercase">
              Các mốc lịch sử trọng yếu
            </p>

            <div
              role="tablist"
              aria-label="Dòng thời gian lịch sử Bưu điện Thành phố"
              className="divide-y divide-[#D9CEBC] border-t border-b border-[#D9CEBC]"
            >
              {HISTORICAL_MILESTONES.map((milestone, idx) => {
                const isSelected = idx === selectedIndex;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedIndex(idx)}
                    className={`group flex w-full items-start gap-4 px-3 py-4 text-left transition-colors duration-150 cursor-pointer ${
                      isSelected
                        ? 'bg-[#FAF6ED] text-[#241B12]'
                        : 'hover:bg-[#FAF6ED]/60 text-[#5C4B3B]'
                    }`}
                  >
                    <span
                      className={`w-24 shrink-0 font-mono text-xs font-medium tabular-nums pt-0.5 ${
                        isSelected ? 'text-[#8E5B20]' : 'text-[#826E5A] group-hover:text-[#241B12]'
                      }`}
                    >
                      {milestone.year}
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium tracking-wider uppercase text-[#826E5A]">
                        {milestone.era}
                      </p>
                      <p
                        className={`mt-1 font-serif text-base leading-snug ${
                          isSelected ? 'font-semibold text-[#241B12]' : 'font-medium text-[#241B12]'
                        }`}
                      >
                        {milestone.title}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Synchronized Archival Dossier & Photograph */}
          <div className="lg:col-span-7">
            <div
              role="tabpanel"
              aria-label={activeMilestone.title}
              className="border border-[#D9CEBC] bg-[#FAF6ED] p-6 sm:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9CEBC] pb-4 text-xs">
                <div className="flex items-center gap-2 text-[#8E5B20] font-medium">
                  <span className="font-mono tabular-nums">{activeMilestone.year}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeMilestone.era}</span>
                </div>
                <span className="font-mono text-[11px] text-[#826E5A]">
                  {activeMilestone.archiveRef}
                </span>
              </div>

              <h3 className="mt-5 font-serif text-2xl font-semibold text-[#241B12] sm:text-3xl text-balance">
                {activeMilestone.title}
              </h3>

              <p className="mt-3 text-sm font-medium leading-relaxed text-[#8E5B20]">
                {activeMilestone.summary}
              </p>

              <p className="mt-4 text-base leading-[1.75] text-[#5C4B3B]">
                {activeMilestone.detail}
              </p>

              <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-[#D9CEBC] pt-5 sm:grid-cols-2 text-xs">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[#826E5A]">
                    Chủ thể / Tác giả gắn liền
                  </dt>
                  <dd className="mt-1 text-sm text-[#241B12]">
                    {activeMilestone.architectOrFigure}
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[#826E5A]">
                    Giá trị lịch sử
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#241B12]">
                    {activeMilestone.significance}
                  </dd>
                </div>
              </dl>

              {/* Milestone Stepper */}
              <div className="mt-7 flex items-center justify-between border-t border-[#D9CEBC] pt-5">
                <button
                  type="button"
                  onClick={handlePrev}
                  disabled={selectedIndex === 0}
                  className="inline-flex items-center gap-2 border border-[#D9CEBC] bg-[#F5EFE4] px-3.5 py-2 text-xs font-medium text-[#241B12] hover:border-[#8E5B20] hover:text-[#8E5B20] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Mốc trước</span>
                </button>

                <span className="font-mono text-xs text-[#826E5A] tabular-nums">
                  Mốc 0{selectedIndex + 1} / 0{HISTORICAL_MILESTONES.length}
                </span>

                <button
                  type="button"
                  onClick={handleNext}
                  disabled={selectedIndex === HISTORICAL_MILESTONES.length - 1}
                  className="inline-flex items-center gap-2 border border-[#D9CEBC] bg-[#F5EFE4] px-3.5 py-2 text-xs font-medium text-[#241B12] hover:border-[#8E5B20] hover:text-[#8E5B20] disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                >
                  <span>Mốc tiếp theo</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="mt-8">
              <ArchivalImage
                src={HERITAGE_IMAGES.archiveClock}
                alt="Cận cảnh đồng hồ mặt tiền và phù điêu trán tường Tân Cổ điển của Bưu điện Thành phố"
                figureNumber="Ảnh tư liệu 03"
                caption="Chi tiết đồng hồ mặt tiền chế tác cuối thế kỷ XIX cùng phù điêu đá chạm khắc tinh xảo trên trán tường chính."
                aspectClass="aspect-[16/9]"
              />
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#D9CEBC] pt-6">
              <span className="text-xs text-[#826E5A]">Hết Chương 03 · Biên niên sử</span>
              <button
                type="button"
                onClick={() => onNavigateChapter(4)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E5B20] hover:text-[#241B12] transition-colors cursor-pointer"
              >
                <span>Chương 04: Giải phẫu kiến trúc</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
