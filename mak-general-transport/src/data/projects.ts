import { publishedOnly, visible, type Gated, type Localized } from "./gate";

/** Approved case studies only. Empty until the client supplies verified scope/results. */
export type Project = Gated & {
  id: string;
  slug: string;
  title: Localized;
  summary: Localized;
  scope: Localized;
  result?: Localized;
  industry?: string;
  service?: string;
  images: readonly { src: string; alt: Localized; caption?: Localized }[];
};

/** Real photos/videos only (approved, permission held). */
export type GalleryItem = Gated & {
  id: string;
  kind: "photo" | "video";
  src: string;
  poster?: string;
  alt: Localized;
  caption?: Localized;
};

export const projects: readonly Project[] = [];
export const galleryItems: readonly GalleryItem[] = [];

export const visibleProjects = () => visible(projects);
export const visibleGallery = () => visible(galleryItems);
export const hasPublishedProjects = () => publishedOnly(projects).length > 0;
export const hasPublishedGallery = () => publishedOnly(galleryItems).length > 0;
