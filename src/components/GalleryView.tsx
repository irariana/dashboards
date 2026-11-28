import { Search, X } from 'lucide-react';
import { useMemo } from 'react';
import { DASHBOARD_FILTERS, type DashboardItem } from '../data/dashboards';
import { DashboardPreviewMedia } from './DashboardWireframePreview';

interface GalleryViewProps {
  dashboards: DashboardItem[];
  searchQuery: string;
  activeFilter: string;
  onSearchChange: (value: string) => void;
  onFilterChange: (filter: string) => void;
  onSelectDashboard: (slug: string) => void;
}

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export function GalleryView({
  dashboards,
  searchQuery,
  activeFilter,
  onSearchChange,
  onFilterChange,
  onSelectDashboard,
}: GalleryViewProps) {
  const filteredDashboards = useMemo(() => {
    const normalizedQuery = normalizeText(searchQuery);
    const normalizedFilter = normalizeText(activeFilter);

    return dashboards.filter((item) => {
      const matchesFilter =
        activeFilter === 'Tous' ||
        normalizeText(item.category) === normalizedFilter ||
        item.tags.some((tag) => normalizeText(tag) === normalizedFilter);

      if (!matchesFilter) {
        return false;
      }

      if (!normalizedQuery) {
        return true;
      }

      const haystack = [
        item.title,
        item.category,
        String(item.year),
        ...item.tags,
      ]
        .map(normalizeText)
        .join(' ');

      return haystack.includes(normalizedQuery);
    });
  }, [dashboards, searchQuery, activeFilter]);

  const handleReset = () => {
    onSearchChange('');
    onFilterChange('Tous');
  };

  return (
    <main className="min-h-screen bg-[#F7F6F3] text-[#18181B]">
      <div className="mx-auto max-w-[1320px] px-5 py-8 sm:px-8 sm:py-12 lg:px-10">
        {/* Barre d'outils minimaliste alignée avec la grille */}
        <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Champ de recherche à gauche */}
          <div className="relative w-full lg:w-80">
            <Search
              size={15}
              strokeWidth={1.6}
              aria-hidden="true"
              className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#6B7280]"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Rechercher un dashboard..."
              aria-label="Rechercher un dashboard"
              className="h-10 w-full rounded-md border border-[#E2E0DA] bg-[#FFFFFF] pl-9 pr-9 text-[13.5px] text-[#18181B] placeholder:text-[#6B7280] transition-colors duration-150 focus:border-[#18181B] focus:outline-none"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Effacer la recherche"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#6B7280] transition-colors duration-150 hover:text-[#18181B] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#18181B]"
              >
                <X size={14} strokeWidth={1.75} />
              </button>
            )}
          </div>

          {/* Filtres simples par catégorie / outil à droite */}
          <nav
            aria-label="Filtrer par catégorie"
            className="flex flex-wrap items-center gap-2"
          >
            {DASHBOARD_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => onFilterChange(filter)}
                  aria-pressed={isActive}
                  className={`h-9 shrink-0 whitespace-nowrap rounded-md border px-3.5 text-[13px] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] cursor-pointer ${
                    isActive
                      ? 'border-[#18181B] bg-[#18181B] text-[#FFFFFF]'
                      : 'border-[#E2E0DA] bg-transparent text-[#52525B] hover:border-[#B8B5AD] hover:text-[#18181B]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </nav>
        </header>

        {/* Grille de dashboards ou état vide */}
        {filteredDashboards.length > 0 ? (
          <section
            aria-label="Galerie des tableaux de bord"
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            {filteredDashboards.map((dashboard) => (
              <a
                key={dashboard.id}
                href={`#/rapport/${encodeURIComponent(dashboard.slug)}`}
                onClick={(e) => {
                  if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
                    e.preventDefault();
                    onSelectDashboard(dashboard.slug);
                  }
                }}
                className="group block focus-visible:outline-none"
              >
                <article className="flex flex-col">
                  {/* Aperçu 16:10 */}
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-md border border-[#E6E4DF] bg-[#FFFFFF] transition-colors duration-200 group-hover:border-[#C7C4BC] group-focus-visible:border-[#18181B] group-focus-visible:ring-1 group-focus-visible:ring-[#18181B]">
                    <div className="h-full w-full transition-transform duration-200 ease-out group-hover:scale-[1.01]">
                      <DashboardPreviewMedia
                        title={dashboard.title}
                        thumbnailUrl={dashboard.thumbnailUrl}
                        previewVariant={dashboard.previewVariant}
                      />
                    </div>
                  </div>

                  {/* Ligne unique sous l'aperçu : titre à gauche, catégorie · année à droite */}
                  <div className="flex items-baseline justify-between gap-4 pt-3">
                    <h2 className="truncate text-[14px] font-medium leading-snug text-[#18181B]">
                      {dashboard.title}
                    </h2>
                    <span className="shrink-0 whitespace-nowrap text-[12px] text-[#71717A] tabular-nums">
                      {dashboard.category} · {dashboard.year}
                    </span>
                  </div>
                </article>
              </a>
            ))}
          </section>
        ) : (
          <section
            aria-live="polite"
            className="flex min-h-[320px] flex-col items-center justify-center rounded-md border border-[#E6E4DF] bg-[#FFFFFF] px-6 py-16 text-center"
          >
            <p className="text-[14px] text-[#6B7280]">Aucun dashboard trouvé.</p>
            <button
              type="button"
              onClick={handleReset}
              className="mt-4 h-9 rounded-md bg-[#18181B] px-4 text-[13px] font-medium text-[#FFFFFF] transition-opacity duration-150 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B] cursor-pointer"
            >
              Réinitialiser
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
