// This file is a simple example of platform based source selection - this is the native code (IOS/Android)
// You will notice that the code for ImagePageWrapper is different

import React, { FC } from 'react';
import { ImageBackground, ImageBackgroundProps, ImageSourcePropType, View, ViewProps, ViewStyle } from 'react-native';
import { SafeAreaView, SafeAreaViewProps } from 'react-native-safe-area-context';

import appTheme from '@/theme';

// types/interface
type FullScreenLayoutProps = ViewProps & {
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-between' | 'space-around';
  alignItems?: 'center' | 'flex-start' | 'flex-end' | 'stretch';
  backgroundImageSrc?: ImageSourcePropType;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center';
};

const PageWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    margin: 0,
    padding: 0,
    backgroundColor: theme.colors.primary,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const ImagePageWrapper = (props: ImageBackgroundProps) => {
  const { children, style, source, resizeMode, ...allProps } = props;

  const defaultStyle: ViewStyle = {
    flex: 1,
    margin: 0,
    padding: 0,
  };

  return (
    <ImageBackground source={source} resizeMode={resizeMode} style={[defaultStyle, style]} {...allProps}>
      {children}
    </ImageBackground>
  );
};

const ContentContainer = (props: SafeAreaViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = { flex: 1 };
  return (
    <SafeAreaView style={[defaultStyle, style]} {...allProps}>
      {children}
    </SafeAreaView>
  );
};

export const FullScreenLayout: FC<FullScreenLayoutProps> = ({
  children,
  backgroundImageSrc,
  resizeMode,
  justifyContent = 'center',
  alignItems = 'center',
  style,
}) => {
  if (backgroundImageSrc) {
    return (
      <ImagePageWrapper source={backgroundImageSrc} resizeMode={resizeMode} style={style}>
        <ContentContainer style={{ justifyContent, alignItems }}>{children}</ContentContainer>
      </ImagePageWrapper>
    );
  }
  return (
    <PageWrapper style={style}>
      <ContentContainer style={{ justifyContent, alignItems }}>{children}</ContentContainer>
    </PageWrapper>
  );
};
