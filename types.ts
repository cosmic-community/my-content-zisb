// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

// Image/file metafield shape
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Pages
export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    headline?: string;
    content?: string;
    hero_image?: CosmicImage;
    seo_description?: string;
    published?: boolean;
  };
}

// Blog Posts
export interface BlogPost extends CosmicObject {
  type: 'blog-posts';
  metadata: {
    content?: string;
    excerpt?: string;
    featured_image?: CosmicImage;
    author?: string;
    publish_date?: string;
    seo_description?: string;
  };
}

// Social links shape
export interface SocialLinks {
  twitter?: string;
  facebook?: string;
  instagram?: string;
  linkedin?: string;
  github?: string;
  youtube?: string;
}

// Site Settings
export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    site_title?: string;
    tagline?: string;
    logo?: CosmicImage;
    contact_email?: string;
    social_links?: SocialLinks;
    footer_text?: string;
  };
}

// Generic Cosmic API response
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isPage(obj: CosmicObject): obj is Page {
  return obj.type === 'pages';
}

export function isBlogPost(obj: CosmicObject): obj is BlogPost {
  return obj.type === 'blog-posts';
}