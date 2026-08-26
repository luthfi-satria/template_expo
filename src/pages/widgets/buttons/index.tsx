import { Accordion } from "@/components/accordion";
import { AppButtonComponent } from "@/components/buttons/app_button";
import { ContainerComponent } from "@/components/layouts/container";
import { SpacerComponent } from "@/components/layouts/spacer";
import { AppTextComponent } from "@/components/typography/app_text";
import { HeadingComponent } from "@/components/typography/heading";
import appTheme from "@/theme";
import { StyleSheet } from "react-native";

export const ButtonsWidgetPage = () => {
    return (
        <Accordion title='Buttons' style={{ width: '100%' }} scrollable maxBodyHeight={400}>
            <HeadingComponent level={2}>Buttons</HeadingComponent>
            <AppTextComponent variant="subtext">Buttons are interactive elements that allow users to perform actions or navigate within the app. They can be customized with different styles, sizes, and states to match the app's design.</AppTextComponent>
            <ContainerComponent style={styles.container}>
                <AppButtonComponent title="Primary Button" variant="primary" onPress={() => console.log('Primary button pressed')} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Secondary Button" variant="secondary" onPress={() => console.log('Secondary button pressed')} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Tertiary Button" variant="tertiary" onPress={() => console.log('Tertiary button pressed')} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Outline Button" variant="outline" onPress={() => console.log('Outline button pressed')} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Ghost Button" variant="ghost" onPress={() => console.log('Ghost button pressed')} />
            </ContainerComponent>
            
            <SpacerComponent size="medium"/>

            <HeadingComponent level={2}>Icon Buttons</HeadingComponent>
            <AppTextComponent variant="subtext">Icon buttons are buttons that contain only an icon without any text. They are typically used for actions that are easily recognizable by their icon.</AppTextComponent>
            <ContainerComponent style={styles.container}>
                <AppButtonComponent title="Primary Icon Button" variant="primary" onPress={() => console.log('Primary icon button pressed')} icon={<AppTextComponent>🔍</AppTextComponent>} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Secondary Icon Button" variant="secondary" onPress={() => console.log('Secondary icon button pressed')} icon={<AppTextComponent>🔍</AppTextComponent>} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Tertiary Icon Button" variant="tertiary" onPress={() => console.log('Tertiary icon button pressed')} icon={<AppTextComponent>🔍</AppTextComponent>} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Outline Icon Button" variant="outline" onPress={() => console.log('Outline icon button pressed')} icon={<AppTextComponent>🔍</AppTextComponent>} />
                <SpacerComponent size="medium" />
                <AppButtonComponent title="Ghost Icon Button" variant="ghost" onPress={() => console.log('Ghost icon button pressed')} icon={<AppTextComponent>🔍</AppTextComponent>} />
            </ContainerComponent>
        </Accordion>
    );
}
const styles = StyleSheet.create({
    container: {
        padding: appTheme.spacing.small,
        backgroundColor: appTheme.colors.shades.white,
        borderRadius: appTheme.borderRadius.medium,
        shadowColor: appTheme.colors.shades.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: appTheme.borderRadius.medium,
    }
});