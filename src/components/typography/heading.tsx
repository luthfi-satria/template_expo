import appTheme from "@/theme";
import { StyleProp, Text, TextStyle } from "react-native";

interface HeadingWidgetProps {
    level?: 1 | 2 | 3 | 4 | 5 | 6;
    children: React.ReactNode;
    style?: StyleProp<TextStyle>;
    align?: 'left' | 'center' | 'right';
}
export const HeadingComponent = ({ level = 1, children, style, align = 'left' }: HeadingWidgetProps) => {
    const getTypeStyle = () => {
        switch (level) {
            case 1:
                return { fontSize: appTheme.headings.h1.fontSize, fontWeight: appTheme.headings.h1.fontWeight };
            case 2:
                return { fontSize: appTheme.headings.h2.fontSize, fontWeight: appTheme.headings.h2.fontWeight };
            case 3:
                return { fontSize: appTheme.headings.h3.fontSize, fontWeight: appTheme.headings.h3.fontWeight };
            case 4:
                return { fontSize: appTheme.headings.h4.fontSize, fontWeight: appTheme.headings.h4.fontWeight };
            case 5:
                return { fontSize: appTheme.headings.h5.fontSize, fontWeight: appTheme.headings.h5.fontWeight };
            case 6:
                return { fontSize: appTheme.headings.h6.fontSize, fontWeight: appTheme.headings.h6.fontWeight };
            default:
                return {};
        }
    }
    return (
        <Text style={[getTypeStyle(), { textAlign: align }, style]}>
            {children}
        </Text>
    )
}