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
                return appTheme.badgeColors.success;
            case 'warning':
                return appTheme.badgeColors.warning;
            case 'error':
                return appTheme.badgeColors.error;
            case 'info':
                return appTheme.badgeColors.info;
            case 'highlight':
                return appTheme.badgeColors.highlight;
            default:
                return appTheme.badgeColors.default;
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