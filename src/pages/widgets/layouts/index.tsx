import { Accordion } from "@/components/accordion"
import { ContainerComponent } from "@/components/layouts/container"
import { SectionComponent } from "@/components/layouts/section"
import { SpacerComponent } from "@/components/layouts/spacer"
import { StackComponent } from "@/components/layouts/stack"
import { Text } from "react-native"

export const LayoutsWidgetPage = () => {
    const onPressSectionAction = () => {
        console.log('Section action pressed');
    }

    return (
        <Accordion title="Layouts Component" style={{ width: '100%' }} scrollable maxBodyHeight={600}>
            <Text>Container</Text>
            <ContainerComponent>
                <Text>Container is a simple layout component that provides padding and centers its children. It can be used to wrap content and create consistent spacing throughout the app.</Text>
            </ContainerComponent>

            <Text>Section</Text>
            <SectionComponent title="Section title" onPressAction={onPressSectionAction} actionLabel="Press me">
                <Text>Section is a versatile layout component that can be used to group related content together. It supports an optional title and an action button, making it ideal for creating organized sections within a page.</Text>
            </SectionComponent>
            
            <Text>Spacer</Text>
            <ContainerComponent>
                <Text>Spacer is a simple layout component that provides flexible spacing between elements. It can be used to create gaps and control the layout of components within a container.</Text>
                <SpacerComponent size="large"/>
                <Text>Below the spacer</Text>
            </ContainerComponent>

            <Text>Stack</Text>
            <StackComponent direction="row" alignItems="center" gap={24} justifyContent="center">
                <Text>Stack is a powerful layout component that arranges its children in a horizontal or vertical stack. It supports customizable spacing between elements, making it easy to create complex layouts with consistent spacing.</Text>
            </StackComponent>
        </Accordion>
    )
}