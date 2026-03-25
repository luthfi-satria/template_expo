import React, { useMemo, useState } from 'react';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import appTheme from '@/theme';
import { Pressable, ScrollView, Text, TextStyle, View, ViewStyle } from 'react-native';

type DropdownInputProps = {
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  maxMenuHeight?: number;
  style?: ViewStyle | ViewStyle[];
};

export const DropdownInput = ({
  options,
  value,
  onChange,
  placeholder = 'Select an option',
  maxMenuHeight = 220,
  style,
  ...allProps
}: DropdownInputProps) => {
  const theme = appTheme;
  const [isOpen, setIsOpen] = useState(false);

  const selectedOption = useMemo(() => {
    return options.find((option) => option.value === value);
  }, [options, value]);

  const containerStyle: ViewStyle = {
    width: '100%',
    position: 'relative',
  };

  const triggerStyle: ViewStyle = {
    minHeight: 46,
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.small,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.small,
    backgroundColor: theme.colors.shades.white,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  };

  const triggerTextStyle: TextStyle = {
    color: selectedOption ? theme.colors.secondary : theme.colors.shades.neutral,
    fontSize: theme.fontSizes.medium,
    flexShrink: 1,
  };

  const menuStyle: ViewStyle = {
    marginTop: 6,
    borderWidth: 1,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.small,
    backgroundColor: theme.colors.shades.white,
    overflow: 'hidden',
    maxHeight: maxMenuHeight,
  };

  const menuContentStyle: ViewStyle = {
    paddingVertical: 6,
  };

  const onPressOption = (optionValue: string) => {
    setIsOpen(false);
    if (optionValue !== value) onChange(optionValue);
  };

  return (
    <View style={[containerStyle, style]} {...allProps}>
      <Pressable onPress={() => setIsOpen((prevState) => !prevState)} style={triggerStyle}>
        <Text style={triggerTextStyle}>{selectedOption ? selectedOption.label : placeholder}</Text>
        <FontAwesome
          name={isOpen ? 'chevron-up' : 'chevron-down'}
          size={14}
          color={theme.colors.shades.neutral}
        />
      </Pressable>

      {isOpen ? (
        <View style={menuStyle}>
          <ScrollView showsVerticalScrollIndicator nestedScrollEnabled contentContainerStyle={menuContentStyle}>
            {options.map((option) => (
              <Pressable
                key={option.value}
                onPress={() => onPressOption(option.value)}
                style={({ pressed }) => ({
                  paddingVertical: theme.spacing.small,
                  paddingHorizontal: theme.spacing.medium,
                  backgroundColor:
                    option.value === value
                      ? theme.colors.tertiary
                      : pressed
                      ? 'rgba(80,138,168,0.15)'
                      : 'transparent',
                })}
              >
                <Text
                  style={{
                    color: theme.colors.secondary,
                    fontSize: theme.fontSizes.medium,
                    fontWeight: option.value === value ? '700' : '400',
                  }}
                >
                  {option.label}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        </View>
      ) : null}
    </View>
  );
};