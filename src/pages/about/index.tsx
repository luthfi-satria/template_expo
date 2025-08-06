import React from 'react';
import { useWindowDimensions } from 'react-native';

import { Button } from '@/components/button';
import { ButtonWrapper, IntroText, NormalTextWrapper, TitleText } from './styles';
import { useAppConfig } from '@/controllers/app_config';
import { HeaderFooterLayout } from '@/components/layouts/header_footer_layout';
import { getScreenType } from '@/utils/screen';
import { getRouter, routePop } from '@/services/router';

export const AboutPage = () => {
  const wd = useWindowDimensions();
  const { isMobile, isTablet } = getScreenType(wd);

  const AppConfig = useAppConfig();
  const AppConfigState = AppConfig.state;
  const router = getRouter();

  const onPressNext = () => {
    AppConfig.setLanguage('es');
  };

  const onPressClose = () => {
    routePop(router);
  };

  return (
    <HeaderFooterLayout justifyContent='center' alignItems='center' showMenu={false} showBack={true}>
      <TitleText>About App</TitleText>
      <NormalTextWrapper>
        <IntroText>
          Made in Australia
          {'\n\n'}
          From locally grown ingredients and
        </IntroText>
        {isTablet ? <IntroText>Tailored for your tablet</IntroText> : null}
        {isMobile ? <IntroText>Tailored for your mobile</IntroText> : null}
        <IntroText>Current language: {AppConfigState.languageCode}</IntroText>
      </NormalTextWrapper>
      <ButtonWrapper>
        <Button onPress={onPressNext}>Go Spanish</Button>
      </ButtonWrapper>
      <ButtonWrapper>
        <Button onPress={onPressClose}>Close</Button>
      </ButtonWrapper>
    </HeaderFooterLayout>
  );
};
