import { ArrowDown, ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';
import { CHAPTERS, HERITAGE_IMAGES, HERO_METRICS } from '../data/heritageData';
import { ArchivalImage } from './ArchivalImage';

interface ChaptersPartOneProps {
  onNavigateChapter: (index: number) => void;
}

export function ChaptersPartOne({ onNavigateChapter }: ChaptersPartOneProps) {
  const ch1 = CHAPTERS[0];
  const ch2 = CHAPTERS[1];

  return (
    <>
      {/* CHƯƠNG 01: TRANG CHỦ */}
      <section
        id={ch1.id}
        data-chapter={ch1.index}
        className="scroll-mt-16 border-b border-[#D9CEBC] bg-[#F5EFE4] pt-24 pb-16 lg:pt-28 lg:pb-24"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Title Column */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col justify-between lg:col-span-5"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
                  <span>Chương 01</span>
                  <span aria-hidden="true">·</span>
                  <span>Hồ sơ Di sản 1891</span>
                </div>

                <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.12] tracking-tight text-[#241B12] sm:text-5xl text-balance">
                  Bưu điện Thành phố Hồ Chí Minh
                </h1>

                <p className="mt-5 text-base leading-relaxed text-[#5C4B3B] max-w-prose">
                  Tọa lạc tại trung tâm Công xã Paris hơn một trăm ba mươi năm qua, công trình là
                  dấu ấn giao thoa tinh tế giữa kiến trúc Tân Cổ điển Pháp và nghệ thuật thích ứng
                  khí hậu nhiệt đới phương Nam — một di sản sống vẫn đều đặn nối nhịp thư tín mỗi
                  ngày.
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-[#D9CEBC]">
                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() => onNavigateChapter(2)}
                    className="inline-flex items-center gap-2.5 bg-[#8E5B20] px-6 py-3 text-sm font-medium text-[#FAF6ED] hover:bg-[#744816] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Bắt đầu khám phá</span>
                    <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onNavigateChapter(3)}
                    className="inline-flex items-center gap-2 border border-[#D9CEBC] bg-[#FAF6ED] px-5 py-3 text-sm font-medium text-[#241B12] hover:border-[#8E5B20] hover:text-[#8E5B20] transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>Dòng lịch sử 1860</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                <p className="mt-4 text-xs text-[#826E5A]">
                  Cuộn trang tự nhiên hoặc nhấn phím{' '}
                  <span className="font-mono text-[#5C4B3B]">PageDown</span> /{' '}
                  <span className="font-mono text-[#5C4B3B]">PageUp</span> để chuyển giữa 6 chương.
                </p>
              </div>
            </motion.div>

            {/* Primary Architectural Plate */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7 flex flex-col"
            >
              <ArchivalImage
                src={HERITAGE_IMAGES.heroFacade}
                alt="Mặt tiền Bưu điện Thành phố Hồ Chí Minh trong nắng chiều vàng nâu trầm"
                figureNumber="Ảnh tư liệu 01"
                caption="Toàn cảnh mặt tiền Bưu điện Trung tâm Sài Gòn hướng ra quảng trường Công xã Paris trong ánh nắng muộn."
                aspectClass="aspect-[16/10] lg:h-full"
                className="flex-1 flex flex-col"
                priority
              />
            </motion.div>
          </div>

          {/* 4-Column Heritage KPI Strip */}
          <dl className="mt-14 grid grid-cols-1 gap-6 border-t border-[#D9CEBC] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((item) => (
              <div key={item.value} className="space-y-1.5">
                <dt className="font-mono text-xl font-medium tracking-tight text-[#241B12] tabular-nums">
                  {item.value}
                </dt>
                <dd className="text-xs leading-relaxed text-[#5C4B3B]">{item.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* CHƯƠNG 02: GIỚI THIỆU */}
      <section
        id={ch2.id}
        data-chapter={ch2.index}
        className="scroll-mt-16 border-b border-[#D9CEBC] bg-[#EAE1D0]/65 py-20 lg:py-28"
      >
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          {/* Chapter Header */}
          <div className="border-b border-[#D9CEBC] pb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-xs font-medium tracking-widest text-[#8E5B20] uppercase">
                {ch2.kicker}
              </p>
              <span className="font-mono text-xs text-[#826E5A] tabular-nums">
                Tọa độ 10°46′48″B · 106°41′58″Đ
              </span>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight text-[#241B12] sm:text-4xl text-balance">
              {ch2.title}
            </h2>
            <p className="mt-2 text-base text-[#5C4B3B] max-w-2xl">{ch2.subtitle}</p>
          </div>

          {/* Asymmetric Reading Monograph Canvas */}
          <div className="mt-12 grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
            {/* Left Plate & Accession Grid */}
            <div className="lg:col-span-6 space-y-8">
              <ArchivalImage
                src={HERITAGE_IMAGES.introAtrium}
                alt="Không gian đại sảnh vòm cao với giàn kèo thép và nền gạch bông cổ của Bưu điện Thành phố Hồ Chí Minh"
                figureNumber="Ảnh tư liệu 02"
                caption="Đại sảnh trung tâm nơi hệ mái vòm thép cong và ánh sáng tự nhiên tạo nên cảm giác khoáng đạt, trang nghiêm."
                aspectClass="aspect-[4/3]"
              />

              <div className="border-t border-[#D9CEBC] pt-6">
                <h3 className="text-xs font-semibold tracking-widest text-[#8E5B20] uppercase">
                  Thông số định danh công trình
                </h3>
                <dl className="mt-4 divide-y divide-[#D9CEBC] border-t border-b border-[#D9CEBC] text-sm">
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-[#5C4B3B]">Tên di sản</dt>
                    <dd className="col-span-2 font-medium text-[#241B12]">
                      Bưu điện Trung tâm Thành phố Hồ Chí Minh
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-[#5C4B3B]">Kiến trúc sư</dt>
                    <dd className="col-span-2 text-[#241B12]">
                      Auguste-Henri Villedieu &amp; Marie-Alfred Foulhoux
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-[#5C4B3B]">Phong cách</dt>
                    <dd className="col-span-2 text-[#241B12]">
                      Tân Cổ điển Pháp kết hợp kết cấu thép tiền chế
                    </dd>
                  </div>
                  <div className="grid grid-cols-3 gap-4 py-3">
                    <dt className="text-[#5C4B3B]">Chức năng</dt>
                    <dd className="col-span-2 text-[#241B12]">
                      Bưu cục hoạt động liên tục &amp; Di sản văn hóa đô thị
                    </dd>
                  </div>
                </dl>
              </div>
            </div>

            {/* Right Reading Column */}
            <div className="lg:col-span-6 lg:pl-6">
              <div className="max-w-prose space-y-6 text-base leading-[1.8] text-[#241B12]">
                <p className="editorial-dropcap">
                  Nằm trang trọng bên quảng trường rợp bóng cây xanh cạnh Nhà thờ Đức Bà, Bưu điện
                  Thành phố Hồ Chí Minh không chỉ là một công sở hành chính thế kỷ XIX mà còn là
                  một trong những không gian ký ức bền bỉ nhất của đô thị Sài Gòn – Gia Định. Từ
                  năm 1891 đến nay, lớp tường vàng đất son ấm áp cùng khung cửa vòm xanh lục đã
                  chứng kiến biết bao thế hệ người dân gửi đi những lá thư tay, điện tín và bưu
                  phẩm vượt đại dương.
                </p>

                <p className="text-[#5C4B3B]">
                  Điểm làm nên sức sống đặc biệt của công trình nằm ở sự dung hòa hiếm có: vẻ bề
                  thế của kiến trúc công cộng châu Âu thời kỳ công nghiệp hóa không hề tạo cảm giác
                  khép kín, mà mở lòng đón trọn nắng gió phương Nam qua hành lang sâu, cửa chớp gỗ
                  và mái vòm cao vút.
                </p>

                <blockquote className="my-8 border-t border-b border-[#D9CEBC] py-6">
                  <p className="font-serif text-xl italic leading-relaxed text-[#241B12] sm:text-2xl">
                    “Không chỉ là một trạm trung chuyển thư tín, công trình là bản giao hưởng giữa
                    kỹ nghệ thép thế kỷ XIX và hồn phố thị phương Nam.”
                  </p>
                </blockquote>

                <p className="text-[#5C4B3B]">
                  Bước qua cánh cổng vòm chính, nhịp sống hối hả bên ngoài như chậm lại. Dưới ánh
                  nắng lọc qua mái kính, tiếng sột soạt của phong bì giấy, tiếng đóng dấu bưu chính
                  đều đặn và bước chân du khách hòa quyện thành một “di sản sống” hiếm hoi giữa lòng
                  đô thị hiện đại.
                </p>
              </div>

              <div className="mt-10 flex items-center justify-between border-t border-[#D9CEBC] pt-6">
                <span className="text-xs text-[#826E5A]">Hết Chương 02 · Tổng quan di sản</span>
                <button
                  type="button"
                  onClick={() => onNavigateChapter(3)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#8E5B20] hover:text-[#241B12] transition-colors cursor-pointer"
                >
                  <span>Chương 03: Lịch sử hình thành</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
