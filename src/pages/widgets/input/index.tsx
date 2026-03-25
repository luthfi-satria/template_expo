import React, { useState } from 'react';
import { Text } from 'react-native';

import { Accordion } from '@/components/accordion';
import { Input } from '@/components/input';
import { PasswordInput } from '@/components/inputs/password_input';
import { DropdownInput } from '@/components/inputs/dropdown_input';
import { StdDateInput } from '@/components/inputs/std_date_input';
import { RadioInput } from '@/components/inputs/radio_input';
import { CheckboxInput } from '@/components/inputs/checkbox_input';
import { SwitchInput } from '@/components/inputs/switch_input';

export const InputWidgetPage = () => {
    const [selectedOption, setSelectedOption] = useState('option1');
    const [selectedRadio, setSelectedRadio] = useState('option1');
    const [isSwitchOn, setSwitchOn] = useState(true);

    return (
        <Accordion title='Input' style={{ width: '100%' }} scrollable maxBodyHeight={600}>
            <Text>Input Text</Text>
            <Input placeholder='Type something...' onChangeText={(text) => console.log('Input changed:', text)} />

            <Text>Input Number</Text>
            <Input placeholder='Type a number...' keyboardType='numeric' onChangeText={(text) => console.log('Input changed:', text)} />

            <Text>Input Email</Text>
            <Input placeholder='Type an email...' keyboardType='email-address' onChangeText={(text) => console.log('Input changed:', text)} />

            <Text>Input Multiline</Text>
            <Input placeholder='Type something...' multiline onChangeText={(text) => console.log('Input changed:', text)} />

            <Text>Input Password</Text>
            <PasswordInput placeholder='Type your password...' onChangeText={(text) => console.log('Password changed:', text)} />

            <Text>Input Dropdown</Text>
            <DropdownInput  options={[
                { label: 'Option 1', value: 'option1' },
                { label: 'Option 2', value: 'option2' },
                { label: 'Option 3', value: 'option3' },
            ]} value={selectedOption} onChange={(value) => {
                setSelectedOption(value);
                console.log('Dropdown changed:', value);
            }} />

            <Text>Standard Input Date</Text>
            <StdDateInput placeholder='DD/MM/YYYY' onChange={(date) => console.log('Date changed:', date)} value={null} />

            <Text>Input Radio</Text>
            <RadioInput options={[
                { label: 'Option 1', value: 'option1' },
                { label: 'Option 2', value: 'option2' },
                { label: 'Option 3', value: 'option3' },
            ]} value={selectedRadio} onChange={(value) => {
                setSelectedRadio(value);
                console.log('Radio changed:', value);
            }} />

            <Text>Input Checkbox</Text>
            <CheckboxInput options={[
                { label: 'Option 1', value: 'option1' },
                { label: 'Option 2', value: 'option2' },
                { label: 'Option 3', value: 'option3' },
            ]} value={['option1']} onChange={(values) => {
                console.log('Checkbox changed:', values);
            }} />

            <Text>Input Switch</Text>
            <SwitchInput options={[
                { label: 'On', value: 'on' },
                { label: 'Off', value: 'off' },
            ]} 
            value={isSwitchOn} 
            onValueChange={(value) => {
                setSwitchOn(value);
                console.log('Switch changed:', value);
            }} 
            showOuterLabels={false}
            showInnerLabel={true}
            />
        </Accordion>
    );
};