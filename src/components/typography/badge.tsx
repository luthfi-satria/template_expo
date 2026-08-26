import appTheme from "@/theme";
import { TextStyle, View } from "react-native";
import { AppTextComponent } from "./app_text";

interface StatusBadgeProp {
    label: string;
    type?: 'success' | 'info' | 'highlight' | 'warning' | 'error' | 'default';
    style?: TextStyle;
}

export const BadgeComponent = ({ label, type = 'default', style }: StatusBadgeProp) => {
    const getBadgeColor = () => {
        switch (type) {
            case 'success':
                return appTheme.colors.success;
            case 'warning':
                return appTheme.colors.warning;
            case 'error':
                return appTheme.colors.error;
            case 'info':
                return appTheme.colors.info;
            case 'highlight':
                return appTheme.colors.highlight;
            default:
                return appTheme.colors.default;
        }
    }

    return (
        <View style={{
            backgroundColor: getBadgeColor(),
            paddingHorizontal: appTheme.spacing.small,
            paddingVertical: appTheme.spacing.xsmall,
            borderRadius: appTheme.borderRadius.small,
            alignSelf: 'flex-start',
        }}>
            <AppTextComponent variant="label" color="#FFFFFF">{label}</AppTextComponent>
        </View>
    );
}