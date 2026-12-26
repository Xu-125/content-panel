export type ContentCategory =
  | 'kol'
  | 'customer'
  | 'product'
  | 'career'
  | 'tutorial'
  | 'other';

export type MediaType = 'image' | 'video';

export type SubmissionType = 'document' | 'interview';

export interface SocialLink {
  platform: string;
  url: string;
}

export interface DocLink {
  title: string;
  url: string;
}

export interface ContentItem {
  id: string;
  title: string;
  summary: string;
  categories: ContentCategory[];
  coverUrl: string;
  socialLinks: SocialLink[];
  docLinks: DocLink[];
  publishDate: string;
  likeCount: number;
  liked: boolean;
  mediaType: MediaType;
}

export interface ContentListResponse {
  items: ContentItem[];
}

export interface ContentListQuery {
  category?: ContentCategory | 'all';
  keyword?: string;
  mediaType?: MediaType | 'all';
}

export interface LikeToggleResponse {
  liked: boolean;
  likeCount: number;
}

export interface SubmissionCreateRequest {
  submitType: SubmissionType;
  docUrl?: string;
  docUploadUrl?: string;
  practiceText?: string;
  contactInfo?: string;
}

export interface SubmissionCreateResponse {
  id: string;
  status: string;
}

export interface ContentAdminUpdateRequest {
  title?: string;
  categories?: ContentCategory[];
  docLinks?: DocLink[];
  mediaType?: MediaType;
}

export interface ContentAdminUpdateResponse {
  id: string;
  title: string;
  categories: ContentCategory[];
  docLinks: DocLink[];
  mediaType: MediaType;
}

export interface AdminStatusResponse {
  isAdmin: boolean;
}
