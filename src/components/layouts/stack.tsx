import { View } from "react-native";

interface StackComponentProps {
    children: React.ReactNode;
    direction?: 'row' | 'column';
    justifyContent?: 'center' | 'flex-start' | 'flex-end' | 'space-between' | 'space-around';
    alignItems?: 'center' | 'flex-start' | 'flex-end' | 'stretch';
    gap?: number;
    style?: object;
}
export const StackComponent = ({children, direction = 'column', justifyContent = 'flex-start', alignItems = 'flex-start', gap = 0, style}: StackComponentProps) => {
    return (
        <View style={{ flexDirection: direction, justifyContent, alignItems, gap, ...style }}>
            {children}
        </View>
    )
}