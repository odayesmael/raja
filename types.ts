
export enum ContentType {
  NOVEL = 'NOVEL',
  BOOK = 'BOOK',
  ARTICLE = 'ARTICLE',
  RESEARCH = 'RESEARCH'
}

export enum PublishStatus {
  DRAFT = 'DRAFT',
  PUBLISHED = 'PUBLISHED',
  HIDDEN = 'HIDDEN'
}

export interface ContentItem {
  id: string;
  title: string;
  type: ContentType;
  description: string;
  coverImage: string;
  author: string;
  year: number;
  rating: number;
  tags: string[];
  titleEn?: string;
  descriptionEn?: string;
  pagesEn?: string[];
  tagsEn?: string[];
  fullContent?: string;
  pages?: string[];
  externalUrl?: string;
  sourceName?: string;
  createdAt: Date;
  updatedAt: Date;
  status: PublishStatus;
}

export interface BookingSlot {
  id: string;
  date: string;
  time: string;
  type: 'LECTURE' | 'CONSULTATION' | 'WORKSHOP';
  available: boolean;
}

export interface AuthorProfile {
  name: string;
  bio: string;
  location: string;
  instagram: string;
  phone: string;
  roles: string[];
}

export interface DashboardStats {
  totalContent: number;
  totalNovels: number;
  totalResearch: number;
  totalArticles: number;
  totalBooks: number;
  totalViews: number;
  averageRating: number;
}

export interface SearchFilters {
  query: string;
  type: ContentType | 'ALL';
  yearFrom: number;
  yearTo: number;
  ratingMin: number;
  status: PublishStatus | 'ALL';
  tags: string[];
  sortBy: 'newest' | 'oldest' | 'rating' | 'views' | 'title';
}
