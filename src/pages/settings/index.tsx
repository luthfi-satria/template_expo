// A dummy page that simply shows the name of the current route and a button to go to another route

import React from 'react';
import { Switch, Text, View } from 'react-native';

import { Button } from '@/components/button';
import { HeaderFooterLayout } from '@/components/layouts/header_footer_layout';
import { ButtonWrapper, ColumnLeft, ColumnRight, ContentWrapper, Label, Row, SectionLabel, Spacer } from './styles';
import { useAppConfig } from '@/controllers/app_config';
import { Picker, PickerItem } from '@/components/picker';
import { getRouter, routePush } from '@/services/router';
import { useUser } from '@/controllers/user';
import { getLocalizations } from '@/i18n/lang';

// const println = console.log;

const SettingOption = ({ label, children }: { label: string; children: React.JSX.Element }) => {
  return (
    <Row>
      <ColumnLeft>
        <Label>{label}</Label>
      </ColumnLeft>
      <ColumnRight>{children}</ColumnRight>
    </Row>
  );
};

// ### SettingsPage Component
export const SettingsPage = () => {
  const user = useUser();
  const userState = user.state;

  const AppConfig = useAppConfig();
  const appConfigState = AppConfig.state;

  const router = getRouter();

  const onChangeDarkMode = (newValue: boolean) => {
    AppConfig.setDarkMode(newValue);
  };

  const onChangeLanguage = (newLanguage: string) => {
    AppConfig.setLanguage(newLanguage);
  };

  const onPressAbout = () => {
    routePush(router, '/about');
  };

  const onPressLogout = async () => {
    await user.signOut(router);
  };

  const isAuthenticated = user.isAuthenticated();
  const lang = getLocalizations(appConfigState.languageCode);

  return (
    <HeaderFooterLayout justifyContent='center' alignItems='center' router={router} showMenu={false}>
      <ContentWrapper>
        <SectionLabel>App Configuration</SectionLabel>
        <SettingOption label='About'>
          <Button width={95} height={40} onPress={onPressAbout}>About</Button>
        </SettingOption>
        <SettingOption label={`Dark mode: ${appConfigState.isDarkMode}`}>
          <Switch value={appConfigState.isDarkMode} onValueChange={onChangeDarkMode} />
        </SettingOption>

        <SettingOption label={`Current language: ${appConfigState.languageCode}`}>
          <View>
            <Picker selectedValue={appConfigState.languageCode} onValueChange={onChangeLanguage}>
              <PickerItem label='Select language' value='' />
              <PickerItem label='English' value='en' />
              <PickerItem label='Spanish' value='es' />
              <PickerItem label='Hindi' value='hi' />
              <PickerItem label='French' value='fr' />
              <PickerItem label='Chinese' value='zh' />
            </Picker>
            <Text>{lang.you_speak_}</Text>
          </View>
        </SettingOption>

        <Spacer />

        <SectionLabel>User Details</SectionLabel>
        <SettingOption label='User name'>
          <Label>{`${isAuthenticated ? userState.firstname : 'Not authenticated'}`}</Label>
        </SettingOption>

        <SettingOption label='email'>
          <Label>{`${isAuthenticated ? userState.email : ' '}`}</Label>
        </SettingOption>

        <Spacer />

        {isAuthenticated && (
          <ButtonWrapper>
            <Button onPress={onPressLogout}>Logout</Button>
          </ButtonWrapper>
        )}
      </ContentWrapper>
    </HeaderFooterLayout>
  );
};
