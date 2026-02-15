import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { Typography } from '../components/Typography';
import { theme } from '../theme';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { Ionicons } from '@expo/vector-icons';

const LargeSocialButton = ({ icon, color, label, onPress }: { icon: any, color: string, label: string, onPress: () => void }) => (
    <TouchableOpacity style={[styles.largeSocialButton, { borderColor: color + '44' }]} onPress={onPress}>
        <Ionicons name={icon} size={28} color={color} />
        <Typography variant="body" style={{ marginLeft: 16, fontWeight: 'bold' }}>{label}</Typography>
    </TouchableOpacity>
);

export const LoginScreen = () => {
    const { signInWithGoogle } = useAuth();
    const { t, primaryColor } = useSettings();

    const socialLoginNotAvailable = (provider: string) => {
        Alert.alert(t('coming_soon'), `${provider} estará disponible próximamente.`);
    };

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.header}>
                    <Typography variant="header" align="center" color={primaryColor} style={{ fontSize: 52, marginBottom: 8 }}>Antorcha</Typography>
                    <Typography variant="subHeader" align="center" style={{ opacity: 0.9 }}>
                        {t('welcome')}
                    </Typography>
                    <Typography variant="caption" align="center" color={theme.colors.textSecondary} style={{ marginTop: 8 }}>
                        Acceso exclusivo para conductores profesionales
                    </Typography>
                </View>

                <View style={styles.socialForm}>
                    <LargeSocialButton
                        icon="logo-google"
                        color="#DB4437"
                        label="Continuar con Google"
                        onPress={signInWithGoogle}
                    />

                    <LargeSocialButton
                        icon="logo-apple"
                        color="#FFFFFF"
                        label="Continuar con Apple"
                        onPress={() => socialLoginNotAvailable('Apple')}
                    />

                    <LargeSocialButton
                        icon="mail"
                        color="#0078D4"
                        label="Continuar con Microsoft / Hotmail"
                        onPress={() => socialLoginNotAvailable('Microsoft')}
                    />
                </View>

                <View style={styles.footer}>
                    <Typography variant="caption" align="center" color={theme.colors.textSecondary}>
                        Al continuar, aceptas nuestros términos y condiciones.
                    </Typography>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flexGrow: 1,
        padding: theme.spacing.xl,
        justifyContent: 'center',
    },
    header: {
        marginBottom: 60,
    },
    socialForm: {
        gap: 16,
    },
    largeSocialButton: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: 18,
        borderRadius: theme.borderRadius.l,
        borderWidth: 1,
        elevation: 3,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.2,
        shadowRadius: 4,
    },
    footer: {
        marginTop: 60,
    }
});
