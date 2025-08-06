import React, { FC } from 'react';
import { Text, View, ViewProps } from 'react-native';

import { FullScreenLayout } from './full_screen_layout';
import { CommonHeader } from '@/components/common_header';
import { Button } from '@/components/button';
import appTheme from '@/theme';
import { AppRouter, routeCanGoBack, routePop, routePush } from '@/services/router';

// ### type/interface
type ExtraHeaderFooterLayoutProps = {
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-between' | 'space-around';
  alignItems?: 'center' | 'flex-start' | 'flex-end' | 'stretch';
  router?: AppRouter;
  showMenu?: boolean;
  showBack?: boolean;
};
type HeaderFooterLayoutProps = ViewProps & ExtraHeaderFooterLayoutProps;

// ### Styles
const ButtonText = (props: any) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
  };
  return (
    <Text style={{ ...defaultStyle, ...style }} {...allProps}>
      {children}
    </Text>
  );
};

const StyledBody = (props: any) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
    flex: 1,
    backgroundColor: theme.colors.primary,
  };
  return (
    <View style={{ ...defaultStyle, ...style }} {...allProps}>
      {children}
    </View>
  );
};

// ### HeaderFooterLayout Component
export const HeaderFooterLayout: FC<HeaderFooterLayoutProps> = ({
  style,
  children,
  justifyContent = 'center',
  alignItems = 'center',
  router,
  showBack = true,
  showMenu = true,
}) => {
  const theme = appTheme;

  const onPressBack = () => {
    if (router && routeCanGoBack(router)) routePop(router);
  };

  const onPressMenu = () => {
    if (router) routePush(router, '/settings');
  };

  const showGoBack = router && routeCanGoBack(router) && showBack;
  // only show menu button if not in settings screen
  const showMenuButton = showMenu;

  const BACKBUTTON_UICON = '\u304F';
  const MENUBUTTON_UICON = '\u2630';

  return (
    <FullScreenLayout>
      <CommonHeader
        itemLeft={showGoBack
          ? (
            <Button backgroundColor={theme.colors.primary} onPress={onPressBack}>
              <ButtonText>{BACKBUTTON_UICON}</ButtonText>
            </Button>
          )
          : null}
        itemCenter={<ButtonText></ButtonText>}
        itemRight={showMenuButton
          ? (
            <Button backgroundColor={theme.colors.primary} onPress={onPressMenu}>
              <ButtonText>{MENUBUTTON_UICON}</ButtonText>
            </Button>
          )
          : null}
      />
      <StyledBody justifyContent={justifyContent} alignItems={alignItems} style={style}>
        {children}
      </StyledBody>
    </FullScreenLayout>
  );
};
