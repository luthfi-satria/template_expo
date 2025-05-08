// DESCRIPTION: give short description of what this page does or shows here

import { useCallback, useState } from 'react';
import { Button, Text, View } from 'react-native';
import { ButtonWrapper } from './styles';
import { useFocusEffect } from 'expo-router';

const println = console.log;


export const TemplatePage = () => {
  // ### declarations
  const [isLoading, setIsLoading] = useState(true);

  // ### general functions
  const add = (a: number, b: number) => {
    return a + b;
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

      // Return function is invoked whenever the route gets out of focus.
      return () => {
        console.log('Executed when page is focused.');
      };
    }, [])
  );

  // ### render function
  return (
    <View>
      {isLoading ? <Text>Loading</Text> : (
        <ButtonWrapper>
          <Button onPress={onPressSubmit} title='Click Me!' />
        </ButtonWrapper>
      )}
    </View>
  );
};
