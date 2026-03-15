import React from 'react';
import { View, ViewProps, ViewStyle } from 'react-native';
import appTheme from '../theme';

interface CommonHeaderProps {
  itemLeft?: React.ReactElement | null;
  itemCenter?: React.ReactElement | null;
  itemRight?: React.ReactElement | null;
}

export const HeaderWrapper = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    width: '100%',
    height: 64,
    paddingHorizontal: 5,
    paddingVertical: 0,
    margin: 0,
    flexDirection: 'row',
    backgroundColor: theme.colors.primary,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const HeaderLeft = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const HeaderCenter = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    flex: 4,
    justifyContent: 'center',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const HeaderRight = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const defaultStyle: ViewStyle = {
    flex: 1,
    justifyContent: 'center',
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const CommonHeader = ({ itemLeft, itemCenter, itemRight }: CommonHeaderProps) => {
  return (
    <HeaderWrapper>
      <HeaderLeft>{itemLeft}</HeaderLeft>
      <HeaderCenter>{itemCenter}</HeaderCenter>
      <HeaderRight>{itemRight}</HeaderRight>
    </HeaderWrapper>
  );
};
