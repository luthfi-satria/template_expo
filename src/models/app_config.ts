// Model to represent App Config state in memory

import { JSON_parse, JSON_stringify } from '@/utils/converters';

export interface IAppConfigState {
  isDarkMode: boolean;
  languageCode: string;
}

export const appConfigDefaultState: IAppConfigState = {
  isDarkMode: false,
  languageCode: 'en',
};

export class AppConfigClass {
  state = appConfigDefaultState;

  // Serialization functions in case you want to save the state to local storage or file

  // Converts from object to string
  fromJson = (input: string): IAppConfigState | null => {
    const unknownObject = JSON_parse(input);
    if (typeof unknownObject === 'string') return null;
    const userState = unknownObject as IAppConfigState;
    if (typeof (userState.isDarkMode) !== 'boolean' || typeof (userState.languageCode) !== 'string') return null;
    return userState;
  };

  // Converts from string to object
  toJson = (input: IAppConfigState): string => JSON_stringify(input);
}
