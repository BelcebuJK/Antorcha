import React from 'react';
import { View, StyleSheet, SafeAreaView, TouchableOpacity, Alert, ScrollView } from 'react-native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { useAuth } from '../context/AuthContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { useSettings } from '../context/SettingsContext';

export const SettingsScreen = () => {
    const { user, logout, deleteAccount } = useAuth();
    const navigation = useNavigation<any>();
    const { language, setLanguage, primaryColor, setPrimaryColor, t } = useSettings();

    const handleLogout = async () => {
        try {
            await logout();
        } catch (error) {
            Alert.alert('Error', 'No se pudo cerrar sesión');
        }
    };

    const handleDeleteAccount = () => {
        Alert.alert(
            "Eliminar Cuenta",
            "¿Estás seguro? Esta acción eliminará permanentemente todos tus datos de Antorcha. No se puede deshacer.",
            [
                { text: "Cancelar", style: "cancel" },
                {
                    text: "Eliminar Permanentemente",
                    style: "destructive",
                    onPress: async () => {
                        try {
                            await deleteAccount();
                        } catch (e) {
                            Alert.alert("Error", "Para eliminar tu cuenta, debes haber iniciado sesión recientemente. Por favor, cierra sesión y vuelve a entrar.");
                        }
                    }
                }
            ]
        );
    };

    const colors = [
        { name: 'Antorcha Gold', value: '#FFD700' },
        { name: 'Uber Blue', value: '#0078D4' },
        { name: 'Didi Orange', value: '#FF8C00' },
        { name: 'Pro Green', value: '#4CAF50' },
        { name: 'Elegant Purple', value: '#9C27B0' },
    ];

    const SettingItem = ({ icon, title, value, onPress, color = theme.colors.text }: any) => (
        <TouchableOpacity style={styles.settingItem} onPress={onPress}>
            <View style={styles.settingLeft}>
                <Ionicons name={icon} size={24} color={color} />
                <Typography variant="body" style={{ marginLeft: 16, color }}>{title}</Typography>
            </View>
            <Typography variant="caption" color={theme.colors.textSecondary}>{value}</Typography>
        </TouchableOpacity>
    );

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Typography variant="subHeader" style={{ marginLeft: 16 }}>{t('settings')}</Typography>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.section}>
                    <Typography variant="caption" color={primaryColor} style={styles.sectionTitle}>PERSONALIZACIÓN</Typography>
                    <SettingItem
                        icon="language"
                        title={t('language')}
                        value={language === 'es' ? 'Español' : 'English'}
                        onPress={() => setLanguage(language === 'es' ? 'en' : 'es')}
                    />

                    <View style={styles.colorSection}>
                        <Typography variant="body" style={{ marginBottom: 12 }}>{t('theme')}</Typography>
                        <View style={styles.colorRow}>
                            {colors.map((c) => (
                                <TouchableOpacity
                                    key={c.value}
                                    style={[
                                        styles.colorCircle,
                                        { backgroundColor: c.value },
                                        primaryColor === c.value && styles.activeColor
                                    ]}
                                    onPress={() => setPrimaryColor(c.value)}
                                />
                            ))}
                        </View>
                    </View>
                </View>

                <View style={styles.section}>
                    <Typography variant="caption" color={primaryColor} style={styles.sectionTitle}>CUENTA</Typography>
                    <Typography variant="body" style={{ marginLeft: 16, marginBottom: 8, fontSize: 14, opacity: 0.7 }}>{user?.email}</Typography>

                    <SettingItem
                        icon="log-out-outline"
                        title={t('logout')}
                        onPress={handleLogout}
                    />
                </View>

                <View style={[styles.section, { marginTop: 40 }]}>
                    <Typography variant="caption" color={theme.colors.danger} style={styles.sectionTitle}>ZONA DE PELIGRO</Typography>
                    <SettingItem
                        icon="trash-outline"
                        title="Eliminar Cuenta Permanentemente"
                        color={theme.colors.danger}
                        onPress={handleDeleteAccount}
                    />
                </View>

                <View style={styles.footer}>
                    <Typography variant="caption" align="center">Antorcha Pro v1.0.2</Typography>
                    <Typography variant="caption" align="center" style={{ marginTop: 4 }}>Hecho para conductores profesionales</Typography>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.l,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    content: {
        paddingVertical: theme.spacing.l,
    },
    section: {
        marginBottom: 32,
    },
    sectionTitle: {
        marginLeft: theme.spacing.l,
        marginBottom: 8,
        fontWeight: 'bold',
        letterSpacing: 1,
    },
    settingItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: theme.spacing.l,
        backgroundColor: theme.colors.surface,
        borderBottomWidth: 1,
        borderBottomColor: '#222',
    },
    settingLeft: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    colorSection: {
        padding: theme.spacing.l,
        backgroundColor: theme.colors.surface,
    },
    colorRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },
    colorCircle: {
        width: 40,
        height: 40,
        borderRadius: 20,
        borderWidth: 2,
        borderColor: 'transparent',
    },
    activeColor: {
        borderColor: '#fff',
        transform: [{ scale: 1.1 }],
    },
    footer: {
        marginTop: 20,
        paddingBottom: 40,
        opacity: 0.5,
    }
});
