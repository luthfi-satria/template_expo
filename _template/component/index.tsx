// DESCRIPTION: give short description of what this component does here

// 3rd party imports
import React, { useEffect, useState } from 'react';
import { Button, Text, View } from 'react-native';

// 1st party imports
import { ButtonWrapper } from './styles';

const println = console.log;

export const TemplateComponent = () => {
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
  useEffect(() => {
    println('Ran once');
    setIsLoading(false);
  }, []);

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
