import type { MediaAttribution } from "./media";
import type { MicrobialClassificationEntry } from "./microbialClassification";

type MicrobialClassificationImageId = MicrobialClassificationEntry["id"];

export const MICROBIAL_CLASSIFICATION_IMAGES: Partial<
  Record<MicrobialClassificationImageId, string>
> = {};

export const MICROBIAL_CLASSIFICATION_IMAGE_ATTRIBUTIONS: Partial<
  Record<MicrobialClassificationImageId, MediaAttribution>
> = {};

export const MICROBIAL_CLASSIFICATION_IMAGE_CAPTIONS: Partial<
  Record<MicrobialClassificationImageId, string>
> = {};

export function getMicrobialClassificationImageForId(
  id: string,
): string | undefined {
  return MICROBIAL_CLASSIFICATION_IMAGES[id as MicrobialClassificationImageId];
}

export function getMicrobialClassificationImageAttributionForId(
  id: string,
): MediaAttribution | undefined {
  return MICROBIAL_CLASSIFICATION_IMAGE_ATTRIBUTIONS[
    id as MicrobialClassificationImageId
  ];
}

export function getMicrobialClassificationImageCaptionForId(
  id: string,
): string | undefined {
  return MICROBIAL_CLASSIFICATION_IMAGE_CAPTIONS[
    id as MicrobialClassificationImageId
  ];
}
