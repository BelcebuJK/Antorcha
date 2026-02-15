import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, Platform, Linking, Alert } from 'react-native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { Button } from '../components/Button';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

import { checkNotificationPermission, requestNotificationPermission } from '../services/NotificationService';

export const PermissionsScreen = () => {
    const navigation = useNavigation<any>();

    const openSettings = async () => {
        requestNotificationPermission();
    };

    const checkStatus = async () => {
        if (Platform.OS !== 'android') {
            // On web/iOS, we can't observe notifications anyway.
            navigation.replace('Dashboard');
            return;
        }

        const allowed = await checkNotificationPermission();
        if (allowed) {
            navigation.replace('Dashboard');
        } else {
            Alert.alert("Permiso Pendiente", "Por favor activa el permiso de 'Acceso a Notificaciones' para continuar.");
        }
    };

    const isWeb = Platform.OS === 'web';

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.iconContainer}>
                    <Ionicons name="notifications-circle" size={100} color={theme.colors.primary} />
                </View>

                <Typography variant="header" align="center" style={styles.title}>
                    {isWeb ? 'Acceso Web Antorcha' : 'Necesitamos tu permiso'}
                </Typography>

                <Typography variant="body" align="center" style={styles.description}>
                    {isWeb
                        ? 'Estás en la versión Web. Esta versión es ideal para gestionar tus finanzas y ver reportes. Para la detección automática de viajes, usa la App nativa de Android.'
                        : 'Para que Antorcha funcione automáticamente y detecte tus viajes y ganancias, necesitamos poder leer las notificaciones de Uber y Didi.'
                    }
                </Typography>

                <View style={styles.card}>
                    <View style={styles.row}>
                        <Ionicons name={isWeb ? "stats-chart" : "eye-outline"} size={32} color={theme.colors.text} />
                        <View style={styles.textContainer}>
                            <Typography variant="subHeader">{isWeb ? 'Gestión Central' : '¿Qué leemos?'}</Typography>
                            <Typography variant="caption" color={theme.colors.textSecondary}>
                                {isWeb
                                    ? 'Consulta tus utilidades, calcula tus impuestos y ajusta tu configuración desde cualquier lugar.'
                                    : 'Solo leemos notificaciones de aplicaciones de transporte y bancos seleccionados.'
                                }
                            </Typography>
                        </View>
                    </View>
                </View>

                <View style={[styles.card, { marginTop: 16 }]}>
                    <View style={styles.row}>
                        <Ionicons name="phone-portrait-outline" size={32} color={theme.colors.primary} />
                        <View style={styles.textContainer}>
                            <Typography variant="subHeader">Detección Automática</Typography>
                            <Typography variant="caption" color={theme.colors.textSecondary}>
                                Requiere la instalación del APK en un dispositivo Android para capturar datos en tiempo real.
                            </Typography>
                        </View>
                    </View>
                </View>

                <View style={styles.spacer} />

                <Button
                    title={isWeb ? "Continuar al Panel Principal" : "Activar Permiso en Configuración"}
                    onPress={isWeb ? checkStatus : openSettings}
                    style={{ marginBottom: 16 }}
                />

                {!isWeb && (
                    <Button
                        title="Ya activé el permiso"
                        variant="outline"
                        onPress={checkStatus}
                    />
                )}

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
        alignItems: 'center',
    },
    iconContainer: {
        marginTop: theme.spacing.xl * 2,
        marginBottom: theme.spacing.xl,
    },
    title: {
        fontSize: 32,
        marginBottom: theme.spacing.m,
    },
    description: {
        fontSize: 18,
        marginBottom: theme.spacing.xl,
        lineHeight: 26,
    },
    card: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.m,
        width: '100%',
    },
    row: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    textContainer: {
        flex: 1,
        marginLeft: theme.spacing.m,
    },
    spacer: {
        flex: 1,
        minHeight: 40,
    },
});
