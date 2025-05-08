// All formatting and styling of components go here

import { View } from 'react-native';

export const ButtonWrapper = (props: any) => {
  const { children, style, ...allProps } = props;
  const defaultStyle = {
    width: '50%',
  };

  return (
    <View style={{ ...defaultStyle, ...style }} {...allProps}>
      {children}
    </View>
  );
};
