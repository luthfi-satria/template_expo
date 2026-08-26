import { Accordion } from "@/components/accordion";
import { ContainerComponent } from "@/components/layouts/container";
import { TralingComponent } from "@/components/tiles/trailing";
import { HeadingComponent } from "@/components/typography/heading";
import appTheme from "@/theme";
import { MaterialIcons } from "@expo/vector-icons";
import { StyleSheet } from "react-native";

export const TilesPage = () => {
    const recommendation = [
        { id: 1, name: 'Recommendation 1' },
        { id: 2, name: 'Recommendation 2' },
        { id: 3, name: 'Recommendation 3' },
    ];
    return (
        <Accordion title="Tiles" style={{ width: '100%' }} scrollable maxBodyHeight={400}>
            <HeadingComponent level={2}>Tiles Component</HeadingComponent>
            <ContainerComponent style={styles.container}>
                {recommendation.map((item) => (
                    <TralingComponent 
                        key={item.id} 
                        name={item.name} 
                        onPress={() => console.log(`Pressed ${item.name}`)} 
                        icon={<MaterialIcons name="star" size={20} color={appTheme.colors.primary} />}
                    />
                ))}
            </ContainerComponent>
        </Accordion>
    );
};

const styles = StyleSheet.create({
    container: {
        padding: appTheme.spacing.small,
        backgroundColor: appTheme.colors.shades.white,
        borderRadius: appTheme.borderRadius.medium,
        shadowColor: appTheme.colors.shades.black,
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 2,
    }
});