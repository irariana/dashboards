import { useState } from 'react';
import type { PreviewVariant } from '../data/dashboards';

interface WireframeProps {
  variant?: PreviewVariant;
  className?: string;
}

/**
 * Aperçus vectoriels SVG minimalistes (ratio 16:10, viewBox 800x500)
 * conçus comme placeholders éditoriaux réalistes avant l'ajout de vos captures Power BI.
 */
export function DashboardWireframePreview({
  variant = 'default',
  className = 'w-full h-full',
}: WireframeProps) {
  switch (variant) {
    case 'crypto':
      return <CryptoWireframe className={className} />;
    case 'sncf':
      return <SncfWireframe className={className} />;
    case 'demographie':
      return <DemographieWireframe className={className} />;
    default:
      return <GenericWireframe className={className} />;
  }
}

interface PreviewMediaProps {
  title: string;
  thumbnailUrl?: string;
  previewVariant?: PreviewVariant;
  fit?: 'cover' | 'contain';
  className?: string;
}

export function DashboardPreviewMedia({
  title,
  thumbnailUrl,
  previewVariant = 'default',
  fit = 'cover',
  className = 'w-full h-full',
}: PreviewMediaProps) {
  const [imageError, setImageError] = useState(false);

  if (thumbnailUrl && !imageError) {
    return (
      <img
        src={thumbnailUrl}
        alt={`Aperçu du tableau de bord ${title}`}
        referrerPolicy="no-referrer"
        onError={() => setImageError(true)}
        className={`${className} ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
      />
    );
  }

  return <DashboardWireframePreview variant={previewVariant} className={className} />;
}

function CryptoWireframe({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Aperçu analytique Analyse Crypto en temps réel"
    >
      <rect width="800" height="500" fill="#FFFFFF" />

      {/* En-tête minimaliste du rapport */}
      <rect x="0" y="0" width="800" height="48" fill="#FAFAF8" />
      <line x1="0" y1="48" x2="800" y2="48" stroke="#ECEAE4" strokeWidth="1" />
      <text
        x="28"
        y="29"
        fill="#18181B"
        fontSize="13"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Flux Marchés Crypto · Binance
      </text>
      <rect x="614" y="14" width="52" height="20" rx="4" fill="#18181B" />
      <text
        x="640"
        y="28"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="10"
        fontWeight="500"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        24H
      </text>
      <rect x="674" y="14" width="44" height="20" rx="4" fill="#FFFFFF" stroke="#E2E0DA" />
      <text
        x="696"
        y="28"
        textAnchor="middle"
        fill="#71717A"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        7J
      </text>
      <rect x="726" y="14" width="46" height="20" rx="4" fill="#FFFFFF" stroke="#E2E0DA" />
      <text
        x="749"
        y="28"
        textAnchor="middle"
        fill="#71717A"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        30J
      </text>

      {/* Rangée de 4 cartes KPI */}
      {[
        { label: 'BTC / USDT', value: '94 280 $', delta: '+2,4 %', positive: true, x: 28 },
        { label: 'ETH / USDT', value: '3 412 $', delta: '+1,1 %', positive: true, x: 218 },
        { label: 'Volume 24h', value: '18,6 Md$', delta: '+6,8 %', positive: true, x: 408 },
        { label: 'Volatilité imp.', value: '42,3 %', delta: '-0,9 %', positive: false, x: 598 },
      ].map((kpi) => (
        <g key={kpi.label}>
          <rect
            x={kpi.x}
            y="66"
            width="174"
            height="72"
            rx="5"
            fill="#FAFAF8"
            stroke="#ECEAE4"
          />
          <text
            x={kpi.x + 14}
            y="88"
            fill="#71717A"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.label}
          </text>
          <text
            x={kpi.x + 14}
            y="120"
            fill="#18181B"
            fontSize="18"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.value}
          </text>
          <text
            x={kpi.x + 160}
            y="120"
            textAnchor="end"
            fill={kpi.positive ? '#2F6F4E' : '#9B3B3B'}
            fontSize="10.5"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.delta}
          </text>
        </g>
      ))}

      {/* Graphique principal : Courbe temps réel */}
      <rect x="28" y="154" width="496" height="318" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="44"
        y="179"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Évolution du cours & moyenne mobile (DAX)
      </text>
      <text
        x="508"
        y="179"
        textAnchor="end"
        fill="#A1A1AA"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Direct Lake · Fabric
      </text>

      {/* Grille horizontale */}
      {[216, 266, 316, 366, 416].map((y) => (
        <line
          key={y}
          x1="44"
          y1={y}
          x2="508"
          y2={y}
          stroke="#F1EFEA"
          strokeWidth="1"
        />
      ))}

      {/* Aire subtile sous la courbe */}
      <path
        d="M44 374 L92 362 L140 370 L188 332 L236 340 L284 294 L332 308 L380 264 L428 272 L476 232 L508 242 L508 416 L44 416 Z"
        fill="#F4F3EE"
      />
      {/* Courbe secondaire moyenne mobile */}
      <path
        d="M44 384 L140 364 L236 336 L332 306 L428 274 L508 256"
        stroke="#B8B5AD"
        strokeWidth="1.5"
        strokeDasharray="4 4"
      />
      {/* Courbe principale */}
      <path
        d="M44 374 L92 362 L140 370 L188 332 L236 340 L284 294 L332 308 L380 264 L428 272 L476 232 L508 242"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="508" cy="242" r="3.5" fill="#18181B" />

      {/* Barres de volume en bas du graphique */}
      {[54, 78, 102, 126, 150, 174, 198, 222, 246, 270, 294, 318, 342, 366, 390, 414, 438, 462, 486].map(
        (x, i) => {
          const heights = [18, 26, 14, 32, 22, 38, 28, 19, 34, 42, 24, 30, 46, 26, 35, 29, 41, 33, 27];
          const h = heights[i % heights.length];
          return (
            <rect
              key={x}
              x={x}
              y={452 - h}
              width="12"
              height={h}
              rx="1.5"
              fill={i === 12 || i === 16 ? '#18181B' : '#E6E4DF'}
            />
          );
        },
      )}

      {/* Panneau latéral droit : Répartition des paires */}
      <rect x="540" y="154" width="232" height="318" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="556"
        y="179"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Volume par paire
      </text>
      <line x1="556" y1="194" x2="756" y2="194" stroke="#F1EFEA" />

      {[
        { pair: 'BTC / USDT', share: '46 %', w: 168, y: 222 },
        { pair: 'ETH / USDT', share: '27 %', w: 118, y: 268 },
        { pair: 'SOL / USDT', share: '14 %', w: 72, y: 314 },
        { pair: 'BNB / USDT', share: '8 %', w: 46, y: 360 },
        { pair: 'XRP / USDT', share: '5 %', w: 30, y: 406 },
      ].map((row, idx) => (
        <g key={row.pair}>
          <text
            x="556"
            y={row.y}
            fill="#18181B"
            fontSize="11"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {row.pair}
          </text>
          <text
            x="756"
            y={row.y}
            textAnchor="end"
            fill="#71717A"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {row.share}
          </text>
          <rect x="556" y={row.y + 8} width="200" height="7" rx="3.5" fill="#F2F0EB" />
          <rect
            x="556"
            y={row.y + 8}
            width={row.w}
            height="7"
            rx="3.5"
            fill={idx === 0 ? '#18181B' : '#71717A'}
          />
        </g>
      ))}
    </svg>
  );
}

function SncfWireframe({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Aperçu analytique Rapport SNCF"
    >
      <rect width="800" height="500" fill="#FFFFFF" />

      {/* En-tête */}
      <rect x="0" y="0" width="800" height="48" fill="#FAFAF8" />
      <line x1="0" y1="48" x2="800" y2="48" stroke="#ECEAE4" strokeWidth="1" />
      <text
        x="28"
        y="29"
        fill="#18181B"
        fontSize="13"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Ponctualité & Trafic Ferroviaire · SNCF
      </text>
      <rect x="652" y="14" width="120" height="20" rx="4" fill="#FFFFFF" stroke="#E2E0DA" />
      <text
        x="712"
        y="28"
        textAnchor="middle"
        fill="#52525B"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Tous les axes · 2026
      </text>

      {/* 3 KPIs principaux */}
      {[
        { label: 'Taux de ponctualité global', value: '89,4 %', sub: 'Objectif 90,0 %', x: 28 },
        { label: 'Circulations analysées', value: '142 850', sub: 'TGV · Intercités · TER', x: 282 },
        { label: 'Retard moyen à l’arrivée', value: '11,2 min', sub: 'Sur trains en retard', x: 536 },
      ].map((kpi) => (
        <g key={kpi.label}>
          <rect x={kpi.x} y="66" width="236" height="78" rx="5" fill="#FAFAF8" stroke="#ECEAE4" />
          <text
            x={kpi.x + 16}
            y="89"
            fill="#71717A"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.label}
          </text>
          <text
            x={kpi.x + 16}
            y="120"
            fill="#18181B"
            fontSize="20"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.value}
          </text>
          <text
            x={kpi.x + 220}
            y="120"
            textAnchor="end"
            fill="#A1A1AA"
            fontSize="10"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.sub}
          </text>
        </g>
      ))}

      {/* Histogramme mensuel */}
      <rect x="28" y="160" width="460" height="312" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="44"
        y="186"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Régularité mensuelle par réseau
      </text>

      {[224, 276, 328, 380, 432].map((y) => (
        <line key={y} x1="44" y1={y} x2="472" y2={y} stroke="#F1EFEA" strokeWidth="1" />
      ))}

      {/* Ligne d'objectif 90% */}
      <line
        x1="44"
        y1="258"
        x2="472"
        y2="258"
        stroke="#71717A"
        strokeWidth="1"
        strokeDasharray="4 4"
      />

      {[
        { m: 'Jan', h: 162 },
        { m: 'Fév', h: 174 },
        { m: 'Mar', h: 184 },
        { m: 'Avr', h: 170 },
        { m: 'Mai', h: 158 },
        { m: 'Juin', h: 166 },
        { m: 'Juil', h: 146 },
        { m: 'Août', h: 154 },
        { m: 'Sep', h: 182 },
        { m: 'Oct', h: 188 },
        { m: 'Nov', h: 176 },
        { m: 'Déc', h: 168 },
      ].map((bar, i) => {
        const x = 52 + i * 35;
        return (
          <g key={bar.m}>
            <rect
              x={x}
              y={432 - bar.h}
              width="20"
              height={bar.h}
              rx="2.5"
              fill={i === 9 ? '#18181B' : '#D6D3CB'}
            />
            <text
              x={x + 10}
              y="452"
              textAnchor="middle"
              fill="#71717A"
              fontSize="9.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {bar.m}
            </text>
          </g>
        );
      })}

      {/* Tableau des causes & axes à droite */}
      <rect x="504" y="160" width="268" height="150" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="520"
        y="185"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Causes de retard
      </text>
      {[
        { label: 'Infrastructure réseau', pct: '34 %', w: 122, y: 212 },
        { label: 'Gestion trafic', pct: '26 %', w: 94, y: 242 },
        { label: 'Matériel roulant', pct: '21 %', w: 76, y: 272 },
        { label: 'Causes externes', pct: '19 %', w: 68, y: 298 },
      ].map((c, idx) => (
        <g key={c.label}>
          <text
            x="520"
            y={c.y}
            fill="#52525B"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {c.label}
          </text>
          <text
            x="756"
            y={c.y}
            textAnchor="end"
            fill="#18181B"
            fontSize="10.5"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {c.pct}
          </text>
          <rect
            x="644"
            y={c.y - 8}
            width={c.w * 0.65}
            height="6"
            rx="3"
            fill={idx === 0 ? '#18181B' : '#B8B5AD'}
          />
        </g>
      ))}

      <rect x="504" y="324" width="268" height="148" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="520"
        y="349"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Performance par axe TGV
      </text>
      {[
        { axe: 'Est Européen', val: '93,2 %', y: 378 },
        { axe: 'Nord', val: '90,8 %', y: 404 },
        { axe: 'Atlantique', val: '88,6 %', y: 430 },
        { axe: 'Sud-Est', val: '86,9 %', y: 456 },
      ].map((r) => (
        <g key={r.axe}>
          <line x1="520" y1={r.y - 16} x2="756" y2={r.y - 16} stroke="#F4F3EE" />
          <text
            x="520"
            y={r.y}
            fill="#52525B"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {r.axe}
          </text>
          <text
            x="756"
            y={r.y}
            textAnchor="end"
            fill="#18181B"
            fontSize="10.5"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {r.val}
          </text>
        </g>
      ))}
    </svg>
  );
}

function DemographieWireframe({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Aperçu analytique Démographie et Population en France"
    >
      <rect width="800" height="500" fill="#FFFFFF" />

      {/* En-tête */}
      <rect x="0" y="0" width="800" height="48" fill="#FAFAF8" />
      <line x1="0" y1="48" x2="800" y2="48" stroke="#ECEAE4" strokeWidth="1" />
      <text
        x="28"
        y="29"
        fill="#18181B"
        fontSize="13"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Démographie & Structure de la Population · France
      </text>
      <text
        x="772"
        y="29"
        textAnchor="end"
        fill="#71717A"
        fontSize="10.5"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Données INSEE · Schéma en étoile
      </text>

      {/* 4 KPIs démographiques */}
      {[
        { label: 'Population totale', value: '68,6 M', x: 28 },
        { label: 'Âge médian', value: '42,4 ans', x: 218 },
        { label: 'Espérance de vie', value: '82,9 ans', x: 408 },
        { label: 'Croissance annuelle', value: '+0,28 %', x: 598 },
      ].map((kpi) => (
        <g key={kpi.label}>
          <rect x={kpi.x} y="66" width="174" height="70" rx="5" fill="#FAFAF8" stroke="#ECEAE4" />
          <text
            x={kpi.x + 14}
            y="88"
            fill="#71717A"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.label}
          </text>
          <text
            x={kpi.x + 14}
            y="119"
            fill="#18181B"
            fontSize="18"
            fontWeight="600"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {kpi.value}
          </text>
        </g>
      ))}

      {/* Gauche : Pyramide des âges */}
      <rect x="28" y="152" width="366" height="320" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="44"
        y="177"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Pyramide des âges
      </text>
      <text
        x="148"
        y="200"
        textAnchor="middle"
        fill="#71717A"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Hommes
      </text>
      <text
        x="274"
        y="200"
        textAnchor="middle"
        fill="#71717A"
        fontSize="10"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Femmes
      </text>
      <line x1="211" y1="210" x2="211" y2="452" stroke="#E6E4DF" strokeWidth="1" />

      {[
        { age: '85+', l: 24, r: 44 },
        { age: '75-84', l: 58, r: 74 },
        { age: '65-74', l: 96, r: 108 },
        { age: '55-64', l: 118, r: 122 },
        { age: '45-54', l: 126, r: 128 },
        { age: '35-44', l: 120, r: 122 },
        { age: '25-34', l: 112, r: 110 },
        { age: '15-24', l: 116, r: 112 },
        { age: '0-14', l: 132, r: 126 },
      ].map((band, idx) => {
        const y = 218 + idx * 26;
        return (
          <g key={band.age}>
            <text
              x="44"
              y={y + 11}
              fill="#A1A1AA"
              fontSize="9.5"
              fontFamily="Plus Jakarta Sans, sans-serif"
            >
              {band.age}
            </text>
            <rect
              x={208 - band.l * 0.85}
              y={y}
              width={band.l * 0.85}
              height="14"
              rx="2"
              fill="#18181B"
            />
            <rect
              x={214}
              y={y}
              width={band.r * 0.85}
              height="14"
              rx="2"
              fill="#B8B5AD"
            />
          </g>
        );
      })}

      {/* Droite haut : Tendances natalité vs mortalité */}
      <rect x="410" y="152" width="362" height="154" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="426"
        y="177"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Naissances & Décès (2010–2026)
      </text>
      {[208, 240, 272].map((y) => (
        <line key={y} x1="426" y1={y} x2="756" y2={y} stroke="#F1EFEA" />
      ))}
      <path
        d="M426 206 L480 210 L534 218 L588 226 L642 238 L696 250 L756 258"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M426 276 L480 272 L534 268 L588 262 L642 252 L696 256 L756 252"
        stroke="#9CA3AF"
        strokeWidth="1.75"
        strokeDasharray="4 3"
        strokeLinecap="round"
      />

      {/* Droite bas : Principales régions */}
      <rect x="410" y="320" width="362" height="152" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <text
        x="426"
        y="345"
        fill="#18181B"
        fontSize="12"
        fontWeight="600"
        fontFamily="Plus Jakarta Sans, sans-serif"
      >
        Population par région
      </text>
      {[
        { reg: 'Île-de-France', val: '12,4 M', w: 156, y: 372 },
        { reg: 'Auvergne-Rhône-Alpes', val: '8,2 M', w: 108, y: 398 },
        { reg: 'Nouvelle-Aquitaine', val: '6,2 M', w: 84, y: 424 },
        { reg: 'Occitanie', val: '6,1 M', w: 82, y: 450 },
      ].map((r, i) => (
        <g key={r.reg}>
          <text
            x="426"
            y={r.y}
            fill="#52525B"
            fontSize="10.5"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {r.reg}
          </text>
          <rect
            x="568"
            y={r.y - 8}
            width={r.w}
            height="7"
            rx="3.5"
            fill={i === 0 ? '#18181B' : '#D6D3CB'}
          />
          <text
            x="756"
            y={r.y}
            textAnchor="end"
            fill="#18181B"
            fontSize="10.5"
            fontWeight="500"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            {r.val}
          </text>
        </g>
      ))}
    </svg>
  );
}

function GenericWireframe({ className }: { className: string }) {
  return (
    <svg
      viewBox="0 0 800 500"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="Aperçu analytique générique"
    >
      <rect width="800" height="500" fill="#FFFFFF" />
      <rect x="0" y="0" width="800" height="48" fill="#FAFAF8" />
      <line x1="0" y1="48" x2="800" y2="48" stroke="#ECEAE4" />
      <rect x="28" y="18" width="160" height="12" rx="3" fill="#E6E4DF" />
      {[28, 218, 408, 598].map((x) => (
        <g key={x}>
          <rect x={x} y="66" width="174" height="72" rx="5" fill="#FAFAF8" stroke="#ECEAE4" />
          <rect x={x + 14} y="82" width="70" height="8" rx="2" fill="#E6E4DF" />
          <rect x={x + 14} y="106" width="96" height="16" rx="3" fill="#18181B" />
        </g>
      ))}
      <rect x="28" y="156" width="744" height="316" rx="5" fill="#FFFFFF" stroke="#ECEAE4" />
      <path
        d="M56 410 L180 364 L304 382 L428 296 L552 320 L676 238 L744 252"
        stroke="#18181B"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
