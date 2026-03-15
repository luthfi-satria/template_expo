import { Image, ImageProps, ImageStyle, Text, TextProps, TextStyle, View, ViewProps, ViewStyle } from 'react-native';
import appTheme from '../../theme';

// import styled from 'styled-components/native';

export const TitleText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: `${theme.colors.secondary}`,
    fontSize: theme.fontSizes.large,
    fontWeight: 'bold',
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

export const NormalTextWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    padding: theme.spacing.medium,
    justifyContent: 'center',
    alignItems: 'center',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const LogoWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    flex: 1,
    flexDirection: 'row',
    maxHeight: 100,
    justifyContent: 'center',
    alignItems: 'center',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const LogoImage = (props: ImageProps) => {
  const { style, ...allProps } = props;
  const defaultStyle: ImageStyle = {
    width: 80,
    height: 80,
  };
  return <Image style={[defaultStyle, style]} {...allProps} />;
};

export const ButtonWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    width: '100%',
    padding: theme.spacing.medium,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const IntroText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
    paddingHorizontal: theme.spacing.medium,
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};
