// Multi language support.  Ensure the language file keys are sorted alphabetically

import en from './en';
import es from './es';
import hi from './hi';
import fr from './fr';

export const getLocalizations = (languageCode: string) => {
  switch (languageCode) {
    case 'es':
      return es;
    case 'hi':
      return hi;
    case 'fr':
      return fr;
    default:
      return en;
  }
};
