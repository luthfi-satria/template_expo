// All formatting and styling of components go here

import { View, ViewProps, ViewStyle } from 'react-native';

export const ButtonWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = { width: '50%' };

  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};
