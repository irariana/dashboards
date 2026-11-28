import { ArrowLeft } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { DashboardItem } from '../data/dashboards';
import { DashboardPreviewMedia } from './DashboardWireframePreview';

interface ReportViewProps {
  dashboard: DashboardItem;
  onBack: () => void;
}

export function ReportView({ dashboard, onBack }: ReportViewProps) {
  const [iframeLoaded, setIframeLoaded] = useState(false);

  const hasEmbed = Boolean(dashboard.embedUrl && dashboard.embedUrl.trim().length > 0);
  const hasVideo = Boolean(dashboard.videoUrl && dashboard.videoUrl.trim().length > 0);

  useEffect(() => {
    setIframeLoaded(false);
  }, [dashboard.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onBack();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack]);

  return (
    <div className="flex h-screen w-full flex-col overflow-hidden bg-[#F7F6F3] text-[#18181B]">
      {/* Barre supérieure fine (48px) : retour et titre uniquement */}
      <header className="flex h-12 max-h-[48px] shrink-0 items-center gap-3.5 border-b border-[#E6E4DF] bg-[#F7F6F3] px-3 sm:px-4">
        <a
          href="#/"
          onClick={(e) => {
            if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
              e.preventDefault();
              onBack();
            }
          }}
          className="inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-md px-1.5 text-[13px] font-medium text-[#18181B] transition-opacity duration-150 hover:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#18181B]"
        >
          <ArrowLeft size={15} strokeWidth={1.75} aria-hidden="true" />
          <span>Tous les dashboards</span>
        </a>

        <span aria-hidden="true" className="h-3.5 w-px shrink-0 bg-[#DCD9D2]" />

        <h1 className="truncate text-[13px] font-normal text-[#6B7280]">
          {dashboard.title}
        </h1>
      </header>

      {/* Cadre du rapport occupant tout le reste de la fenêtre */}
      <main className="h-[calc(100vh-48px)] w-full p-3 sm:p-4">
        <div className="relative flex h-full w-full flex-col overflow-hidden rounded-md border border-[#E6E4DF] bg-[#FFFFFF]">
          {hasEmbed ? (
            <>
              {!iframeLoaded && (
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-[#FFFFFF]">
                  <span className="text-[13px] text-[#6B7280]">
                    Chargement du rapport Power BI...
                  </span>
                </div>
              )}
              <iframe
                title={dashboard.title}
                src={dashboard.embedUrl}
                onLoad={() => setIframeLoaded(true)}
                className="h-full w-full border-0"
                allowFullScreen
              />
            </>
          ) : hasVideo ? (
            <video
              src={dashboard.videoUrl}
              controls
              playsInline
              className="h-full w-full bg-[#FAFAF8] object-contain"
            />
          ) : (
            <>
              <div className="flex min-h-0 flex-1 items-center justify-center bg-[#FAFAF8] p-4 sm:p-6">
                <div className="aspect-[16/10] w-[min(100%,calc((100vh-166px)*1.6))] max-w-[1280px] overflow-hidden rounded-md border border-[#E6E4DF] bg-[#FFFFFF]">
                  <DashboardPreviewMedia
                    title={dashboard.title}
                    thumbnailUrl={dashboard.thumbnailUrl}
                    previewVariant={dashboard.previewVariant}
                    fit="contain"
                  />
                </div>
              </div>
              <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-[#E6E4DF] bg-[#FFFFFF] px-4 py-2 text-[12px] text-[#71717A]">
                <span>Aperçu hors ligne</span>
                <span>
                  Pour afficher le rapport interactif, collez l&apos;URL Power BI dans{' '}
                  <code className="font-mono text-[11.5px] text-[#18181B]">embedUrl</code>{' '}
                  ({dashboard.slug} · <code className="font-mono text-[11.5px] text-[#18181B]">src/data/dashboards.ts</code>)
                </span>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
