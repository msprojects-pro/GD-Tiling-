import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import {
  GALLERY_PROJECTS,
  type GalleryCategory,
  type GalleryProject,
} from '../data/tilingData';
import { TileImage } from './TileImage';

interface GallerySectionProps {
  onRequestSimilar: (projectTitle: string) => void;
}

const CATEGORIES: GalleryCategory[] = [
  'All Projects',
  'Bathrooms',
  'Flooring',
  'Kitchens & Walls',
];

export function GallerySection({ onRequestSimilar }: GallerySectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>('All Projects');
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredProjects: GalleryProject[] =
    activeCategory === 'All Projects'
      ? GALLERY_PROJECTS
      : GALLERY_PROJECTS.filter((project) => project.category === activeCategory);

  const activeProject =
    selectedIndex !== null && filteredProjects[selectedIndex]
      ? filteredProjects[selectedIndex]
      : null;

  useEffect(() => {
    if (selectedIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedIndex(null);
      } else if (event.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev === null ? null : (prev + 1) % filteredProjects.length
        );
      } else if (event.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + filteredProjects.length) % filteredProjects.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedIndex, filteredProjects.length]);

  const revealProps = prefersReducedMotion
    ? {}
    : {
        initial: { opacity: 0, y: 18 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.1 },
        transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] as const },
      };

  const handleFilterChange = (category: GalleryCategory) => {
    setSelectedIndex(null);
    setActiveCategory(category);
  };

  const handleRequestSimilarQuote = (project: GalleryProject) => {
    setSelectedIndex(null);
    onRequestSimilar(`${project.category} — Similar to ${project.title}`);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F5F3ED] py-20 lg:py-28 border-b border-[#E5E1D8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header & Interactive Filter Controls */}
        <motion.div
          {...revealProps}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10"
        >
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#83661F]">
              Our Work &amp; Recent Finishes
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 font-display font-bold text-[#171717] text-3xl sm:text-4xl lg:text-[2.75rem] leading-[1.12] text-balance"
            >
              Craftsmanship Completed Across South Wales
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter tiling projects by category"
            className="flex flex-wrap items-center gap-1.5 bg-[#FFFFFF] border border-[#E5E1D8] p-1.5 self-start lg:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(category)}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'bg-[#171717] text-[#FFFFFF]'
                      : 'text-[#686868] hover:text-[#171717] bg-transparent'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProjects.map((project, index) => (
            <motion.article
              key={project.id}
              {...revealProps}
              className="group bg-[#FFFFFF] border border-[#E5E1D8] flex flex-col"
            >
              <button
                type="button"
                onClick={() => setSelectedIndex(index)}
                className="relative aspect-[4/3] w-full overflow-hidden text-left focus-visible:outline-[#C5A34A]"
                aria-label={`View full project photo: ${project.title} in ${project.location}`}
              >
                <TileImage
                  src={project.image}
                  alt={project.imageAlt}
                  fallbackTitle={project.title}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 inline-flex items-center justify-center w-10 h-10 bg-[#171717]/85 text-[#FFFFFF] opacity-90 group-hover:bg-[#C5A34A] group-hover:text-[#171717] transition-colors duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </button>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#686868]">
                    <span className="font-semibold text-[#83661F]">{project.location}</span>
                    <span aria-hidden="true">·</span>
                    <span>{project.tileSpec}</span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold text-[#171717] leading-snug">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm text-[#686868] leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activeProject && selectedIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-50 bg-[#171717]/90 flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="bg-[#FFFFFF] border border-[#E5E1D8] max-w-4xl w-full overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#E5E1D8] bg-[#F5F3ED]">
              <div className="text-xs sm:text-sm text-[#686868] truncate">
                <span className="font-semibold text-[#171717]">{activeProject.location}</span>
                <span className="mx-2" aria-hidden="true">
                  ·
                </span>
                <span>{activeProject.tileSpec}</span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndex(null)}
                aria-label="Close project preview"
                className="inline-flex items-center justify-center w-11 h-11 text-[#171717] hover:text-[#83661F] transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative aspect-[16/10] bg-[#171717]">
              <TileImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                fallbackTitle={activeProject.title}
                className="w-full h-full object-cover"
              />

              {filteredProjects.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex(
                        (selectedIndex - 1 + filteredProjects.length) %
                          filteredProjects.length
                      )
                    }
                    aria-label="Previous project"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#171717]/85 text-[#FFFFFF] hover:bg-[#C5A34A] hover:text-[#171717] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedIndex((selectedIndex + 1) % filteredProjects.length)
                    }
                    aria-label="Next project"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#171717]/85 text-[#FFFFFF] hover:bg-[#C5A34A] hover:text-[#171717] inline-flex items-center justify-center transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h3
                  id="lightbox-title"
                  className="font-display text-2xl font-bold text-[#171717]"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1.5 text-sm text-[#686868] max-w-xl">
                  {activeProject.description}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleRequestSimilarQuote(activeProject)}
                className="px-5 py-3 text-sm font-semibold bg-[#C5A34A] text-[#171717] hover:bg-[#B4933E] transition-colors whitespace-nowrap shrink-0"
              >
                Request Similar Quote
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
