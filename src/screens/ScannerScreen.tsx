import React, { useEffect, useState } from 'react';
import { View, StyleSheet, SafeAreaView, Animated } from 'react-native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { Button } from '../components/Button';
import { useNavigation } from '@react-navigation/native';
import { useFinance } from '../context/FinanceContext';
import { Ionicons } from '@expo/vector-icons';

export const ScannerScreen = () => {
    const navigation = useNavigation<any>();
    const { scanForDeductions } = useFinance();
    const [scanning, setScanning] = useState(true);
    const [foundAmount, setFoundAmount] = useState(0);

    useEffect(() => {
        const runScan = async () => {
            const amount = await scanForDeductions();
            setFoundAmount(amount);
            setScanning(false);
        };
        runScan();
    }, []);

    if (scanning) {
        return (
            <SafeAreaView style={[styles.container, { justifyContent: 'center', alignItems: 'center' }]}>
                <Ionicons name="scan-circle-outline" size={100} color={theme.colors.primary} />
                <Typography variant="header" style={{ marginTop: 24 }}>Analizando...</Typography>
                <Typography variant="body" color={theme.colors.textSecondary}>Buscando deducciones en SMS antiguos</Typography>
            </SafeAreaView>
        );
    }

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.content}>
                <View style={styles.header}>
                    <Ionicons name="checkmark-circle" size={64} color={theme.colors.success} />
                    <Typography variant="header" style={{ marginTop: 16 }}>Análisis Completado</Typography>
                </View>

                <View style={styles.resultCard}>
                    {foundAmount > 0 ? (
                        <>
                            <Typography variant="body" align="center" color={theme.colors.textSecondary}>
                                Encontramos deducciones no reclamadas por:
                            </Typography>
                            <Typography variant="header" align="center" style={styles.amount}>
                                ${foundAmount} MXN
                            </Typography>
                            <View style={styles.divider} />
                            <Typography variant="caption" align="center">
                                Estas transacciones se han guardado automáticamente en tu historial.
                            </Typography>
                        </>
                    ) : (
                        <>
                            <Typography variant="subHeader" align="center">No se encontraron gastos nuevos</Typography>
                            <Typography variant="body" align="center" color={theme.colors.textSecondary} style={{ marginTop: 8 }}>
                                Tu historial está al día. Antorcha seguirá monitoreando tus mensajes automáticamente.
                            </Typography>
                        </>
                    )}
                </View>

                <View style={styles.spacer} />

                <View style={styles.privacyBadge}>
                    <Ionicons name="shield-checkmark" size={16} color={theme.colors.success} />
                    <Typography variant="caption" color={theme.colors.success} style={{ marginLeft: 6 }}>
                        Tus datos no salen de tu dispositivo
                    </Typography>
                </View>

                <Button
                    title="Reclamar y Activar Antorcha"
                    onPress={() => navigation.navigate('Dashboard')}
                    style={{ marginTop: 16 }}
                />
            </View>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        flex: 1,
        padding: theme.spacing.xl,
    },
    header: {
        alignItems: 'center',
        marginVertical: theme.spacing.xl,
    },
    resultCard: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.l,
        borderWidth: 1,
        borderColor: theme.colors.primary,
        shadowColor: theme.colors.primary,
        shadowOffset: { width: 0, height: 0 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    amount: {
        fontSize: 48,
        color: theme.colors.primary,
        marginVertical: theme.spacing.m,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginVertical: theme.spacing.m,
    },
    foundItem: {
        flexDirection: 'row',
        alignItems: 'center',
        marginVertical: 4,
    },
    spacer: {
        flex: 1,
    },
    privacyBadge: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0, 230, 118, 0.1)',
        padding: 8,
        borderRadius: 16,
        alignSelf: 'center',
    },
});
