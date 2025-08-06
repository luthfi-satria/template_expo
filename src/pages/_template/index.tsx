// This is a page template.  Copy and rename folder and class

import React from 'react';

import { FullScreenLayout } from '@/components/layouts/full_screen_layout';
import { NormalTextWrapper, TitleText } from './styles';
import { getRouter } from '@/services/router';
import { useFocusEffect } from 'expo-router';

const println = console.log;

export const TemplatePage = () => {
  const _router = getRouter();

  const onPageEnter = () => {
    println('onPageEnter');
  };

  const onPageExit = () => {
    println('onPageExit');
  };

  // This is the correct way to call a function every time you view a page or leave a page for the expo-router
  useFocusEffect(
    React.useCallback(() => {
      if (onPageEnter) onPageEnter();
      return () => {
        if (onPageExit) onPageExit();
      };
      // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []),
  );

  return (
    <FullScreenLayout
      resizeMode='cover'
      alignItems='center'
    >
      <TitleText>This is the template page</TitleText>
      <NormalTextWrapper>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore
        magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
        consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
        pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est
        laborum.
      </NormalTextWrapper>
    </FullScreenLayout>
  );
};
