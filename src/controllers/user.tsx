// authentication related functions

import React, { createContext, ReactNode, useContext, useState } from 'react';
import { StorageKeys } from '../constants';
import { writeString } from '../utils/storage';
import { apiPost } from '../utils/api_client';
import { JSON_parse } from '../utils/converters';
import { AppRouter, routeReplace } from '@/services/router';

import { IUserState, userDefaultState } from '@/models/user';

//
//
// #### define and export the controller
export type LoginResponse = {
  firstname: string;
  token: string;
  refreshToken: string;
};

const saveUserDetails = async (tokenPair: string, username: string) => {
  await writeString(StorageKeys.AUTH_TOKEN_PAIR, tokenPair);
  await writeString(StorageKeys.USER_NAME, username);
};

export class UserController {
  state: IUserState = userDefaultState;
  updateUI: (newState: IUserState) => void = () => {};

  init(newState: IUserState, newUpdateUI: (newState: IUserState) => void) {
    this.state = newState;
    this.updateUI = newUpdateUI;
  }

  setState(newState: IUserState) {
    this.state = newState;
  }

  isAuthenticated = () => this.state.token.length > 5;

  // Returns empty string on signin success otherwise string provides reason
  signIn = async (email: string, pass: string): Promise<string> => {
    // Fake successful login
    const tokenPair2 = 'sjdasdakdadadad\tdfsdfsfsfsfdsf';
    const newState: IUserState = { firstname: 'John', email: 'john@example.com', token: tokenPair2 };

    this.state = newState;
    this.updateUI({ ...newState });

    await saveUserDetails(tokenPair2, 'John');
    // TODO: We currently don't have a API to call so this will always be true.
    // Remove this bit once we have a working tets API
    if (tokenPair2.length > 0) return '';

    const requestBody = { authLogin: { email, pass } };

    const response = await apiPost('/jsonql', requestBody, false);

    if (response === null) return 'Login failed(1)';

    const loginData = JSON_parse(response.result ?? '') as {
      authLogin: LoginResponse | string;
    };
    if (!loginData || typeof loginData.authLogin === 'string') {
      const errorMessage = typeof loginData.authLogin === 'string' ? loginData.authLogin : 'Unknown error';
      return errorMessage;
    }

    const loginDetails = loginData.authLogin;

    const tokenPair = `${loginDetails.token}\t${loginDetails.refreshToken}`;
    const newState2: IUserState = {
      firstname: loginDetails.firstname,
      email: email.toLowerCase(),
      token: tokenPair,
    };

    this.state = newState2;
    this.updateUI({ ...newState2 });

    await saveUserDetails(tokenPair, loginDetails.firstname);

    return '';
  };

  signOut = async (router: AppRouter) => {
    await saveUserDetails('', '');

    const newState: IUserState = { firstname: '', email: '', token: '' };
    this.state = newState;

    routeReplace(router, '/login');
  };
}

//
//
// #### Defining user context to keep state of user object
// Create the context
const UserContext = createContext(new UserController());

// export the hook for the context
export const useUser = () => useContext(UserContext);

// export the provider
export const UserContextProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState(userDefaultState);
  const values = new UserController();
  values.init(user, setUser);

  return <UserContext.Provider value={values}>{children}</UserContext.Provider>;
};
