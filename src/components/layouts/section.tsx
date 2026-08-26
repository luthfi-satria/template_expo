import appTheme from "@/theme";
import { StyleSheet, Text, View } from "react-native";
import { StackComponent } from "./stack";
import { SpacerComponent } from "./spacer";

interface SectionComponentProps {
    title: string;
    children: React.ReactNode;
    actionLabel: string;
    onPressAction: () => void;
}
export const SectionComponent = ({title, children, actionLabel, onPressAction}: SectionComponentProps) => {
    return (
        <View style={styles.sectionContainer}>
            <StackComponent direction='row' justifyContent='space-between' alignItems='center'>
                <Text style={styles.sectionTitle}>{title}</Text>
                {actionLabel && (
                    <Text onPress={onPressAction} style={styles.actionButton}>
                        {actionLabel}
                    </Text>
                )}
            </StackComponent>
            <SpacerComponent size="medium" />
            {children}
        </View>
    )
}

const styles = StyleSheet.create({
    sectionContainer: {
        marginVertical: appTheme.spacing.medium,
    },
    sectionTitle: {
        fontSize: appTheme.fontSizes.medium,
        fontWeight: appTheme.fontWeights.semibold,
        color: appTheme.colors.secondary,
        marginBottom: appTheme.spacing.small,
    },
    actionButton: {
        color: appTheme.colors.secondary,
        fontSize: appTheme.fontSizes.small,
        fontWeight: appTheme.fontWeights.medium,
        backgroundColor: appTheme.colors.tertiary,
        borderRadius: appTheme.borderRadius.small,
        paddingVertical: appTheme.spacing.small / 2,
        paddingHorizontal: appTheme.spacing.small,
    },
})