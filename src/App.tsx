import { useCallback, useEffect, useRef, useState } from 'react';
import { CHAPTERS } from './data/heritageData';
import { TopNav } from './components/TopNav';
import { ReadingProgressRail } from './components/ReadingProgressRail';
import { ChaptersPartOne } from './components/ChaptersPartOne';
import { ChapterHistory } from './components/ChapterHistory';
import { ChapterArchitecture } from './components/ChapterArchitecture';
import { ChapterConservationAndEnding } from './components/ChapterConservationAndEnding';

export default function App() {
  const [activeChapter, setActiveChapter] = useState<number>(1);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isIndexOpen, setIsIndexOpen] = useState<boolean>(false);
  const activeChapterRef = useRef<number>(1);

  useEffect(() => {
    activeChapterRef.current = activeChapter;
  }, [activeChapter]);

  const navigateToChapter = useCallback((chapterIndex: number) => {
    const clamped = Math.max(1, Math.min(CHAPTERS.length, chapterIndex));
    const targetChapter = CHAPTERS[clamped - 1];
    const element = document.getElementById(targetChapter.id);

    if (element) {
      setActiveChapter(clamped);
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  // Track active chapter & continuous reading progress smoothly on scroll
  useEffect(() => {
    let rafId = 0;

    const updateProgressAndActiveChapter = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, pct)));

      // Determine active chapter based on viewport upper-third threshold (140px below top)
      const viewportAnchor = window.innerHeight * 0.32;
      let current = 1;

      for (const chapter of CHAPTERS) {
        const el = document.getElementById(chapter.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= viewportAnchor) {
          current = chapter.index;
        }
      }

      // If scrolled near the very bottom, snap to final chapter
      if (docHeight > 0 && scrollTop >= docHeight - 24) {
        current = CHAPTERS.length;
      }

      if (current !== activeChapterRef.current) {
        setActiveChapter(current);
      }
    };

    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateProgressAndActiveChapter);
    };

    updateProgressAndActiveChapter();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  // Keyboard slide navigation with PageUp / PageDown
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (e.key === 'PageDown') {
        e.preventDefault();
        navigateToChapter(activeChapterRef.current + 1);
      } else if (e.key === 'PageUp') {
        e.preventDefault();
        navigateToChapter(activeChapterRef.current - 1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [navigateToChapter]);

  return (
    <div className="min-h-screen bg-[#F5EFE4] text-[#241B12]">
      <TopNav
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
        onNavigateChapter={navigateToChapter}
        isIndexOpen={isIndexOpen}
        onToggleIndex={setIsIndexOpen}
      />

      <ReadingProgressRail
        activeChapter={activeChapter}
        scrollProgress={scrollProgress}
        onNavigateChapter={navigateToChapter}
      />

      <main>
        <ChaptersPartOne onNavigateChapter={navigateToChapter} />
        <ChapterHistory onNavigateChapter={navigateToChapter} />
        <ChapterArchitecture onNavigateChapter={navigateToChapter} />
        <ChapterConservationAndEnding onNavigateChapter={navigateToChapter} />
      </main>
    </div>
  );
}
