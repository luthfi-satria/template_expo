// This file defines the controller for the AppConfig model

import { appConfigDefaultState, IAppConfigState } from '@/models/app_config';
import React, { createContext, ReactNode, useContext, useState } from 'react';

//
//
// #### define and export the controller
export class AppConfigController {
  state: IAppConfigState = appConfigDefaultState;
  updateUI: (newState: IAppConfigState) => void = () => {};

  init(newState: IAppConfigState, newUpdateUI: (newState: IAppConfigState) => void) {
    this.state = newState;
    this.updateUI = newUpdateUI;
  }

  setState(newState: IAppConfigState) {
    this.state = newState;
  }

  setDarkMode(newMode: boolean) {
    this.state.isDarkMode = newMode;
    // refresh  UI
    this.updateUI({ ...this.state });
  }

  setLanguage(newLanguage: string) {
    this.state.languageCode = newLanguage;
    // refresh  UI
    this.updateUI({ ...this.state });
  }
}

//
//
// #### Create the context and hook
// Create the context
const AppConfigContext = createContext(new AppConfigController());

// export the hook for the context
export const useAppConfig = () => useContext(AppConfigContext);

// export the provider
export const AppConfigContextProvider = ({ children }: { children: ReactNode }) => {
  const [appConfig, setAppConfig] = useState(appConfigDefaultState);
  const values = new AppConfigController();
  values.init(appConfig, setAppConfig);

  return <AppConfigContext.Provider value={values}>{children}</AppConfigContext.Provider>;
};
