import React from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from 'react-native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { useSettings } from '../context/SettingsContext';
import { useFinance } from '../context/FinanceContext';
import { Ionicons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';

export const TaxAssistantScreen = () => {
    const { t, primaryColor } = useSettings();
    const { balance, transactions } = useFinance();
    const navigation = useNavigation();

    // Mock Tax Logic
    const grossIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const taxableIncome = Math.max(0, grossIncome - totalExpenses);
    const estimatedTax = taxableIncome * 0.15; // Placeholder 15% tax

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={28} color={theme.colors.text} />
                </TouchableOpacity>
                <Typography variant="subHeader" style={{ marginLeft: 16 }}>{t('tax_assistant')}</Typography>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.summaryCard}>
                    <Typography variant="caption" color={theme.colors.textSecondary}>Estimación Mensual (SAT/IRS)</Typography>
                    <Typography variant="header" style={{ color: primaryColor, fontSize: 40 }}>${estimatedTax.toFixed(2)}</Typography>
                    <Typography variant="body" color={theme.colors.textSecondary}>Impuesto Proyectado</Typography>
                </View>

                <View style={styles.details}>
                    <DetailRow label="Ingresos Totales" value={`$${grossIncome}`} />
                    <DetailRow label="Gastos Deductibles" value={`-$${totalExpenses}`} color={theme.colors.danger} />
                    <View style={styles.divider} />
                    <DetailRow label="Utilidad Gravable" value={`$${taxableIncome}`} />
                </View>

                <View style={styles.infoCard}>
                    <Ionicons name="information-circle-outline" size={24} color={primaryColor} />
                    <Typography variant="caption" style={{ marginLeft: 12, flex: 1 }}>
                        Esta es una estimación basada en tus notificaciones detectadas. Consulta con un contador profesional para tu declaración real.
                    </Typography>
                </View>

                <TouchableOpacity style={[styles.premiumBtn, { backgroundColor: primaryColor }]}>
                    <Typography variant="body" style={{ fontWeight: 'bold', color: '#FFF' }}>Generar Reporte PDF Premium</Typography>
                </TouchableOpacity>
            </ScrollView>
        </SafeAreaView>
    );
};

const DetailRow = ({ label, value, color }: { label: string, value: string, color?: string }) => (
    <View style={styles.row}>
        <Typography variant="body">{label}</Typography>
        <Typography variant="body" style={{ fontWeight: 'bold', color: color || theme.colors.text }}>{value}</Typography>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.m,
        borderBottomWidth: 1,
        borderBottomColor: theme.colors.divider,
    },
    content: {
        padding: theme.spacing.l,
    },
    summaryCard: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.xl,
        borderRadius: theme.borderRadius.l,
        alignItems: 'center',
        marginBottom: 24,
    },
    details: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: 24,
    },
    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        paddingVertical: 12,
    },
    divider: {
        height: 1,
        backgroundColor: theme.colors.divider,
        marginVertical: 4,
    },
    infoCard: {
        flexDirection: 'row',
        backgroundColor: 'rgba(242, 127, 13, 0.1)',
        padding: 16,
        borderRadius: theme.borderRadius.m,
        marginBottom: 32,
    },
    premiumBtn: {
        padding: 18,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
    },
});
