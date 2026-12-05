import { useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import {
  CHAPTERS,
  CONSERVATION_METRICS,
  CONSERVATION_TOPICS,
  HERITAGE_IMAGES,
  VISITOR_INFO,
} from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

interface ChapterConservationAndEndingProps {
  onNavigateChapter: (index: number) => void;
}

export function ChapterConservationAndEnding({
  onNavigateChapter,
}: ChapterConservationAndEndingProps) {
  const ch5 = CHAPTERS[4];
  const ch6 = CHAPTERS[5];
  const [activeTopicId, setActiveTopicId] = useState<string>(CONSERVATION_TOPICS[0].id);

  const activeTopic =
    CONSERVATION_TOPICS.find((topic) => topic.id === activeTopicId) ?? CONSERVATION_TOPICS[0];

  return (
    <>
      {/* CHƯƠNG 05: CÔNG TÁC BẢO TỒN */}
      <section
        id={ch5.id}
        data-chapter={ch5.index}
        className="scroll-mt-16 border-b border-[#D9CEBC] bg-[#EAE1D0]/65 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          {/* Chapter Header */}
          <div className="border-b border-[#D9CEBC] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
                {ch5.kicker}
              </p>
              <span className="font-mono text-xs text-[#826E5A] tabular-nums">
                Bảo tồn thích ứng · 2014 — Nay
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#241B12] sm:text-4xl text-balance">
              {ch5.title}
            </h2>
            <p className="mt-2 text-base text-[#5C4B3B] max-w-2xl">{ch5.subtitle}</p>
          </div>

          {/* Conservation Split Canvas */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Left: Interactive Conservation Pillars */}
            <div className="lg:col-span-7">
              <div
                role="tablist"
                aria-label="Các trụ cột bảo tồn di sản"
                className="flex flex-wrap border-b border-[#D9CEBC] gap-6"
              >
                {CONSERVATION_TOPICS.map((topic) => {
                  const isActive = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTopicId(topic.id)}
                      className={`relative pb-3 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'text-[#8E5B20] font-semibold'
                          : 'text-[#5C4B3B] hover:text-[#241B12]'
                      }`}
                    >
                      {topic.label}
                      <span
                        className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[#8E5B20] transition-transform duration-200 origin-left ${
                          isActive ? 'scale-x-100' : 'scale-x-0'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>

              <div role="tabpanel" aria-label={activeTopic.title} className="mt-8 space-y-5">
                <p className="font-mono text-xs text-[#8E5B20] tabular-nums">
                  {activeTopic.period}
                </p>

                <h3 className="font-serif text-2xl font-semibold leading-snug text-[#241B12] sm:text-3xl text-balance">
                  {activeTopic.title}
                </h3>

                <p className="text-base font-medium leading-relaxed text-[#241B12]">
                  {activeTopic.lead}
                </p>

                {activeTopic.paragraphs.map((para, idx) => (
                  <p key={idx} className="text-base leading-[1.8] text-[#5C4B3B] max-w-prose">
                    {para}
                  </p>
                ))}

                <div className="mt-6 border-t border-b border-[#D9CEBC] py-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#8E5B20]">
                    Nguyên tắc bảo tồn cốt lõi
                  </p>
                  <p className="mt-2 font-serif text-lg italic leading-relaxed text-[#241B12]">
                    {activeTopic.keyTakeaway}
                  </p>
                </div>
              </div>
            </div>

            {/* Right: Craft Image & Metrics */}
            <div className="lg:col-span-5 space-y-8">
              <ArchivalImage
                src={HERITAGE_IMAGES.heritageCraft}
                alt="Buồng điện thoại gỗ tếch cổ, quầy đồng thau và bản đồ địa lý treo tường được bảo tồn bên trong Bưu điện"
                figureNumber="Ảnh tư liệu 05"
                caption="Dãy buồng điện thoại gỗ tếch cổ và bản đồ lưu trữ — những hiện vật được gìn giữ nguyên vẹn giữa không gian bưu cục đang hoạt động."
                aspectClass="aspect-[4/3]"
              />

              <dl className="grid grid-cols-2 gap-x-6 gap-y-6 border-t border-[#D9CEBC] pt-6">
                {CONSERVATION_METRICS.map((metric) => (
                  <div key={metric.label} className="space-y-1">
                    <dt className="font-mono text-2xl font-medium text-[#8E5B20] tabular-nums">
                      {metric.value}
                    </dt>
                    <dd className="text-xs leading-relaxed text-[#5C4B3B]">{metric.label}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          <div className="mt-12 flex items-center justify-between border-t border-[#D9CEBC] pt-6">
            <span className="text-xs text-[#826E5A]">Hết Chương 05 · Công tác bảo tồn</span>
            <button
              type="button"
              onClick={() => onNavigateChapter(6)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E5B20] hover:text-[#241B12] transition-colors cursor-pointer"
            >
              <span>Chương 06: Kết thúc &amp; Chỉ dẫn tham quan</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* CHƯƠNG 06: KẾT THÚC */}
      <section
        id={ch6.id}
        data-chapter={ch6.index}
        className="scroll-mt-16 bg-[#F5EFE4] pt-20 pb-16 lg:pt-28 lg:pb-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          {/* Chapter Header */}
          <div className="border-b border-[#D9CEBC] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
                {ch6.kicker}
              </p>
              <span className="font-mono text-xs text-[#826E5A] tabular-nums">
                Chương cuối · 06 / 06
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#241B12] sm:text-4xl text-balance">
              {ch6.title}
            </h2>
            <p className="mt-2 text-base text-[#5C4B3B] max-w-2xl">{ch6.subtitle}</p>
          </div>

          {/* Epilogue Dusk Plate */}
          <div className="mt-10">
            <ArchivalImage
              src={HERITAGE_IMAGES.duskEpilogue}
              alt="Bưu điện Thành phố Hồ Chí Minh rực sáng ánh đèn vàng ấm vào khoảnh khắc hoàng hôn"
              figureNumber="Ảnh tư liệu 06"
              caption="Ánh đèn hổ phách từ những ô cửa vòm lúc chạng vạng — khoảnh khắc giao thoa tĩnh lặng giữa kiến trúc quá khứ và nhịp sống hiện đại."
              aspectClass="aspect-[21/9]"
            />
          </div>

          {/* Epilogue Essay & Visitor Colophon */}
          <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-5">
              <h3 className="font-serif text-2xl font-semibold text-[#241B12]">
                Lời kết: Di sản trong từng cánh thư
              </h3>
              <p className="text-base leading-[1.8] text-[#5C4B3B]">
                Trong kỷ nguyên truyền tin tức thời, Bưu điện Thành phố Hồ Chí Minh vẫn giữ lại cho
                đô thị một khoảng lặng hiếm hoi để con người nắn nót từng dòng chữ gửi trao yêu
                thương. Công trình đứng đó không chỉ như một chứng tích gạch đá và sắt thép từ thế
                kỷ XIX, mà như một phần tâm hồn thanh lịch và hiếu khách của Sài Gòn.
              </p>
              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => onNavigateChapter(1)}
                  className="inline-flex items-center gap-2 border border-[#8E5B20] bg-[#8E5B20] px-5 py-2.5 text-sm font-medium text-[#FAF6ED] hover:bg-[#744816] transition-colors duration-150 cursor-pointer"
                >
                  <ArrowUp className="h-4 w-4" aria-hidden="true" />
                  <span>Trở về Chương 01</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              <h3 className="text-xs font-semibold tracking-widest text-[#8E5B20] uppercase">
                Thông tin tham quan thực địa
              </h3>
              <dl className="mt-4 divide-y divide-[#D9CEBC] border-t border-b border-[#D9CEBC]">
                {VISITOR_INFO.map((item) => (
                  <div key={item.label} className="py-4 sm:grid sm:grid-cols-3 sm:gap-6">
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5C4B3B]">
                      {item.label}
                    </dt>
                    <dd className="mt-1 sm:col-span-2 sm:mt-0">
                      <p className="text-sm font-medium text-[#241B12]">{item.value}</p>
                      <p className="mt-1 text-xs leading-relaxed text-[#5C4B3B]">{item.note}</p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Colophon Footer */}
      <footer className="border-t border-[#D9CEBC] bg-[#EAE1D0]/70 py-10">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-6 px-6 lg:px-10 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-serif text-base font-semibold text-[#241B12]">
              Chuyên khảo Di sản Bưu điện Thành phố Hồ Chí Minh
            </p>
            <p className="mt-1 text-xs text-[#5C4B3B]">
              Số 02 Công xã Paris, Quận 1 · Biên tập 6 chương theo phong cách tư liệu kiến trúc
            </p>
          </div>

          <nav aria-label="Điều hướng cuối trang" className="flex flex-wrap items-center gap-5 text-xs font-medium text-[#5C4B3B]">
            {CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                onClick={() => onNavigateChapter(chapter.index)}
                className="hover:text-[#8E5B20] transition-colors cursor-pointer whitespace-nowrap"
              >
                {chapter.number}. {chapter.shortTitle}
              </button>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
