import { Text, View } from 'react-native';
import appTheme from '../../theme';

export const TitleText = (props: any) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
    color: `${theme.colors.secondary}`,
    fontSize: theme.fontSizes.large,
    fontWeight: 'bold',
  };
  return (
    <Text style={{ ...defaultStyle, ...style }} {...allProps}>
      {children}
    </Text>
  );
};

export const NormalTextWrapper = (props: any) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
    flex: 1,
    padding: `${theme.spacing.medium}px`,
    justifyContent: 'center',
    textalign: 'center',
  };
  return (
    <View style={{ ...defaultStyle, ...style }} {...allProps}>
      {children}
    </View>
  );
};
