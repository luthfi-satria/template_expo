// DESCRIPTION: give short description of what this page does or shows here
// Comments indicate where each functions and variables should be placed.
// Keep comments in this template, but you can remove after copying over for use

// 3rd party imports
import { useCallback, useState } from 'react';
import { Button, Text, useWindowDimensions, View } from 'react-native';
import { useFocusEffect } from 'expo-router';

// 1st party imports
import { ButtonWrapper } from './styles';
import { getDesignRatio, getScreenType } from '@/utils/screen';

const println = console.log;

export const TemplatePage = () => {
  // ### declarations
  const wd = useWindowDimensions();
  const { isMobile, isTablet } = getScreenType(wd);
  const [isLoading, setIsLoading] = useState(true);

  const dRatio = getDesignRatio(wd);

  // ### general functions
  const add = (a: number, b: number) => {
    return a + b + dRatio;
  };

  // ### Event handlers onPress, onChange, etc
  const onPressSubmit = () => {
    const result = add(1, 5);
    println(`clicked ${result}`);
  };

  // ### Events useEffect, useFocusEffect, etc

  // Be sure to import useFocusEffect from the router you are using.  i.e expo-router in this case
  // Otherwise it might not behave properly
  useFocusEffect(
    useCallback(() => {
      // Invoked whenever the route is focused.
      console.log('Executed when page is unfocused');
      // Call functions to fetch data here
      setIsLoading(false);

      // Return function is invoked whenever the route gets out of focus.
      return () => {
        console.log('Executed when page is focused.');
      };
    }, []),
  );

  // ### render function
  return ((isMobile || isTablet) &&
    (
      <View>
        {isLoading ? <Text>Loading</Text> : (
          <ButtonWrapper>
            <Button onPress={onPressSubmit} title='Click Me!' />
          </ButtonWrapper>
        )}
      </View>
    ));
};
