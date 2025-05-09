import React from 'react';
import { useWindowDimensions } from 'react-native';

import { Button } from '@/components/button';
import { ButtonWrapper, IntroText, NormalTextWrapper, TitleText } from './styles';
import { useAppConfig } from '@/controllers/app_config';
import { HeaderFooterLayout } from '@/components/layouts/header_footer_layout';
import { getScreenType } from '@/utils/screen';

export const AboutPage = () => {
  const wd = useWindowDimensions();
  const { isMobile, isTablet } = getScreenType(wd);

  const AppConfig = useAppConfig();
  const AppConfigState = AppConfig.state;

  const onPressNext = () => {
    AppConfig.setLanguage('es');
  };

  return (
    <HeaderFooterLayout justifyContent='center' alignItems='center' showMenu={false}>
      <TitleText>About App</TitleText>
      <NormalTextWrapper>
        <IntroText>
          Made in Australia
          {'\n\n'}
          From locally grown ingredients and {AppConfigState.languageCode}
        </IntroText>
        {isTablet ? <IntroText>Tailored for your tablet</IntroText> : null}
        {isMobile ? <IntroText>Tailored for your mobile</IntroText> : null}
      </NormalTextWrapper>
      <ButtonWrapper>
        <Button onPress={onPressNext}>Go Spanish</Button>
      </ButtonWrapper>
    </HeaderFooterLayout>
  );
};
