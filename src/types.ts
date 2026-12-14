export interface VolumeGalleryPage {
  id: string;
  src: string;
  fallbackSrc: string;
  alt: string;
  title: string;
  contentSummary: string;
  biblicalContext: string;
  howToUse: string;
}

export interface VolumeGalleryItem {
  id: 'vol-1' | 'vol-2' | 'vol-3' | 'vol-4';
  volumeNumber: number;
  title: string;
  description: string;
  accentColor: string;
  pages: VolumeGalleryPage[];
}

export interface ComplementaryGuideItem {
  id: string;
  title: string;
  description: string;
  imageSrc: string;
  fallbackSrc?: string;
  originalPrice?: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}
