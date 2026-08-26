import appTheme from "@/theme";
import { StyleSheet, Text, TouchableOpacity, View, ViewStyle } from "react-native";

interface TralingComponentProps {
    name: string;
    onPress: () => void;
    disabled?: boolean;
    isLast?: boolean;
    style?: ViewStyle | ViewStyle[];
    actionText?: string;
    icon?: React.ReactNode;
}
export const TralingComponent = ({ name, onPress, disabled, isLast, actionText, icon }: TralingComponentProps) => {
    return (
        <View
            style={[defaultStyles.container, isLast && defaultStyles.noBorder]}
        >
            <View style={defaultStyles.leftContent}>
                {icon}
                <Text style={defaultStyles.trailName}>{name}</Text>
            </View>

            <TouchableOpacity
                onPress={onPress}
                disabled={disabled}
                style={defaultStyles.actionView}
            >
                <Text style={defaultStyles.actionText}>{actionText || 'View'}</Text>
                <Text style={defaultStyles.chevron}>{'>'}</Text>
            </TouchableOpacity>
        </View>
    );
}

const defaultStyles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: appTheme.spacing.small,
        borderBottomWidth: 0.5,
        borderBottomColor: appTheme.colors.shades.neutral,
    },
    noBorder:{
        borderBottomWidth: 0,
        borderBottomColor: 'transparent',
    },
    leftContent: {
        flexDirection: 'row',
        alignItems: 'stretch',
        gap: appTheme.spacing.small,
    },
    trailName: {
        fontSize: appTheme.fontSizes.medium,
        color: appTheme.colors.secondary,
        fontWeight: appTheme.fontWeights.medium,
    },
    actionText: {
        fontSize: appTheme.fontSizes.small,
        color: appTheme.colors.primary,
        marginLeft: appTheme.spacing.small,
    },
    actionView: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 5,
    },
    chevron: {
        fontSize: appTheme.fontSizes.medium,
        color: appTheme.colors.primary
    }
})