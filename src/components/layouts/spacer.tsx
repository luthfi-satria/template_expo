import appTheme from "@/theme";
import { View } from "react-native";

interface SpacerProps {
    size: 'xsmall' | 'small' | 'medium' | 'large' | 'xlarge';
    direction?: 'vertical' | 'horizontal';
}

const sizeMapping = {
    xsmall: appTheme.spacing.xsmall,
    small: appTheme.spacing.small,
    medium: appTheme.spacing.medium,
    large: appTheme.spacing.large,
    xlarge: appTheme.spacing.extralarge,
};
export const SpacerComponent = ({size='medium', direction = 'vertical'}: SpacerProps) => {
    const style = direction === 'vertical' ? {height: sizeMapping[size]} : {width: sizeMapping[size]};
    return (
        <View style={style} />
    )
}