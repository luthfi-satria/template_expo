import appTheme, { buttonStyle } from "@/theme";
import { ActivityIndicator, StyleSheet, TouchableOpacity, TouchableOpacityProps, View, ViewStyle } from "react-native";
import { AppTextComponent } from "../typography/app_text";

interface AppButtonProps extends TouchableOpacityProps {
    title: string;
    variant?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost';
    size?: 'small' | 'medium' | 'large';
    isLoading?: boolean;
    isDisabled?: boolean;
    onPress: () => void;
    icon?: React.ReactNode;
}

export const AppButtonComponent = ({ title, variant, size, isLoading, isDisabled, onPress, icon, ...rest }: AppButtonProps) => {
    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={isDisabled}
            activeOpacity={0.7}
            hitSlop={hitstop}
            style={[
                buttonStylesMap.base,
                buttonStylesMap[size || 'medium'],
                buttonStylesMap[variant || 'primary'],
                isDisabled && buttonStylesMap.disabled,
            ]}
            {...rest}
        >
            {isLoading ? (
                <ActivityIndicator color={appTheme.colors.shades.white} />
            ) : (
                <>
                    {icon && <View style={{ marginRight: title ? appTheme.spacing.small : 0 }}>{icon}</View>}
                    <AppTextComponent color={variant === 'outline' || variant === 'ghost' ? appTheme.colors.primary : appTheme.colors.shades.white} weight="bold">
                        {title}
                    </AppTextComponent>
                </>
            )}
        </TouchableOpacity>
    );
}

const hitstop = {
    top: 10,
    bottom: 10,
    left: 10,
    right: 10,
}

const buttonStylesMap = StyleSheet.create({
    base: buttonStyle.base as ViewStyle,
    primary: buttonStyle.primary as ViewStyle,
    secondary: buttonStyle.secondary as ViewStyle,
    tertiary: buttonStyle.tertiary as ViewStyle,
    outline: buttonStyle.outline as ViewStyle,
    ghost: buttonStyle.ghost as ViewStyle,
    small: buttonStyle.small as ViewStyle,
    medium: buttonStyle.medium as ViewStyle,
    large: buttonStyle.large as ViewStyle,
    disabled: buttonStyle.disabled as ViewStyle,
});