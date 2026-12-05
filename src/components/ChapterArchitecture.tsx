import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  ARCHITECTURAL_DETAILS,
  CHAPTERS,
  FACADE_ORNAMENTS,
  HERITAGE_IMAGES,
} from '../data/heritageData';

interface ChapterArchitectureProps {
  onNavigateChapter: (index: number) => void;
}

export function ChapterArchitecture({ onNavigateChapter }: ChapterArchitectureProps) {
  const ch4 = CHAPTERS[3];
  const [activeId, setActiveId] = useState<string>(ARCHITECTURAL_DETAILS[0].id);
  const [imgError, setImgError] = useState(false);

  const activeDetail =
    ARCHITECTURAL_DETAILS.find((d) => d.id === activeId) ?? ARCHITECTURAL_DETAILS[0];

  return (
    <section
      id={ch4.id}
      data-chapter={ch4.index}
      className="scroll-mt-16 border-b border-[#D9CEBC] bg-[#F5EFE4] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        {/* Chapter Header */}
        <div className="border-b border-[#D9CEBC] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
              {ch4.kicker}
            </p>
            <span className="font-mono text-xs text-[#826E5A] tabular-nums">
              05 Cấu kiện trọng điểm
            </span>
          </div>
          <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#241B12] sm:text-4xl text-balance">
            {ch4.title}
          </h2>
          <p className="mt-2 text-base text-[#5C4B3B] max-w-2xl">
            Nhấn vào các điểm đánh số trực tiếp trên bản vẽ ảnh đại sảnh hoặc chọn thẻ thành phần bên
            dưới để khảo sát kỹ thuật kết cấu và giải pháp nhiệt đới hóa.
          </p>
        </div>

        {/* Interactive Architectural Plate + Hotspot Explorer */}
        <div className="mt-12 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Plate with Hotspots */}
          <div className="lg:col-span-7">
            <figure>
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#D9CEBC] bg-[#EAE1D0]">
                {!imgError ? (
                  <img
                    src={HERITAGE_IMAGES.vaultDetail}
                    alt="Chi tiết vòm thép, hệ mái kính lấy sáng và hàng cột gang bên trong Bưu điện Thành phố"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-[#EAE1D0] p-8 text-center text-sm text-[#5C4B3B]">
                    Bản vẽ kết cấu vòm thép đại sảnh Bưu điện Thành phố Hồ Chí Minh
                  </div>
                )}

                {/* Subtle gradient legibility veil at bottom for hotspot clarity */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#241B12]/35 via-transparent to-transparent"
                />

                {/* Interactive Hotspot Pins */}
                {ARCHITECTURAL_DETAILS.map((item) => {
                  const isActive = item.id === activeDetail.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      style={{ left: `${item.hotspotX}%`, top: `${item.hotspotY}%` }}
                      aria-label={`Xem chi tiết ${item.index}: ${item.name}`}
                      aria-pressed={isActive}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center border font-mono text-xs font-semibold tabular-nums transition-transform duration-150 cursor-pointer ${
                        isActive
                          ? 'scale-110 border-[#FAF6ED] bg-[#8E5B20] text-[#FAF6ED] shadow-lg ring-4 ring-[#8E5B20]/30'
                          : 'border-[#FAF6ED]/80 bg-[#241B12]/80 text-[#FAF6ED] hover:scale-105 hover:bg-[#8E5B20]'
                      }`}
                    >
                      0{item.index}
                    </button>
                  );
                })}
              </div>

              <figcaption className="mt-3 flex items-baseline gap-2.5 text-xs leading-relaxed text-[#5C4B3B]">
                <span className="font-mono text-[11px] font-medium tracking-wider text-[#8E5B20] uppercase shrink-0">
                  Ảnh tư liệu 04
                </span>
                <span aria-hidden="true" className="text-[#826E5A]">
                  —
                </span>
                <span className="font-serif italic">
                  Hệ vòm thép tán đinh, mái kính lấy sáng và hàng cột gang đầu thức Corinth. Nhấn
                  vào các điểm đánh số (01–05) để xem phân tích cấu kiện.
                </span>
              </figcaption>
            </figure>
          </div>

          {/* Synchronized Architectural Dossier */}
          <div className="lg:col-span-5">
            {/* Component Selector Strip */}
            <div
              role="tablist"
              aria-label="Danh sách chi tiết kiến trúc"
              className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2"
            >
              {ARCHITECTURAL_DETAILS.map((item) => {
                const isActive = item.id === activeDetail.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`flex items-center gap-2 border px-3 py-2.5 text-left text-xs font-medium transition-colors duration-150 cursor-pointer ${
                      isActive
                        ? 'border-[#8E5B20] bg-[#8E5B20] text-[#FAF6ED]'
                        : 'border-[#D9CEBC] bg-[#FAF6ED] text-[#241B12] hover:border-[#8E5B20]'
                    }`}
                  >
                    <span
                      className={`font-mono tabular-nums ${
                        isActive ? 'text-[#FAF6ED]/90' : 'text-[#8E5B20]'
                      }`}
                    >
                      0{item.index}
                    </span>
                    <span className="truncate">{item.shortName}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Structural Analysis Card */}
            <div
              role="tabpanel"
              aria-label={activeDetail.name}
              className="mt-5 border border-[#D9CEBC] bg-[#FAF6ED] p-6"
            >
              <div className="flex items-center gap-2 text-xs font-medium text-[#8E5B20]">
                <span className="font-mono tabular-nums">Cấu kiện 0{activeDetail.index}</span>
                <span aria-hidden="true">·</span>
                <span>Phân tích kiến trúc</span>
              </div>

              <h3 className="mt-2 font-serif text-2xl font-semibold leading-snug text-[#241B12]">
                {activeDetail.name}
              </h3>

              <p className="mt-3 text-sm leading-[1.75] text-[#5C4B3B]">
                {activeDetail.description}
              </p>

              <dl className="mt-6 space-y-4 border-t border-[#D9CEBC] pt-5 text-xs">
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[#826E5A]">
                    Vật liệu chủ đạo
                  </dt>
                  <dd className="mt-1 text-sm text-[#241B12]">{activeDetail.material}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[#826E5A]">
                    Tỷ lệ &amp; Kết cấu
                  </dt>
                  <dd className="mt-1 text-sm text-[#241B12]">{activeDetail.proportion}</dd>
                </div>
                <div>
                  <dt className="font-semibold uppercase tracking-wider text-[#826E5A]">
                    Giải pháp nhiệt đới hóa
                  </dt>
                  <dd className="mt-1 text-sm leading-relaxed text-[#241B12]">
                    {activeDetail.tropicalAdaptation}
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>

        {/* Architectural Ornaments & Cartography Strip */}
        <div className="mt-16 border-t border-[#D9CEBC] pt-10">
          <h3 className="font-serif text-xl font-semibold text-[#241B12]">
            Các chi tiết mỹ thuật và điêu khắc tiêu biểu
          </h3>
          <div className="mt-6 grid grid-cols-1 gap-8 md:grid-cols-3">
            {FACADE_ORNAMENTS.map((ornament) => (
              <div key={ornament.code} className="border-t border-[#D9CEBC] pt-4">
                <span className="font-mono text-xs font-medium text-[#8E5B20] tabular-nums">
                  {ornament.code}
                </span>
                <h4 className="mt-2 font-serif text-lg font-semibold text-[#241B12]">
                  {ornament.title}
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-[#5C4B3B]">
                  {ornament.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 flex items-center justify-between border-t border-[#D9CEBC] pt-6">
            <span className="text-xs text-[#826E5A]">Hết Chương 04 · Giải phẫu kiến trúc</span>
            <button
              type="button"
              onClick={() => onNavigateChapter(5)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E5B20] hover:text-[#241B12] transition-colors cursor-pointer"
            >
              <span>Chương 05: Công tác bảo tồn</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
