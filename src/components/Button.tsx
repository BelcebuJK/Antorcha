import React from 'react';
import { TouchableOpacity, ActivityIndicator, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { theme } from '../theme';
import { Typography } from './Typography';

interface ButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'outline';
    loading?: boolean;
    style?: ViewStyle;
}

export const Button = ({
    title,
    onPress,
    variant = 'primary',
    loading = false,
    style
}: ButtonProps) => {

    const getBackground = (): [string, string, ...string[]] => {
        if (variant === 'primary') return ['#FF8C00', '#F27F0D']; // Orange Gradient
        if (variant === 'secondary') return [theme.colors.surface, theme.colors.surface];
        return ['transparent', 'transparent'];
    };

    const content = (
        <>
            {loading ? (
                <ActivityIndicator color="#FFF" />
            ) : (
                <Typography
                    variant="subHeader"
                    color={variant === 'outline' ? theme.colors.primary : '#FFF'}
                    style={{ fontSize: 16, fontWeight: '700' }}
                >
                    {title}
                </Typography>
            )}
        </>
    );

    if (variant === 'primary') {
        return (
            <TouchableOpacity onPress={onPress} disabled={loading} activeOpacity={0.8} style={[styles.container, style]}>
                <LinearGradient
                    colors={getBackground()}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.gradient}
                >
                    {content}
                </LinearGradient>
            </TouchableOpacity>
        );
    }

    return (
        <TouchableOpacity
            onPress={onPress}
            disabled={loading}
            activeOpacity={0.7}
            style={[
                styles.container,
                styles.gradient,
                variant === 'outline' && styles.outline,
                { backgroundColor: variant === 'secondary' ? theme.colors.surface : 'transparent' },
                style
            ]}
        >
            {content}
        </TouchableOpacity>
    );
};

const styles = StyleSheet.create({
    container: {
        borderRadius: theme.borderRadius.l,
        overflow: 'hidden', // For gradient
        height: 56,
    },
    gradient: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingHorizontal: theme.spacing.l,
    },
    outline: {
        borderWidth: 1,
        borderColor: theme.colors.primary,
    }
});
