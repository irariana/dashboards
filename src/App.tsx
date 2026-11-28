import { useCallback, useEffect, useMemo, useState } from 'react';
import { GalleryView } from './components/GalleryView';
import { ReportView } from './components/ReportView';
import { DASHBOARDS } from './data/dashboards';

function parseSlugFromHash(hash: string): string | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return null;
  }

  const match = cleaned.match(/^rapport\/(.+)$/);
  if (!match) {
    return null;
  }

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return match[1];
  }
}

export default function App() {
  const [activeSlug, setActiveSlug] = useState<string | null>(() =>
    parseSlugFromHash(window.location.hash),
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [activeFilter, setActiveFilter] = useState('Tous');

  useEffect(() => {
    const syncFromHash = () => {
      setActiveSlug(parseSlugFromHash(window.location.hash));
    };

    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  const selectedDashboard = useMemo(() => {
    if (!activeSlug) {
      return null;
    }
    return DASHBOARDS.find((item) => item.slug === activeSlug) ?? null;
  }, [activeSlug]);

  // Met à jour le titre de l'onglet navigateur selon la vue active
  useEffect(() => {
    document.title = selectedDashboard
      ? `${selectedDashboard.title} — Dashboards Power BI`
      : 'Dashboards Power BI';
  }, [selectedDashboard]);

  // Si le hash pointe vers un slug inexistant, revenir proprement à la galerie
  useEffect(() => {
    if (activeSlug && !selectedDashboard) {
      window.location.hash = '#/';
    }
  }, [activeSlug, selectedDashboard]);

  const handleSelectDashboard = useCallback((slug: string) => {
    const targetHash = `#/rapport/${encodeURIComponent(slug)}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    } else {
      setActiveSlug(slug);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  const handleBackToGallery = useCallback(() => {
    if (window.location.hash && window.location.hash !== '#/') {
      window.location.hash = '#/';
    } else {
      setActiveSlug(null);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, []);

  if (selectedDashboard) {
    return (
      <ReportView
        dashboard={selectedDashboard}
        onBack={handleBackToGallery}
      />
    );
  }

  return (
    <GalleryView
      dashboards={DASHBOARDS}
      searchQuery={searchQuery}
      activeFilter={activeFilter}
      onSearchChange={setSearchQuery}
      onFilterChange={setActiveFilter}
      onSelectDashboard={handleSelectDashboard}
    />
  );
}
