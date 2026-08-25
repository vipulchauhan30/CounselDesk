/**
 * Formats a clean, high-resolution Unsplash image URL with dynamic dimensions and compression parameters.
 * Uses images.unsplash.com directly for fast, reliable delivery.
 * 
 * @param photoId The Unsplash photo identifier (e.g., "photo-1589829545856-d10d557cf95f")
 * @param width The target width (default: 800)
 * @param height The target height (optional)
 * @returns The formatted Unsplash image URL
 */
export function getUnsplashUrl(photoId?: string | null, width: number = 800, height?: number): string {
  if (!photoId || typeof photoId !== "string" || photoId.trim() === "") {
    return "/images/hero/courtroom.jpg";
  }

  const cleanPhotoId = photoId.trim();

  // If already a full URL or a relative local path, return as is
  if (cleanPhotoId.startsWith("http://") || cleanPhotoId.startsWith("https://") || cleanPhotoId.startsWith("/")) {
    return cleanPhotoId;
  }

  // Base URL for Unsplash Source
  let url = `https://images.unsplash.com/${cleanPhotoId}?auto=format&fit=crop&q=80&w=${width}`;

  if (height) {
    url += `&h=${height}`;
  }

  return url;
}

/**
 * Fallback list of professional Unsplash image IDs by category if searching fails.
 */
export const CATEGORY_IMAGES = {
  hero: "photo-1497366216548-37526070297c", // Boardroom setting
  lawyer: "photo-1589829545856-d10d557cf95f", // Scale of Justice
  accountant: "photo-1454165804606-c3d57bc86b40", // Spreadsheet/laptop work
  consultant: "photo-1551836022-d5d88e9218df", // Business consulting meeting
  testimonialFallback: "photo-1507003211169-0a1dd7228f2d", // Professional headshot
  articlesFallback: "photo-1582407947304-fd86f028f716", // Professional real estate
};
