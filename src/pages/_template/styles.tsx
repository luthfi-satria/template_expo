import { Text, TextProps, TextStyle, View, ViewProps, ViewStyle } from 'react-native';
import appTheme from '../../theme';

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
