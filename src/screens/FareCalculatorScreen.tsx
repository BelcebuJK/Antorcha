import React, { useState } from 'react';
import { View, StyleSheet, SafeAreaView, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { theme } from '../theme';
import { Typography } from '../components/Typography';
import { Button } from '../components/Button';
import { Ionicons } from '@expo/vector-icons';
import { useSettings } from '../context/SettingsContext';

export const FareCalculatorScreen = ({ navigation }: any) => {
    const { t, primaryColor } = useSettings();
    const [distance, setDistance] = useState('');
    const [time, setTime] = useState('');
    const [fare, setFare] = useState('');
    const [result, setResult] = useState<any>(null);

    const calculateProfit = () => {
        const d = parseFloat(distance);
        const t_min = parseFloat(time);
        const f = parseFloat(fare);

        if (isNaN(d) || isNaN(t_min) || isNaN(f)) {
            Alert.alert("Error", "Por favor ingresa valores válidos.");
            return;
        }

        // Professional logic
        const gasCostPerKm = 1.8; // Estimated
        const wearCostPerKm = 0.5; // Maintenance
        const totalCost = (d * gasCostPerKm) + (d * wearCostPerKm);
        const platformFee = f * 0.25;
        const netProfit = f - platformFee - totalCost;
        const hourlyRate = (netProfit / t_min) * 60;

        let advice = "";
        let color = theme.colors.success;

        if (netProfit < 0) {
            advice = "¡Cuidado! Este viaje te hace perder dinero después de gastos.";
            color = theme.colors.danger;
        } else if (hourlyRate < 100) {
            advice = "Rendimiento bajo. Podrías encontrar algo mejor.";
            color = theme.colors.secondary;
        } else {
            advice = "¡Excelente viaje! La rentabilidad es alta.";
            color = theme.colors.success;
        }

        setResult({
            netProfit: netProfit.toFixed(2),
            hourlyRate: hourlyRate.toFixed(2),
            totalCost: totalCost.toFixed(2),
            advice,
            color
        });
    };

    return (
        <SafeAreaView style={styles.container}>
            <View style={styles.header}>
                <TouchableOpacity onPress={() => navigation.goBack()}>
                    <Ionicons name="arrow-back" size={24} color={theme.colors.text} />
                </TouchableOpacity>
                <Typography variant="subHeader" style={{ marginLeft: 16 }}>Calculadora de Rentabilidad IA</Typography>
            </View>

            <ScrollView contentContainerStyle={styles.content}>
                <View style={styles.card}>
                    <Typography variant="body" style={{ marginBottom: 8, fontWeight: 'bold' }}>Detalles del Viaje</Typography>

                    <Typography variant="caption">Distancia (km)</Typography>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="Ej. 15"
                        placeholderTextColor="#666"
                        value={distance}
                        onChangeText={setDistance}
                    />

                    <Typography variant="caption">Tiempo estimado (minutos)</Typography>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="Ej. 25"
                        placeholderTextColor="#666"
                        value={time}
                        onChangeText={setTime}
                    />

                    <Typography variant="caption">Tarifa sugerida ($ MXN)</Typography>
                    <TextInput
                        style={styles.input}
                        keyboardType="numeric"
                        placeholder="Ej. 120"
                        placeholderTextColor="#666"
                        value={fare}
                        onChangeText={setFare}
                    />

                    <Button title="Analizar con IA" onPress={calculateProfit} />
                </View>

                {result && (
                    <View style={[styles.resultCard, { borderColor: result.color }]}>
                        <Typography variant="subHeader" color={result.color} style={{ marginBottom: 16 }}>Resultado del Análisis</Typography>

                        <View style={styles.resRow}>
                            <Typography variant="body">Ganancia Neta:</Typography>
                            <Typography variant="body" style={{ fontWeight: 'bold' }}>${result.netProfit}</Typography>
                        </View>

                        <View style={styles.resRow}>
                            <Typography variant="body">Pago por Hora:</Typography>
                            <Typography variant="body" style={{ fontWeight: 'bold' }}>${result.hourlyRate}/hr</Typography>
                        </View>

                        <View style={styles.resRow}>
                            <Typography variant="body">Costos Operativos:</Typography>
                            <Typography variant="body" style={{ color: theme.colors.danger }}>-${result.totalCost}</Typography>
                        </View>

                        <View style={[styles.adviceBox, { backgroundColor: result.color + '22' }]}>
                            <Typography variant="caption" color={result.color} style={{ textAlign: 'center', fontWeight: 'bold' }}>
                                {result.advice}
                            </Typography>
                        </View>
                    </View>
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
    header: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: theme.spacing.l,
        borderBottomWidth: 1,
        borderBottomColor: '#333',
    },
    content: {
        padding: theme.spacing.l,
    },
    card: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.l,
        marginBottom: 20,
    },
    input: {
        backgroundColor: '#222',
        color: '#fff',
        padding: 12,
        borderRadius: 8,
        marginTop: 4,
        marginBottom: 16,
        fontSize: 16,
    },
    resultCard: {
        backgroundColor: theme.colors.surface,
        padding: theme.spacing.l,
        borderRadius: theme.borderRadius.l,
        borderWidth: 2,
    },
    resRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 8,
    },
    adviceBox: {
        marginTop: 16,
        padding: 12,
        borderRadius: 8,
    }
});
