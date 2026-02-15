import React from 'react';
import { View, StyleSheet, SafeAreaView, StatusBar, Image } from 'react-native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { Button } from '../components/Button';
import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export const OnboardingScreen = () => {
    const navigation = useNavigation<any>();

    return (
        <SafeAreaView style={styles.container}>
            <StatusBar barStyle="light-content" />
            <LinearGradient
                colors={['rgba(242, 127, 13, 0.15)', 'transparent']}
                style={styles.backgroundGradient}
            />

            <View style={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="flame" size={80} color={theme.colors.primary} />
                </View>

                <Typography variant="header" align="center" style={styles.title}>
                    Antorcha
                </Typography>

                <Typography variant="subHeader" align="center" style={styles.subtitle} color={theme.colors.textSecondary}>
                    Tu Copiloto Financiero
                </Typography>

                <View style={styles.features}>
                    <FeatureItem icon="flash" text="Detecta ingresos automáticos" />
                    <FeatureItem icon="calculator" text="Calcula tu utilidad real" />
                    <FeatureItem icon="shield-checkmark" text="100% Privado y Seguro" />
                </View>

                <View style={styles.spacer} />

                <Button
                    title="Comenzar"
                    onPress={() => navigation.navigate('Login')}
                />

            </View>
        </SafeAreaView>
    );
};

const FeatureItem = ({ icon, text }: { icon: any, text: string }) => (
    <View style={styles.featureItem}>
        <Ionicons name={icon} size={24} color={theme.colors.secondary} style={{ marginRight: 12 }} />
        <Typography variant="body">{text}</Typography>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    backgroundGradient: {
        position: 'absolute',
        left: 0,
        right: 0,
        top: 0,
        height: 300,
    },
    content: {
        flex: 1,
        padding: theme.spacing.xl,
        justifyContent: 'center',
    },
    iconContainer: {
        alignSelf: 'center',
        marginBottom: theme.spacing.l,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.5,
        shadowRadius: 20,
        elevation: 10,
    },
    title: {
        fontSize: 40,
        marginBottom: theme.spacing.xs,
        color: '#FFF',
    },
    subtitle: {
        marginBottom: theme.spacing.xl,
    },
    features: {
        marginTop: theme.spacing.l,
        gap: theme.spacing.m,
    },
    featureItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.05)',
    },
    spacer: {
        flex: 1,
    },
});
