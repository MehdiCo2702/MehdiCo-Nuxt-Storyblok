// types/gallery.ts

export interface GalleryImage {
  id: number | string;  // Unique identifier for the image
  src: string;          // Source URL for the full image
  alt?: string;         // Alt text for accessibility
  thumbnail?: string;   // Optional thumbnail URL (falls back to src if not provided)
}

export interface GalleryOptions {
  initialIndex?: number;  // Starting image index (default: 0)
  autoplay?: boolean;     // Enable autoplay (default: false)
  interval?: number;      // Autoplay interval in ms (default: 5000)
  transition?: 'fade' | 'slide';  // Transition effect (default: 'fade')
}