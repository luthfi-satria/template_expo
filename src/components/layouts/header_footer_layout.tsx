import React, { FC } from 'react';
import { Text, TextProps, TextStyle, View, ViewProps, ViewStyle } from 'react-native';

import { FullScreenLayout } from './full_screen_layout';
import { CommonHeader } from '@/components/common_header';
import { Button } from '@/components/button';
import appTheme from '@/theme';
import { AppRouter, routeCanGoBack, routePop, routePush } from '@/services/router';

// ### type/interface
type HeaderFooterLayoutProps = ViewProps & {
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-between' | 'space-around' | undefined;
  alignItems?: 'center' | 'flex-start' | 'flex-end' | 'stretch' | undefined;
  router?: AppRouter | undefined;
  showMenu?: boolean | undefined;
  showBack?: boolean | undefined;
};

// ### Styles
const ButtonText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const StyledBody = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    backgroundColor: theme.colors.primary,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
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
      <StyledBody style={[style, { justifyContent, alignItems }]}>
        {children}
      </StyledBody>
    </FullScreenLayout>
  );
};
