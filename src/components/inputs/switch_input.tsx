import React, { useEffect, useRef } from 'react';
import {
  Animated,
  Easing,
  StyleSheet,
  Text,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewStyle,
} from 'react-native';

import appTheme from '@/theme';

interface SwitchOptions {
  label: string;
  value: string;
}

interface CustomSwitchProps extends Omit<TouchableOpacityProps, 'onPress'> {
  value: boolean;
  onValueChange: (value: boolean) => void;
  activeColor?: string;
  inActiveColor?: string;
  options?: SwitchOptions[];
  showOuterLabels?: boolean;
  showInnerLabel?: boolean;
  containerStyle?: ViewStyle | ViewStyle[];
  labelStyle?: TextStyle | TextStyle[];
  innerLabelStyle?: TextStyle | TextStyle[];
}

const DEFAULT_OPTIONS: SwitchOptions[] = [
  { label: 'On', value: 'on' },
  { label: 'Off', value: 'off' },
];

export const SwitchInput = ({
  value,
  onValueChange,
  activeColor = appTheme.colors.tertiary,
  inActiveColor = appTheme.colors.tertiary,
  options = DEFAULT_OPTIONS,
  showOuterLabels = true,
  showInnerLabel = false,
  containerStyle,
  labelStyle,
  innerLabelStyle,
  ...rest
}: CustomSwitchProps) => {
  const theme = appTheme;
  const animatedValue = useRef(new Animated.Value(value ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: value ? 1 : 0,
      duration: 200,
      easing: Easing.bezier(0.4, 0.0, 0.2, 1),
      useNativeDriver: false,
    }).start();
  }, [value]);

  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 42],
  });

  const leftOption = options[0] || DEFAULT_OPTIONS[0];
  const rightOption = options[1] || DEFAULT_OPTIONS[1];

  const optionValueToBoolean = (optionValue: string) => {
    const normalized = optionValue.toLowerCase();
    return normalized === 'on' || normalized === 'true' || normalized === '1';
  };

  const isLeftActive = optionValueToBoolean(leftOption.value) === value;
  const isRightActive = optionValueToBoolean(rightOption.value) === value;

  const activeLabel = isLeftActive ? leftOption.label : rightOption.label;

  const onToggle = () => {
    onValueChange(!value);
  };

  const onPressOption = (optionValue: string) => {
    onValueChange(optionValueToBoolean(optionValue));
  };

  return (
    <View style={[styles.wrapper, !showOuterLabels && styles.wrapperCompact, containerStyle]}>
      {showOuterLabels && (
        <View style={styles.labelRow}>
          <TouchableOpacity onPress={() => onPressOption(leftOption.value)} hitSlop={8}>
            <Text
              style={[
                styles.label,
                { color: isLeftActive ? theme.colors.secondary : inActiveColor },
                labelStyle,
              ]}
            >
              {leftOption.label}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={() => onPressOption(rightOption.value)} hitSlop={8}>
            <Text
              style={[
                styles.label,
                { color: isRightActive ? theme.colors.secondary : inActiveColor },
                labelStyle,
              ]}
            >
              {rightOption.label}
            </Text>
          </TouchableOpacity>
        </View>
      )}

      <TouchableOpacity
        onPress={onToggle}
        activeOpacity={0.8}
        style={[
          styles.container,
          {
            backgroundColor: value ? activeColor : inActiveColor,
          },
        ]}
        {...rest}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              transform: [{ translateX }],
            },
          ]}
        >
          {showInnerLabel && (
            <Text style={[styles.innerLabel, innerLabelStyle]} numberOfLines={1}>
              {activeLabel}
            </Text>
          )}
        </Animated.View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    width: 92,
    alignItems: 'center',
    gap: appTheme.spacing.small,
  },
  wrapperCompact: {
    width: 82,
  },
  labelRow: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: appTheme.spacing.small,
  },
  label: {
    fontSize: appTheme.fontSizes.small,
    fontWeight: '600',
  },
  container: {
    width: 90,
    height: 34,
    borderRadius: appTheme.borderRadius.large,
    justifyContent: 'center',
    paddingHorizontal: appTheme.spacing.small,
  },
  thumb: {
    width: 38,
    height: 30,
    borderRadius: appTheme.borderRadius.large,
    backgroundColor: appTheme.colors.shades.white,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
    shadowColor: appTheme.colors.shades.black,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2.5,
  },
  innerLabel: {
    fontSize: appTheme.fontSizes.small,
    fontWeight: '700',
    color: appTheme.colors.secondary,
  },
});