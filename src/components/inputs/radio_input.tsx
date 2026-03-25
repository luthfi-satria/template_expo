import React from "react";
import { 
  TextStyle, 
  TouchableOpacity, 
  TouchableOpacityProps, 
  View, 
  Text, 
  StyleSheet, 
  ViewStyle 
} from "react-native";
import appTheme from "@/theme";

interface RadioOption {
  label: string;
  value: string;
}

interface RadioInputProps extends Omit<TouchableOpacityProps, 'onChange'> {
  value: string;
  onChange: (value: string) => void;
  containerStyle?: ViewStyle | ViewStyle[];
  errorMessage?: string;
  options: RadioOption[];
  labelStyle?: TextStyle | TextStyle[];
}
const theme = appTheme;

export const RadioInput = (props: RadioInputProps) => {
  const { 
    containerStyle, 
    value, 
    onChange, 
    errorMessage, 
    options, 
    labelStyle, 
    ...rest 
  } = props;

  return (
    <View style={[containerStyle]}>
      {options.map((option) => {
        const isSelected = option.value === value;

        return (
          <TouchableOpacity
            key={option.value}
            onPress={() => onChange(option.value)}
            style={styles.radioItem}
            activeOpacity={0.7}
            {...rest}
          >
            {/* Outer Circle */}
            <View style={[
              styles.outerCircle, 
              { borderColor: isSelected ? theme.colors.secondary : theme.colors.shades.black }
            ]}>
              {/* Inner Circle (Indicator) */}
              {isSelected && (
                <View style={[styles.innerCircle, { backgroundColor: theme.colors.secondary }]} />
              )}
            </View>

            <Text style={[styles.label, labelStyle]}>
              {option.label}
            </Text>
          </TouchableOpacity>
        );
      })}
      
      {errorMessage && (
        <Text style={{ color: theme.colors.accent, fontSize: theme.fontSizes.small, marginTop: theme.spacing.small }}>
          {errorMessage}
        </Text>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  radioItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.small,
  },
  outerCircle: {
    height: 20,
    width: 20,
    borderRadius: theme.borderRadius.large,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.small,
  },
  innerCircle: {
    height: 10,
    width: 10,
    borderRadius: theme.borderRadius.large,
  },
  label: {
    fontSize: theme.fontSizes.medium,
  },
});