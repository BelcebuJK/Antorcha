import React, { ReactNode } from 'react';
import { Text, TextStyle, StyleSheet } from 'react-native';
import { theme } from '../theme';

interface TypographyProps {
    children: ReactNode;
    variant?: 'header' | 'subHeader' | 'body' | 'caption';
    color?: string;
    style?: TextStyle;
    align?: 'left' | 'center' | 'right';
}

export const Typography = ({
    children,
    variant = 'body',
    color = theme.colors.text,
    style,
    align = 'left'
}: TypographyProps) => {
    const textStyle = {
        ...theme.typography[variant],
        color,
        textAlign: align,
    } as TextStyle;

    return (
        <Text style={[textStyle, style]}>
            {children}
        </Text>
    );
};
