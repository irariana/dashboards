/**
 * Configuration centralisée des tableaux de bord Power BI.
 *
 * COMMENT AJOUTER OU MODIFIER UN RAPPORT :
 * 1. Dupliquez un objet dans le tableau `DASHBOARDS` ci-dessous.
 * 2. Définissez un `slug` unique (utilisé dans l'URL : #/rapport/<slug>).
 * 3. Collez votre lien d'intégration Power BI (« Publier sur le web ») dans `embedUrl`.
 *    Exemple : "https://app.powerbi.com/view?r=eyJrIjoi..."
 * 4. Optionnel : ajoutez une capture d'écran (ratio 16:10 recommandé) dans `public/previews/`
 *    et renseignez `thumbnailUrl: "./previews/mon-dashboard.png"`.
 *    Si `thumbnailUrl` est vide, un aperçu vectoriel minimaliste est affiché automatiquement.
 * 5. Optionnel : si le rapport n'est pas encore publié sur Power BI, vous pouvez renseigner
 *    `videoUrl: "./videos/demo.mp4"` pour afficher une démonstration vidéo en plein écran.
 */

export type PreviewVariant = 'crypto' | 'sncf' | 'demographie' | 'default';

export interface DashboardItem {
  /** Identifiant unique du dashboard */
  id: string;
  /** Segment utilisé dans l'URL hash (#/rapport/<slug>) */
  slug: string;
  /** Titre affiché dans la galerie et la barre du rapport */
  title: string;
  /** Catégorie principale affichée sous l'aperçu */
  category: string;
  /** Année de réalisation */
  year: number;
  /** Outils et mots-clés utilisés pour la recherche et les filtres (ex. Microsoft Fabric) */
  tags: string[];
  /** Lien iframe Power BI (« Publier sur le web »). Laisser vide si non publié. */
  embedUrl?: string;
  /** Chemin vers une capture HD (ex. "./previews/crypto.png"). Optionnel. */
  thumbnailUrl?: string;
  /** Chemin vers une vidéo de démonstration (ex. "./videos/crypto.mp4"). Optionnel. */
  videoUrl?: string;
  /** Aperçu SVG wireframe utilisé par défaut si `thumbnailUrl` n'est pas renseigné */
  previewVariant?: PreviewVariant;
}

/**
 * Filtres affichés dans la barre d'outils de la galerie.
 * Chaque filtre compare la catégorie principale ainsi que la liste `tags`
 * (ce qui permet par exemple de filtrer sur l'outil transversal "Microsoft Fabric").
 */
export const DASHBOARD_FILTERS: readonly string[] = [
  'Tous',
  'Finance / Crypto',
  'Transport',
  'Démographie',
  'Énergie',
  'Microsoft Fabric',
];

export const DASHBOARDS: DashboardItem[] = [
  {
    id: 'crypto-realtime',
    slug: 'analyse-crypto-temps-reel',
    title: 'Analyse Crypto en temps réel',
    category: 'Finance / Crypto',
    year: 2026,
    tags: ['Power BI', 'Microsoft Fabric', 'DAX', 'API Binance'],
    embedUrl:
      'https://app.fabric.microsoft.com/reportEmbed?reportId=ecc81e07-ea9e-4d5f-9719-2b27bcc1dc54&autoAuth=true&ctid=bc20447d-8952-4acd-83e4-5d68b5ece46f',
    thumbnailUrl: './assets/aistudio/image_4362ad31.png',
    videoUrl: '',
    previewVariant: 'crypto',
  },
  {
    id: 'rapport-sncf',
    slug: 'rapport-sncf',
    title: 'Rapport SNCF',
    category: 'Transport',
    year: 2025,
    tags: ['Power BI', 'Modélisation BI'],
    embedUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiMTYyN2FjOTQtYTMwMC00OTM2LThlZDAtYThiMjQ4MjEzNWM0IiwidCI6ImJjMjA0NDdkLTg5NTItNGFjZC04M2U0LTVkNjhiNWVjZTQ2ZiIsImMiOjh9&pageName=db0f0d6574676b3100c0',
    thumbnailUrl: './assets/aistudio/image_9426b6dc.png',
    videoUrl: '',
    previewVariant: 'sncf',
  },
  {
    id: 'demographie-france',
    slug: 'demographie-population-france',
    title: 'Démographie & Population en France',
    category: 'Démographie',
    year: 2026,
    tags: ['Power BI', 'Microsoft Fabric', 'Schéma en étoile'],
    embedUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiZjdiN2M3OTMtOTFlYS00NjZjLTgwNmEtZTFkOGU5MmNlNzY2IiwidCI6ImJjMjA0NDdkLTg5NTItNGFjZC04M2U0LTVkNjhiNWVjZTQ2ZiIsImMiOjh9',
    thumbnailUrl: './assets/aistudio/image_277e9dc0.png',
    videoUrl: '',
    previewVariant: 'demographie',
  },
  {
    id: 'marche-carburants',
    slug: 'analyse-marche-carburants',
    title: 'Analyse du marché des carburants',
    category: 'Énergie',
    year: 2026,
    tags: ['Power BI', 'Cartographie', 'Open Data', 'Carburants'],
    embedUrl:
      'https://app.powerbi.com/view?r=eyJrIjoiZTY2NDY3ZGItNGYzMi00M2IwLThiOWYtMGQwODBhY2FmZWJhIiwidCI6ImJjMjA0NDdkLTg5NTItNGFjZC04M2U0LTVkNjhiNWVjZTQ2ZiIsImMiOjh9',
    thumbnailUrl: './assets/aistudio/image_a11fb7de.png',
    videoUrl: '',
    previewVariant: 'default',
  },
];
