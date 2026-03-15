import { Text, TextProps, TextStyle, View, ViewProps, ViewStyle } from 'react-native';

import appTheme from '@/theme';

export const ContentWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    paddingTop: 0,
    paddingLeft: theme.spacing.medium,
    paddingBottom: 0,
    paddingRight: theme.spacing.medium,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const SectionLabel = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
    fontWeight: 'bold',
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

export const Label = (props: TextProps) => {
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

export const Row = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    flexDirection: 'row',
    maxHeight: 64,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderStyle: 'solid',
    borderColor: `${theme.colors.secondary}`,
    // borderTopWidth: 0,
    // borderLeftWidth: 0,
    // borderRightWidth: 0,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const ColumnLeft = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-start',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const ColumnRight = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'flex-end',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const ButtonWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: theme.spacing.extralarge,
    paddingRight: theme.spacing.extralarge,
    marginBottom: theme.spacing.medium,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const Spacer = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    height: theme.spacing.medium,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};
