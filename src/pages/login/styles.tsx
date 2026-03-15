// import styled from 'styled-components/native';
import { Text, TextProps, TextStyle, View, ViewProps, ViewStyle } from 'react-native';
import appTheme from '../../theme';

export const LoginFormWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    padding: theme.spacing.medium,
    justifyContent: 'center',
    alignItems: 'center',
    gap: theme.spacing.medium,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const UnicodeIcon = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: TextStyle = {
    fontSize: 60,
    color: 'green',
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

export const ButtonTextWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.small,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const ButtonText = (props: TextProps) => {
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

export const ErrorText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.accent,
    fontSize: theme.fontSizes.medium,
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

export const SubmitButtonWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    width: '50%',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};
