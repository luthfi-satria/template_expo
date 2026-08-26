import React, { FC } from 'react';
import { Pressable, PressableProps, Text, TextProps, TextStyle, View, ViewProps, ViewStyle } from 'react-native';

import appTheme from '@/theme';

// ### Types
export type DrawerMenuItem = {
  label: string;
  path: string;
};

type DrawerMenuProps = {
  isOpen: boolean;
  activePath: string;
  items: DrawerMenuItem[];
  onClose: () => void;
  onPressItem: (path: string) => void;
};

type DrawerPressableProps = Omit<PressableProps, 'style'> & {
  style?: ViewStyle | ViewStyle[];
};

// ### Sub-components
const DrawerOverlay = (props: ViewProps) => {
  const { children, style, ...allProps } = props;

  const defaultStyle: ViewStyle = {
    position: 'absolute',
    top: 64,
    right: 0,
    bottom: 0,
    left: 0,
    flexDirection: 'row',
    zIndex: 10,
  };

  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const DrawerBackdrop = (props: DrawerPressableProps) => {
  const { style, ...allProps } = props;

  const defaultStyle: ViewStyle = {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  };

  return <Pressable style={[defaultStyle, style]} {...allProps} />;
};

const DrawerPanel = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    width: '100%',
    paddingVertical: theme.spacing.medium,
    paddingHorizontal: theme.spacing.medium,
    backgroundColor: '#fffffff0',
    borderTopLeftRadius: theme.borderRadius.medium,
    borderBottomLeftRadius: theme.borderRadius.medium,
    shadowColor: theme.colors.shades.black,
    shadowOffset: { width: -6, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: theme.borderRadius.medium,
    elevation: 8,
  };

  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const DrawerTitle = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.large,
    fontWeight: 'bold',
    marginBottom: theme.spacing.medium,
  };

  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const DrawerItemButton = (props: DrawerPressableProps & { isActive?: boolean }) => {
  const { children, style, isActive = false, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.small,
    marginBottom: theme.spacing.small,
    borderRadius: theme.borderRadius.small,
    backgroundColor: isActive ? theme.colors.primary : 'transparent',
  };

  return (
    <Pressable style={[defaultStyle, style]} {...allProps}>
      {children}
    </Pressable>
  );
};

const DrawerItemText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
    fontWeight: '600',
  };

  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

// ### DrawerMenu Component
export const DrawerMenu: FC<DrawerMenuProps> = ({ isOpen, activePath, items, onClose, onPressItem }) => {
  if (!isOpen) return null;

  return (
    <DrawerOverlay>
      <DrawerBackdrop onPress={onClose} />
      <DrawerPanel>
        <DrawerTitle>Menu</DrawerTitle>
        {items.map((item) => (
          <DrawerItemButton
            key={item.path}
            isActive={activePath === item.path}
            onPress={() => onPressItem(item.path)}
          >
            <DrawerItemText>{item.label}</DrawerItemText>
          </DrawerItemButton>
        ))}
      </DrawerPanel>
    </DrawerOverlay>
  );
};
