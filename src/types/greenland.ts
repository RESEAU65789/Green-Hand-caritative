export type PageId =
  | 'accueil'
  | 'a-propos'
  | 'actions'
  | 'ecoles'
  | 'realisations'
  | 'galerie'
  | 'contact';

export type MediaAspect = '16:9' | '4:3' | '3:4' | '9:16';

export type ActionCategory =
  | 'education'
  | 'solidarite'
  | 'distributions'
  | 'rencontres';

export type GalleryCategory =
  | 'ecoles'
  | 'distributions'
  | 'equipe'
  | 'video';

export interface ValueItem {
  index: string;
  title: string;
  description: string;
}

export interface CharityAction {
  id: string;
  index: string;
  category: ActionCategory;
  categoryLabel: string;
  title: string;
  summary: string;
  emotionNote: string;
  imageUrl: string;
  imageAlt: string;
  imageAspect: MediaAspect;
  imagePosition?: 'top' | 'center';
}

export interface SchoolEntry {
  id: string;
  index: string;
  name: string;
  location: string;
  typeLabel: string;
  /** Nombre exact d'enfants ou d'élèves touchés (uniquement si confirmé) */
  reachedCount?: number;
  reachedUnit?: 'enfants touchés' | 'élèves touchés';
  boysCount?: number;
  girlsCount?: number;
}

export interface RealizationEntry {
  id: string;
  index: string;
  title: string;
  dateLabel: string;
  locationLabel: string;
  description: string;
  emotionQuote: string;
  imageUrl: string;
  imageAlt: string;
  imageAspect: MediaAspect;
  imagePosition?: 'top' | 'center';
  videoUrl?: string;
}

export interface GalleryItem {
  id: string;
  figureNumber: string;
  category: GalleryCategory;
  categoryLabel: string;
  title: string;
  caption: string;
  mediaType: 'image' | 'video';
  mediaUrl: string;
  posterUrl?: string;
  aspectRatio: MediaAspect;
  imagePosition?: 'top' | 'center';
}

export interface OfficialContactInfo {
  organizationName: string;
  addressLabel: string;
  email: string;
  phone: string;
  hoursLabel: string;
  socialNote: string;
}
