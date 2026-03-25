import appTheme from "@/theme";
import { useState } from "react";
import { Text, TextStyle, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from "react-native";

interface CheckboxOption {
  label: string;
  value: string;
}
interface CheckboxInputProps extends Omit<TouchableOpacityProps, 'onChange'> {
  value: string[];
  onChange: (value: string[]) => void;
  containerStyle?: ViewStyle | ViewStyle[];
  errorMessage?: string;
  label?: string;
  labelStyle?: TextStyle | TextStyle[];
  options: CheckboxOption[];
}

const theme = appTheme;
export const CheckboxInput = (props: CheckboxInputProps) => {
    const [selected, setSelected] = useState<string[]>(props.value || []);

    return (
        <View style={[props.containerStyle]}>
            {props.options.map((option) => {
                const isChecked = selected.includes(option.value);

                const toggleValue = () => {
                    let newSelected: string[];
                    if (isChecked) {
                        newSelected = selected.filter((val) => val !== option.value);
                    } else {
                        newSelected = [...selected, option.value];
                    }
                    setSelected(newSelected);
                    props.onChange(newSelected);
                };

                return (
                    <TouchableOpacity
                        key={option.value}
                        onPress={toggleValue}
                        style={{ flexDirection: 'row', alignItems: 'center', marginVertical: theme.spacing.small }}
                        activeOpacity={0.7}
                        {...props}
                    >
                        <View style={{
                            height: 20,
                            width: 20,
                            borderWidth: 2,
                            borderColor: isChecked ? theme.colors.secondary : theme.colors.shades.black,
                            alignItems: 'center',
                            justifyContent: 'center',
                            marginRight: theme.spacing.small,
                        }}>
                            {isChecked && (
                                <View style={{ height: 12, width: 12, backgroundColor: theme.colors.secondary }} />
                            )}
                        </View>
                        <Text style={[{ fontSize: theme.fontSizes.medium }, props.labelStyle]}>
                            {option.label}
                        </Text>
                    </TouchableOpacity>
                );
            })}
        </View>
    );
}