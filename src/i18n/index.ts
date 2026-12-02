import { en } from './en';
import { fr } from './fr';

export type Lang = 'en' | 'fr';

export function getTranslations(lang: Lang) {
  return lang === 'fr' ? fr : en;
}
