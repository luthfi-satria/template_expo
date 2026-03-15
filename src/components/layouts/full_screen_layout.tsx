// This file is a simple example of platform based source selection - this is the web platform code
// You will notice that the code for ImagePageWrapper is different

import React, { FC } from 'react';
import { ImageURISource, View, ViewProps, ViewStyle } from 'react-native';
import { SafeAreaView, SafeAreaViewProps } from 'react-native-safe-area-context';

import appTheme from '@/theme';

// types/interface
type FullScreenLayoutProps = ViewProps & {
  justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-between' | 'space-around' | undefined;
  alignItems?: 'center' | 'flex-start' | 'flex-end' | 'stretch' | undefined;
  backgroundImageSrc?: ImageURISource;
  resizeMode?: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center' | undefined;
};

type ImagePageWrapperProps = ViewProps & {
  source: ImageURISource;
  resizeMode: 'cover' | 'contain' | 'stretch' | 'repeat' | 'center' | undefined;
};

const PageWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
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

const ImagePageWrapper = (props: ImagePageWrapperProps) => {
  const { children, style, source, resizeMode, ...allProps } = props;

  const defaultStyle = {
    flex: 1,
    margin: 0,
    padding: 0,
  };

  // Use View component for web platform
  const webStyle: ViewStyle = {
    backgroundImage: `url(${source.uri})`,
    backgroundSize: resizeMode,
    backgroundRepeat: 'no-repeat',
  };

  return (
    <View style={[defaultStyle, webStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const ContentContainer = (props: SafeAreaViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle = { flex: 1 };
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
