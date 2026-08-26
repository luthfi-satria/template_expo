import React from 'react';
import { Text } from 'react-native';

import { HeaderFooterLayout } from '@/components/layouts/header_footer_layout';
import { Accordion } from '@/components/accordion';
import { getRouter } from '@/services/router';
import { ContentWrapper } from '@/pages/settings/styles';
import { NormalTextWrapper, TitleText } from '../about/styles';
import { InputWidgetPage } from './input';
import { LayoutsWidgetPage } from './layouts';
import { TypographyWidgetPage } from './typography';
import { ButtonsWidgetPage } from './buttons';
import { TilesPage } from './tiles';

export const WidgetsPage = () => {
    const router = getRouter();

    return (
        <HeaderFooterLayout justifyContent='flex-start' alignItems='flex-start' router={router}>
            <ContentWrapper style={{backgroundColor: '#ffffff'}}>
                <TitleText>Widgets Page</TitleText>
                <Text>This is the widgets page. All available components will be listed here.</Text>
                <NormalTextWrapper style={{ justifyContent: 'flex-start', alignItems: 'stretch', paddingVertical: 20, paddingHorizontal: 0 }}>
                    
                    <InputWidgetPage />
                    <LayoutsWidgetPage />
                    <TypographyWidgetPage />
                    <ButtonsWidgetPage />
                    <TilesPage />

                    <Accordion title='Accordion: Reusable API'>
                        <Text>You can pass any React node as children and handle open/close state using the onToggle callback.</Text>
                    </Accordion>
                </NormalTextWrapper>
            </ContentWrapper>
        </HeaderFooterLayout>
    );
};