import { StyleSheet, View } from "react-native";

interface ContainerProps {
    children: React.ReactNode;
    style?: object;
}

export const ContainerComponent = ({children, style}: ContainerProps) => {
    return (
        <View style={{ ...styles.container, ...style }}>
            {children}
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        position: 'relative',
        width: '100%',
    }
})