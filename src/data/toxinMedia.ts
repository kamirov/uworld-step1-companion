import type { MediaAttribution } from "./media";
import type { ToxinEntry } from "./toxins";

type ToxinImageId = ToxinEntry["id"];

export const TOXIN_IMAGES: Partial<Record<ToxinImageId, string>> = {};

export const TOXIN_IMAGE_ATTRIBUTIONS: Partial<
  Record<ToxinImageId, MediaAttribution>
> = {};

export const TOXIN_IMAGE_CAPTIONS: Partial<Record<ToxinImageId, string>> = {};

export function getToxinImageForId(id: string): string | undefined {
  return TOXIN_IMAGES[id as ToxinImageId];
}

export function getToxinImageAttributionForId(
  id: string,
): MediaAttribution | undefined {
  return TOXIN_IMAGE_ATTRIBUTIONS[id as ToxinImageId];
}

export function getToxinImageCaptionForId(id: string): string | undefined {
  return TOXIN_IMAGE_CAPTIONS[id as ToxinImageId];
}
