// standard app button

import React from 'react';
import { Text, TouchableOpacity, TouchableOpacityProps, useWindowDimensions } from 'react-native';

import appTheme from '@/theme';
import { getDesignRatio } from '@/utils/screen';

// ### Type / interface
type StyledButtonProps = TouchableOpacityProps & { color?: string; backgroundColor?: string, width?: number, height?: number };

// ### Styles
const StyledButton = (props: any) => {
  const wd = useWindowDimensions()
  const dRatio = getDesignRatio(wd);

  const { width, height, children, style, backgroundColor, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
    paddingTop: theme.spacing.small,
    paddingBottom: theme.spacing.small,
    paddingLeft: theme.spacing.small,
    paddingRight: theme.spacing.small,
    backgroundColor: backgroundColor ? backgroundColor : theme.colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: theme.borderRadius.small,
  };

  const sizeOverride = {
    width: width ? dRatio * width : undefined,
    height: height ? dRatio * height : undefined,
  }

  return (
    <TouchableOpacity style={{ ...defaultStyle, ...style,  ...sizeOverride }} {...allProps}>
      {children}
    </TouchableOpacity>
  );
};

const ButtonText = (props: any) => {
  const { children, style, color, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle = {
    color: color ? color : theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
  };
  return (
    <Text style={{ ...defaultStyle, ...style }} {...allProps}>
      {children}
    </Text>
  );
};

// ### Button Component
export const Button = ({ width, height, color, backgroundColor, ...props }: StyledButtonProps) => {
  const wd = useWindowDimensions();

  return (
    <StyledButton width={width} height={height} onPress={props.onPress} backgroundColor={backgroundColor}>
      {typeof props.children === 'string' ? <ButtonText color={color}>{props.children}</ButtonText> : props.children}
    </StyledButton>
  );
};
