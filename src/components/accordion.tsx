import React, { FC, useEffect, useState } from 'react';
import {
  LayoutAnimation,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextProps,
  TextStyle,
  UIManager,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';

import appTheme from '@/theme';

type AccordionProps = ViewProps & {
  title: string;
  initiallyExpanded?: boolean;
  disabled?: boolean;
  scrollable?: boolean;
  maxBodyHeight?: number;
  onToggle?: (isExpanded: boolean) => void;
};

const HeaderText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
    fontWeight: '700',
  };

  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const BodyText = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.small,
    lineHeight: 20,
  };

  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const AccordionContainer = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    width: '100%',
    borderWidth: 1,
    borderColor: theme.colors.tertiary,
    borderRadius: theme.borderRadius.small,
    marginBottom: theme.spacing.small,
    overflow: 'hidden',
    backgroundColor: theme.colors.primary,
  };

  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const AccordionHeader = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    minHeight: 48,
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.medium,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: theme.colors.tertiary,
  };

  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const AccordionBody = (props: ViewProps & { scrollable?: boolean; maxBodyHeight?: number }) => {
  const { children, style, scrollable = false, maxBodyHeight = 280, ...allProps } = props;
  const theme = appTheme;

  const defaultStyle: ViewStyle = {
    paddingVertical: theme.spacing.small,
    paddingHorizontal: theme.spacing.small,
    backgroundColor: theme.colors.primary,
    gap: theme.spacing.small,
  };

  if (scrollable) {
    return (
      <ScrollView
        style={[{ maxHeight: maxBodyHeight }, style]}
        contentContainerStyle={defaultStyle}
        showsVerticalScrollIndicator
        nestedScrollEnabled
        {...allProps}
      >
        {children}
      </ScrollView>
    );
  }

  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

export const Accordion: FC<AccordionProps> = ({
  title,
  children,
  style,
  initiallyExpanded = false,
  disabled = false,
  scrollable = false,
  maxBodyHeight = 280,
  onToggle,
  ...allProps
}) => {
  const [isExpanded, setIsExpanded] = useState(initiallyExpanded);
  const theme = appTheme;

  useEffect(() => {
    if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
      UIManager.setLayoutAnimationEnabledExperimental(true);
    }
  }, []);

  const toggle = () => {
    if (disabled) return;

    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);

    setIsExpanded((prevState) => {
      const nextState = !prevState;
      if (onToggle) onToggle(nextState);
      return nextState;
    });
  };

  const iconStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.large,
    fontWeight: '700',
  };

  return (
    <AccordionContainer style={style} {...allProps}>
      <Pressable onPress={toggle} disabled={disabled}>
        <AccordionHeader>
          <HeaderText>{title}</HeaderText>
          <Text style={iconStyle}>{isExpanded ? '-' : '+'}</Text>
        </AccordionHeader>
      </Pressable>
      {isExpanded
        ? (
          <AccordionBody scrollable={scrollable} maxBodyHeight={maxBodyHeight}>
            {typeof children === 'string' ? <BodyText>{children}</BodyText> : children}
          </AccordionBody>
        )
        : null}
    </AccordionContainer>
  );
};
