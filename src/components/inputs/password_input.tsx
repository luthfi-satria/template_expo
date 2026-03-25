import React, { useState } from 'react';
import { Pressable, Text, TextInput, TextInputProps, TextProps, TextStyle, View, ViewStyle } from 'react-native';
import FontAwesome from '@expo/vector-icons/FontAwesome';

import appTheme from '@/theme';

type PasswordInputProps = TextInputProps & {
  errorMessage?: string;
  initiallyVisible?: boolean;
};

const InputContainer = ({ children }: { children: React.ReactNode }) => {
  const defaultStyle: ViewStyle = {
    width: '100%',
    position: 'relative',
  };

  return <View style={defaultStyle}>{children}</View>;
};

const StyledInput = (props: PasswordInputProps) => {
  const { children, style, errorMessage, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: TextStyle = {
    minWidth: '100%',
    backgroundColor: theme.colors.shades.white,
    color: theme.colors.shades.black,
    borderRadius: theme.borderRadius.small,
    borderColor: errorMessage ? theme.colors.accent : theme.colors.shades.black,
    padding: theme.spacing.small,
    paddingRight: 42,
    fontSize: theme.fontSizes.medium,
  };

  return (
    <TextInput style={[defaultStyle, style]} underlineColorAndroid='white' autoCapitalize='none' {...allProps}>
      {children}
    </TextInput>
  );
};

const ToggleButton = ({
  isVisible,
  onPress,
}: {
  isVisible: boolean;
  onPress: () => void;
}) => {
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    position: 'absolute',
    right: 10,
    top: 0,
    bottom: 0,
    justifyContent: 'center',
  };

  return (
    <Pressable style={defaultStyle} onPress={onPress} hitSlop={8} accessibilityRole='button'>
      <FontAwesome
        name={isVisible ? 'eye-slash' : 'eye'}
        size={18}
        color={theme.colors.shades.neutral}
      />
    </Pressable>
  );
};

const ErrorText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.accent,
    fontSize: theme.fontSizes.medium,
  };

  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {' '}
      {children}
      {' '}
    </Text>
  );
};

export const PasswordInput = ({
  errorMessage = '',
  initiallyVisible = false,
  ...props
}: PasswordInputProps) => {
  const [isVisible, setIsVisible] = useState(initiallyVisible);

  return (
    <>
      <InputContainer>
        <StyledInput secureTextEntry={!isVisible} errorMessage={errorMessage} {...props} />
        <ToggleButton isVisible={isVisible} onPress={() => setIsVisible((prevState) => !prevState)} />
      </InputContainer>
      {errorMessage.trim() ? <ErrorText>{errorMessage}</ErrorText> : null}
    </>
  );
};
