// A picker/selector component implemented with React-Native Core components

import React, { ReactElement, ReactNode, useEffect, useState } from 'react';
import {
  FlatList,
  Modal,
  StyleSheet,
  Text,
  TextProps,
  TextStyle,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
  ViewProps,
  ViewStyle,
} from 'react-native';
import appTheme from '../theme';

const PICKER_ITEM_HEIGHT = 50;
const PICKER_VISIBLE_ITEMS = 5;

type PickerItemProps = { label: string; value: string };

const PickerItem = ({ label, value }: PickerItemProps) => {
  // TODO: find better attribute to store the value
  return <Text testID={value}>{label}</Text>;
};

type PickerProps = {
  selectedValue: string;
  onValueChange: (value: string, index: number) => void;
  children: ReactNode;
};

// ### Styles
const PickerLabel = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const PickerModalOverlay = (props: TouchableOpacityProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.loadingOverlay,
  };
  return (
    <TouchableOpacity style={[defaultStyle, style]} {...allProps}>
      {children}
    </TouchableOpacity>
  );
};

const PickerModalContentContainer = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    backgroundColor: theme.colors.primary,
    width: '80%',
    maxHeight: PICKER_VISIBLE_ITEMS * PICKER_ITEM_HEIGHT,
    borderRadius: theme.borderRadius.medium,
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const PickerItemOption = (props: TouchableOpacityProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    width: '100%',
    height: PICKER_ITEM_HEIGHT,
    paddingVertical: 0,
    paddingHorizontal: theme.spacing.medium,
    justifyContent: 'center',
  };
  return (
    <TouchableOpacity style={[defaultStyle, style]} {...allProps}>
      {children}
    </TouchableOpacity>
  );
};

const PickerItemOptionLabel = (props: TextProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: TextStyle = {
    color: theme.colors.secondary,
    fontSize: theme.fontSizes.medium,
  };
  return (
    <Text style={[defaultStyle, style]} {...allProps}>
      {children}
    </Text>
  );
};

const PickerItemOptionSeparator = (props: ViewProps) => {
  const { children, style, ...allProps } = props;
  const theme = appTheme;
  const defaultStyle: ViewStyle = {
    width: '100%',
    height: 1,
    backgroundColor: theme.colors.secondary,
  };
  return (
    <View style={[defaultStyle, style]} {...allProps}>
      {children}
    </View>
  );
};

const Picker = ({ children, selectedValue, onValueChange }: PickerProps) => {
  const [selectedLabel, setSelectedLabel] = useState('');
  const [opened, setOpened] = useState(false);

  // const childrenArray = React.Children.toArray(children) ;
  const childrenArray = (React.Children.map(children, (child) => {
    return child;
  }) ?? []) as ReactElement[];
  const numberOfChildren = childrenArray.length;

  const renderItems = ({ item, index }: { item: ReactElement; index: number }) => {
    const itemProps = item.props as PickerItemProps;
    const isEmptyItem = itemProps.value === '';
    const handlePressItemOption = () => {
      if (!isEmptyItem) onValueChange(itemProps.value, index);
      setOpened(false);
    };

    const pickerStyle = StyleSheet.create({ item: { fontWeight: isEmptyItem ? 'bold' : 'normal' } });

    return (
      <PickerItemOption onPress={handlePressItemOption}>
        <PickerItemOptionLabel style={pickerStyle.item}>{itemProps.label}</PickerItemOptionLabel>
      </PickerItemOption>
    );
  };

  useEffect(() => {
    if (numberOfChildren > 0) {
      const selectedItem = childrenArray.filter((item) => {
        const pickerItemProps = item.props as PickerItemProps;
        return pickerItemProps.value === selectedValue;
      }) as ReactElement[];
      setSelectedLabel(selectedItem.length === 1 ? (selectedItem[0].props as PickerItemProps).label : '');
    }
  }, [selectedValue, numberOfChildren, childrenArray]);

  const renderItemSeparator = () => <PickerItemOptionSeparator />;

  return (
    <>
      <TouchableOpacity onPress={() => setOpened(true)}>
        <PickerLabel>{selectedLabel} &#9660;</PickerLabel>
      </TouchableOpacity>

      <Modal visible={opened} transparent onRequestClose={() => setOpened(false)}>
        <PickerModalOverlay onPress={() => setOpened(false)}>
          <PickerModalContentContainer>
            <FlatList
              style={styles.flatList}
              data={childrenArray}
              renderItem={renderItems}
              keyExtractor={(_, index: number) => `${index}`}
              ItemSeparatorComponent={renderItemSeparator}
            />
          </PickerModalContentContainer>
        </PickerModalOverlay>
      </Modal>
    </>
  );
};

export { Picker, PickerItem };

const styles = StyleSheet.create({ flatList: { width: '100%' } });
