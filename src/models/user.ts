// Model to represent User state in memory

import { JSON_parse, JSON_stringify } from '@/utils/converters';

export interface IUserState {
  firstname: string;
  email: string;
  token: string;
}

export const userDefaultState: IUserState = {
  firstname: '',
  email: '',
  token: '',
};

export class UserClass {
  state = userDefaultState;

  // Serialization functions in case you want to save the state to local storage or file

  // Converts from object to string
  fromJson = (input: string): IUserState | null => {
    const unknownObject = JSON_parse(input);
    if (typeof unknownObject === 'string') return null;
    const userState = unknownObject as IUserState;
    if (typeof (userState.email) !== 'string' || typeof (userState.email) !== 'string') return null;
    return userState;
  };

  // converts from string to object
  toJson = (input: IUserState): string => JSON_stringify(input);
}
