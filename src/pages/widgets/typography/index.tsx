import { Accordion } from "@/components/accordion";
import { ContainerComponent } from "@/components/layouts/container";
import { SpacerComponent } from "@/components/layouts/spacer";
import { AppTextComponent, HighlightTextComponent } from "@/components/typography/app_text";
import { HeadingComponent } from "@/components/typography/heading";
import { BadgeComponent } from "@/components/typography/badge";

export const TypographyWidgetPage = () => {
    return (
        <Accordion title="Typography" style={{ width: '100%' }} scrollable maxBodyHeight={400}>
            <ContainerComponent>
                <HeadingComponent level={1}>Heading Level 1</HeadingComponent>
                <HeadingComponent level={2}>Heading Level 2</HeadingComponent>
                <HeadingComponent level={3}>Heading Level 3</HeadingComponent>
                <HeadingComponent level={4}>Heading Level 4</HeadingComponent>
                <HeadingComponent level={5}>Heading Level 5</HeadingComponent>
                <HeadingComponent level={6}>Heading Level 6</HeadingComponent>
            </ContainerComponent>
            <SpacerComponent size="large"/>
            <ContainerComponent>
                <HeadingComponent level={2}>App Text</HeadingComponent>
                <AppTextComponent variant="subtext">AppText is a versatile typography component that provides consistent styling for text elements throughout the app. It supports various font sizes, weights, and colors, making it easy to create visually appealing and readable text content.</AppTextComponent>
                <SpacerComponent size="medium"/>
                <AppTextComponent variant="body">This is a body text.</AppTextComponent>
                <AppTextComponent variant="caption">This is a caption text.</AppTextComponent>
                <AppTextComponent variant="label">This is a label text.</AppTextComponent>
                <AppTextComponent variant="subtext">This is a subtext.</AppTextComponent>
                <AppTextComponent variant="error">This is an error text.</AppTextComponent>
                <SpacerComponent size="medium"/>
                <HighlightTextComponent weight="regular" align="left" color="#c29c3c">This is a left highlight text.</HighlightTextComponent>
                <HighlightTextComponent weight="regular" align="center" color="#3c9cc2">This is a center highlight text.</HighlightTextComponent>
                <HighlightTextComponent weight="regular" align="right" color="#5728b5">This is a right highlight text.</HighlightTextComponent>
                <HighlightTextComponent weight="regular" align="justify" color="#28b557">This is a justify highlight text.</HighlightTextComponent>
            </ContainerComponent>
            <SpacerComponent size="large"/>
            <ContainerComponent>
                <HeadingComponent level={2}>Status Badge</HeadingComponent>
                <BadgeComponent label="Success" type="success" />
                <SpacerComponent size="small"/>
                <BadgeComponent label="Warning" type="warning" />
                <SpacerComponent size="small"/>
                <BadgeComponent label="Info" type="info" />
                <SpacerComponent size="small"/>
                <BadgeComponent label="Highlight" type="highlight" />
                <SpacerComponent size="small"/>
                <BadgeComponent label="Error" type="error" />
                <SpacerComponent size="small"/>
                <BadgeComponent label="Default" type="default" />
            </ContainerComponent>
        </Accordion>
    );
}