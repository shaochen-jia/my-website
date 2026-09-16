import type { Lang } from "../../lib/i18n";
import { siteEn, siteZh } from "./site";
import { orderEn, orderZh } from "./order-reporting";
import { moodleCaseEn, moodleCaseZh } from "./moodle-case";
import { productEn, productZh } from "./moodle-product";

/**
 * One lookup per language, assembled from the per-page dictionaries.
 *
 * Views take a `lang` and read `copy(lang).home.…`. Nothing imports a language
 * file directly, so adding a third language is a change in this file plus one
 * new set of dictionaries — not a change in every component.
 */
export const COPY = {
  en: { site: siteEn, order: orderEn, moodleCase: moodleCaseEn, product: productEn },
  zh: { site: siteZh, order: orderZh, moodleCase: moodleCaseZh, product: productZh },
} as const;

export function copy(lang: Lang) {
  return COPY[lang];
}

export type { Lang };
