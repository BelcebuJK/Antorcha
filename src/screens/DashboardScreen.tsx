import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity, Alert, Linking } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { useFinance, Transaction } from '../context/FinanceContext';
import { useSettings } from '../context/SettingsContext';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Button } from '../components/Button';
import { coPilotService } from '../services/CoPilotService';
import { Platform } from 'react-native';

export const DashboardScreen = () => {
    const navigation = useNavigation<any>();
    const { balance, transactions, isPrivacyMode } = useFinance();
    const { t, primaryColor } = useSettings();

    const isWeb = Platform.OS === 'web';

    const simulateTrip = () => {
        const mockTrips = [
            { id: '1', source: 'Uber' as const, distance: 12.5, time: 25, fare: 180 },
            { id: '2', source: 'Didi' as const, distance: 5.2, time: 10, fare: 45 },
            { id: '3', source: 'Uber' as const, distance: 22, time: 40, fare: 450 },
        ];
        const randomTrip = mockTrips[Math.floor(Math.random() * mockTrips.length)];
        coPilotService.triggerDetection(randomTrip);
    };

    // Use actual transaction data for calculation
    const incomes = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);
    const netIncome = incomes - expenses;

    return (
        <SafeAreaView style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>

                {/* Header */}
                <View style={styles.header}>
                    <View>
                        <Typography variant="subHeader" color={theme.colors.textSecondary}>{t('welcome')}</Typography>
                        <Typography variant="caption" color={theme.colors.success}>🟢 {t('online')}</Typography>
                    </View>
                    <View style={styles.headerActions}>
                        {isWeb && (
                            <TouchableOpacity
                                style={styles.downloadButton}
                                onPress={() => Linking.openURL('https://antorcha-driver-app-v1.web.app/install.html')}
                            >
                                <Ionicons name="cloud-download-outline" size={24} color={theme.colors.success} />
                                <Typography variant="caption" style={{ color: theme.colors.success, fontWeight: 'bold' }}>APK</Typography>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity onPress={() => navigation.navigate('Settings')} style={styles.settingsButton}>
                            <Ionicons name="settings-outline" size={32} color={theme.colors.text} />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Balance Card */}
                <LinearGradient
                    colors={[primaryColor, primaryColor + '99']}
                    style={styles.balanceCard}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                >
                    <Typography variant="caption" color="#FFFFFFCC">{t('net_income')}</Typography>
                    <Typography variant="header" style={styles.balanceText}>
                        ${isPrivacyMode ? '••••••' : netIncome.toFixed(2)}
                    </Typography>
                    <View style={styles.netIncomeContainer}>
                        <View>
                            <Typography variant="caption" color="#FFFFFFCC">Ganancias</Typography>
                            <Typography variant="body" style={{ color: '#FFF', fontWeight: 'bold' }}>${incomes.toFixed(2)}</Typography>
                        </View>
                        <View style={styles.verticalDivider} />
                        <View>
                            <Typography variant="caption" color="#FFFFFFCC">Deducciones</Typography>
                            <Typography variant="body" style={{ color: '#FFF', fontWeight: 'bold' }}>-${expenses.toFixed(2)}</Typography>
                        </View>
                    </View>
                </LinearGradient>

                {/* Insights Card */}
                <TouchableOpacity style={[styles.insightsCard, { borderColor: primaryColor }]} onPress={() => navigation.navigate('TaxAssistant')}>
                    <Ionicons name="bulb-outline" size={24} color={primaryColor} />
                    <View style={{ marginLeft: 12, flex: 1 }}>
                        <Typography variant="body" style={{ fontWeight: 'bold' }}>{t('insights')}</Typography>
                        <Typography variant="caption" color={theme.colors.textSecondary}>
                            "Tus gastos han bajado un 5% esta semana. ¡Buen trabajo!"
                        </Typography>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color={theme.colors.divider} />
                </TouchableOpacity>

                {/* Utility Stats */}
                <View style={styles.statsRow}>
                    <View style={styles.statCard}>
                        <Ionicons name="battery-charging" size={24} color={theme.colors.success} />
                        <Typography variant="caption" style={{ marginTop: 4 }}>Optimizado</Typography>
                    </View>
                    <View style={styles.statCard}>
                        <Ionicons name="notifications" size={24} color={primaryColor} />
                        <Typography variant="caption" style={{ marginTop: 4 }}>Escáner ON</Typography>
                    </View>
                    {isWeb && (
                        <TouchableOpacity style={[styles.statCard, { borderColor: '#9C27B0' }]} onPress={simulateTrip}>
                            <Ionicons name="play-circle" size={24} color="#9C27B0" />
                            <Typography variant="caption" style={{ marginTop: 4, color: '#9C27B0', fontWeight: 'bold' }}>Simular</Typography>
                        </TouchableOpacity>
                    )}
                    <TouchableOpacity style={styles.statCard} onPress={() => navigation.navigate('FareCalculator')}>
                        <Ionicons name="car-sport" size={24} color={theme.colors.secondary} />
                        <Typography variant="caption" style={{ marginTop: 4 }}>Tarifa IA</Typography>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.statCard} onPress={() => navigation.navigate('TaxAssistant')}>
                        <Ionicons name="receipt" size={24} color="#4CAF50" />
                        <Typography variant="caption" style={{ marginTop: 4 }}>Impuestos</Typography>
                    </TouchableOpacity>
                </View>

                {/* Transactions */}
                <View style={styles.sectionHeader}>
                    <Typography variant="subHeader">{t('expenses')}</Typography>
                    <TouchableOpacity>
                        <Typography variant="caption" color={primaryColor}>Ver todo</Typography>
                    </TouchableOpacity>
                </View>

                {transactions.length > 0 ? (
                    transactions.slice(0, 5).map((tx) => (
                        <TransactionItem key={tx.id} tx={tx} />
                    ))
                ) : (
                    <View style={styles.emptyState}>
                        <Typography variant="body" color={theme.colors.textSecondary}>No hay actividad aún.</Typography>
                        <ToolButton
                            icon="calculator"
                            title="Calculadora IA"
                            color="#9C27B0"
                            onPress={() => navigation.navigate('FareCalculator')}
                        />
                        <ToolButton
                            icon="receipt"
                            title={t('tax_assistant')}
                            color="#4CAF50"
                            onPress={() => navigation.navigate('TaxAssistant')}
                        />
                    </View>
                )}

                <Button
                    title={t('scanner')}
                    onPress={() => navigation.navigate('Scanner')}
                    style={{ marginTop: 24, backgroundColor: primaryColor }}
                />

                {/* Ad Placeholder */}
                <View style={styles.adPlaceholder}>
                    <Typography variant="caption" color={theme.colors.textSecondary}>ANUNCIO</Typography>
                    <View style={styles.adBox}>
                        <Typography variant="body" align="center" color={theme.colors.textSecondary}>
                            Ahorra en combustible con la tarjeta Antorcha. [Saber más]
                        </Typography>
                    </View>
                </View>

            </ScrollView>
        </SafeAreaView>
    );
};

const ToolButton = ({ icon, title, color, onPress }: any) => (
    <TouchableOpacity style={[styles.toolButton, { borderColor: color + '33' }]} onPress={onPress}>
        <View style={[styles.toolIcon, { backgroundColor: color + '15' }]}>
            <Ionicons name={icon} size={24} color={color} />
        </View>
        <Typography variant="caption" style={{ fontWeight: '600', marginTop: 8 }}>{title}</Typography>
    </TouchableOpacity>
);

const TransactionItem = ({ tx }: { tx: Transaction }) => (
    <View style={styles.transactionItem}>
        <View style={[styles.iconBox, { backgroundColor: tx.type === 'income' ? 'rgba(0,230,118,0.1)' : 'rgba(255,82,82,0.1)' }]}>
            <Ionicons
                name={tx.type === 'income' ? "arrow-down" : "arrow-up"}
                size={20}
                color={tx.type === 'income' ? theme.colors.success : theme.colors.danger}
            />
        </View>
        <View style={{ flex: 1, marginLeft: 12 }}>
            <Typography variant="body" style={{ fontWeight: '600' }}>{tx.source}</Typography>
            <Typography variant="caption" color={theme.colors.textSecondary}>{tx.category} • {tx.date.toLocaleTimeString()}</Typography>
        </View>
        <Typography
            variant="body"
            color={tx.type === 'income' ? theme.colors.success : theme.colors.danger}
            style={{ fontWeight: 'bold' }}
        >
            {tx.type === 'income' ? '+' : '-'}${tx.amount}
        </Typography>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: theme.colors.background,
    },
    content: {
        padding: theme.spacing.m,
        paddingBottom: 40,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.l,
    },
    headerActions: {
        flexDirection: 'row',
        alignItems: 'center',
    },
    settingsButton: {
        marginLeft: 16,
        padding: 4,
    },
    downloadButton: {
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 12,
        borderWidth: 1,
    },
    balanceCard: {
        padding: theme.spacing.xl,
        borderRadius: theme.borderRadius.xl,
        marginBottom: theme.spacing.l,
        elevation: 8,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 10,
    },
    balanceText: {
        fontSize: 48,
        color: '#FFF',
        fontWeight: 'bold',
        marginVertical: theme.spacing.s,
    },
    netIncomeContainer: {
        flexDirection: 'row',
        marginTop: theme.spacing.m,
        paddingTop: theme.spacing.m,
        borderTopWidth: 1,
        borderTopColor: 'rgba(255,255,255,0.2)',
    },
    verticalDivider: {
        width: 1,
        backgroundColor: 'rgba(255,255,255,0.2)',
        marginHorizontal: theme.spacing.l,
    },
    insightsCard: {
        flexDirection: 'row',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.l,
        borderWidth: 1,
        alignItems: 'center',
    },
    statsRow: {
        flexDirection: 'row',
        gap: theme.spacing.m,
        marginBottom: theme.spacing.xl,
    },
    statCard: {
        flex: 1,
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: theme.colors.divider,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: theme.spacing.m,
    },
    transactionItem: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.m,
        borderRadius: theme.borderRadius.m,
        marginBottom: theme.spacing.s,
    },
    iconBox: {
        width: 40,
        height: 40,
        borderRadius: 20,
        justifyContent: 'center',
        alignItems: 'center',
    },
    emptyState: {
        padding: 40,
        alignItems: 'center',
        flexDirection: 'row',
        flexWrap: 'wrap',
        justifyContent: 'center',
        gap: 16,
    },
    toolButton: {
        width: 100,
        height: 100,
        backgroundColor: theme.colors.surface,
        borderRadius: theme.borderRadius.l,
        borderWidth: 1,
        justifyContent: 'center',
        alignItems: 'center',
        padding: 10,
    },
    toolIcon: {
        width: 48,
        height: 48,
        borderRadius: 24,
        justifyContent: 'center',
        alignItems: 'center',
    },
    adPlaceholder: {
        marginTop: 40,
        marginBottom: 20,
        alignItems: 'center',
    },
    adBox: {
        width: '100%',
        height: 80,
        backgroundColor: theme.colors.surface,
        borderRadius: 8,
        borderStyle: 'dashed',
        borderWidth: 1,
        borderColor: theme.colors.divider,
        justifyContent: 'center',
        padding: 10,
        marginTop: 8,
    },
});
