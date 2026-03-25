import appTheme from '@/theme';
import React, { useEffect, useMemo, useState } from 'react';
import { StyleProp, TextInput, TextStyle } from 'react-native';

type StdDateInputProps = {
    value: Date | null;
    onChange: (date: Date | null) => void;
    placeholder?: string;
    style?: StyleProp<TextStyle>;
    displayFormat?: string;
    errorMessage?: string;
};

const pad2 = (v: number) => String(v).padStart(2, '0');

const formatDate = (date: Date, format: string) => {
    const map: Record<string, string> = {
        DD: pad2(date.getDate()),
        MM: pad2(date.getMonth() + 1),
        YYYY: String(date.getFullYear()),
        YY: String(date.getFullYear()).slice(-2),
    };

    return format.replace(/YYYY|YY|MM|DD/g, (token) => map[token]);
};

const escapeRegex = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const applyDateMask = (rawValue: string, format: string) => {
    const digitsOnly = rawValue.replace(/\D/g, '');
    const tokenPattern = /(YYYY|YY|MM|DD)/g;

    let result = '';
    let formatCursor = 0;
    let digitCursor = 0;
    let match: RegExpExecArray | null;

    while ((match = tokenPattern.exec(format)) !== null) {
        const token = match[0];
        const tokenStart = match.index;
        const tokenEnd = tokenStart + token.length;

        const separator = format.slice(formatCursor, tokenStart);
        const neededDigits = token === 'YYYY' ? 4 : 2;
        const tokenDigits = digitsOnly.slice(digitCursor, digitCursor + neededDigits);

        if (!tokenDigits) break;

        result += separator;
        result += tokenDigits;

        formatCursor = tokenEnd;
        digitCursor += tokenDigits.length;

        if (tokenDigits.length < neededDigits) {
            return result;
        }
    }

    const hasRemainingFormat = formatCursor < format.length;
    if (hasRemainingFormat && digitCursor >= digitsOnly.length) {
        return result;
    }

    return result;
};

const parseDateWithFormat = (rawValue: string, format: string): Date | null => {
    const text = rawValue.trim();
    if (!text) return null;

    const tokenPattern = /(YYYY|YY|MM|DD)/g;
    let pattern = '^';
    let lastIndex = 0;

    const tokenOrder: string[] = [];
    let match: RegExpExecArray | null;

    while ((match = tokenPattern.exec(format)) !== null) {
        const token = match[0];
        const tokenStart = match.index;
        const tokenEnd = tokenStart + token.length;

        pattern += escapeRegex(format.slice(lastIndex, tokenStart));

        if (token === 'YYYY') pattern += '(\\d{4})';
        if (token === 'YY') pattern += '(\\d{2})';
        if (token === 'MM') pattern += '(\\d{1,2})';
        if (token === 'DD') pattern += '(\\d{1,2})';

        tokenOrder.push(token);
        lastIndex = tokenEnd;
    }

    pattern += escapeRegex(format.slice(lastIndex));
    pattern += '$';

    const matcher = new RegExp(pattern);
    const parts = matcher.exec(text);
    if (!parts) return null;

    let year = 0;
    let month = 1;
    let day = 1;

    tokenOrder.forEach((token, index) => {
        const value = Number(parts[index + 1]);
        if (token === 'YYYY') year = value;
        if (token === 'YY') year = value >= 70 ? 1900 + value : 2000 + value;
        if (token === 'MM') month = value;
        if (token === 'DD') day = value;
    });

    if (month < 1 || month > 12) return null;
    if (day < 1 || day > 31) return null;

    const date = new Date(year, month - 1, day);
    const isValid =
        date.getFullYear() === year &&
        date.getMonth() === month - 1 &&
        date.getDate() === day;

    return isValid ? date : null;
};

export const StdDateInput = ({
    errorMessage,
    displayFormat = 'DD/MM/YYYY',
    ...props
}: StdDateInputProps) => {
    const { style, value, onChange, placeholder } = props;
    const theme = appTheme;
    const defaultDateStyle: TextStyle = {
        minWidth: '100%',
        backgroundColor: theme.colors.shades.white,
        color: theme.colors.shades.black,
        borderRadius: theme.borderRadius.small,
        borderColor: errorMessage ? theme.colors.accent : theme.colors.shades.black,
        padding: theme.spacing.small,
        paddingRight: 42,
        fontSize: theme.fontSizes.medium,
    }
    const maxLength = useMemo(() => displayFormat.length, [displayFormat]);

    const formattedValue = useMemo(() => {
        return value ? formatDate(value, displayFormat) : '';
    }, [value, displayFormat]);

    const [textValue, setTextValue] = useState(formattedValue);

    useEffect(() => {
        setTextValue(formattedValue);
    }, [formattedValue]);

    return (
        <TextInput
            placeholder={placeholder || displayFormat}
            value={textValue}
            maxLength={maxLength}
            keyboardType='numbers-and-punctuation'
            onChangeText={(text) => {
                const maskedValue = applyDateMask(text, displayFormat);
                setTextValue(maskedValue);
                onChange(parseDateWithFormat(maskedValue, displayFormat));
            }}
            style={{ ...defaultDateStyle, ...style }}
        />
    );
};