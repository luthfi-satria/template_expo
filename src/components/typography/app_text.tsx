import appTheme from "@/theme";
import { StyleSheet, Text, TextStyle } from "react-native";

interface AppTextProps extends TextStyle {
    children: React.ReactNode;
    variant?: 'body' | 'caption' | 'label' | 'subtext' | 'error';
    align?: TextStyle['textAlign'];
    weight?: TextStyle['fontWeight'];
    color?: TextStyle['color'];
}
export const AppTextComponent = ({ children, variant = 'body', align='left', weight, color, ...rest }: AppTextProps) => {
    const getVariantStyle = () => {
        switch (variant) {
            case 'body':
                return style.body;
            case 'caption':
                return style.caption;
            case 'label':
                return style.label;
            case 'subtext':
                return style.subtext;
            case 'error':
                return style.error;
            default:
                return style.body;
        }
    }

    return (
        <Text
            style={[
                getVariantStyle(),
                {
                    textAlign: align,
                    ...(weight ? { fontWeight: weight } : {}),
                },
                color ? { color } : null,
            ]}
            {...rest}
        >
            {children}
        </Text>
    )
}

export const HighlightTextComponent = ({ children, weight='bold', color=appTheme.colors.primary, align='left', ...rest }: Omit<AppTextProps, 'variant'>) => {
    return (
        <AppTextComponent weight={weight} color={color} align={align} {...rest}>
            {children}
        </AppTextComponent>
    )
}

const style = StyleSheet.create({
    body: {
        fontSize: appTheme.fontSizes.regular,
        fontWeight: appTheme.fontWeights.regular,
        color: appTheme.colors.secondary,
        lineHeight: 20,
    },
    subtext: {
        fontSize: appTheme.fontSizes.small,
        fontWeight: appTheme.fontWeights.regular,
        color: appTheme.colors.secondary,
        lineHeight: 18,
        opacity: 0.6,
    },
    caption: {
        fontSize: appTheme.fontSizes.xsmall,
        fontWeight: appTheme.fontWeights.regular,
        color: appTheme.colors.secondary,
        lineHeight: 16,
    },
    label: {
        fontSize: appTheme.fontSizes.small,
        fontWeight: appTheme.fontWeights.bold,
        textTransform: 'capitalize',
        letterSpacing: 0.5
    },
    error: {
        fontSize: appTheme.fontSizes.regular,
        fontWeight: appTheme.fontWeights.regular,
        color: appTheme.colors.error,
        lineHeight: 20,
    }
})