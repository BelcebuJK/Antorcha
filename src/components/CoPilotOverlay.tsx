import React, { useState, useEffect } from 'react';
import { View, StyleSheet, TouchableOpacity, Animated, Easing, Dimensions } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import { Typography } from './Typography';
import { coPilotService, TripData, AnalysisResult } from '../services/CoPilotService';
import { LinearGradient } from 'expo-linear-gradient';

export const CoPilotOverlay = () => {
    const [visible, setVisible] = useState(false);
    const [currentTrip, setCurrentTrip] = useState<TripData | null>(null);
    const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
    const [slideAnim] = useState(new Animated.Value(Dimensions.get('window').height));

    useEffect(() => {
        const unsubscribe = coPilotService.subscribe((trip, result) => {
            setCurrentTrip(trip);
            setAnalysis(result);
            show();
        });
        return unsubscribe;
    }, []);

    const show = () => {
        setVisible(true);
        Animated.timing(slideAnim, {
            toValue: 0,
            duration: 500,
            easing: Easing.out(Easing.back(1.5)),
            useNativeDriver: true,
        }).start();
    };

    const hide = () => {
        Animated.timing(slideAnim, {
            toValue: Dimensions.get('window').height,
            duration: 400,
            easing: Easing.in(Easing.ease),
            useNativeDriver: true,
        }).start(() => setVisible(false));
    };

    if (!visible || !currentTrip || !analysis) return null;

    return (
        <Animated.View
            style={[
                styles.container,
                { transform: [{ translateY: slideAnim }] }
            ]}
        >
            <LinearGradient
                colors={[theme.colors.surface, '#1A1F26']}
                style={styles.card}
            >
                <View style={styles.header}>
                    <View style={styles.appBadge}>
                        <Ionicons name="notifications" size={14} color={analysis.color} />
                        <Typography variant="caption" style={{ marginLeft: 4, fontWeight: 'bold' }}>
                            {currentTrip.source} DETECTADO
                        </Typography>
                    </View>
                    <TouchableOpacity onPress={hide}>
                        <Ionicons name="close-circle" size={24} color={theme.colors.textSecondary} />
                    </TouchableOpacity>
                </View>

                <View style={styles.content}>
                    <View style={styles.mainInfo}>
                        <View>
                            <Typography variant="header" style={{ color: analysis.color, fontSize: 36 }}>${currentTrip.fare}</Typography>
                            <Typography variant="caption" color={theme.colors.textSecondary}>Tarifa Bruta</Typography>
                        </View>
                        <View style={styles.profitCircle}>
                            <Typography variant="body" style={{ fontWeight: 'bold' }}>{analysis.profitability}%</Typography>
                            <Typography variant="caption" style={{ fontSize: 10 }}>SCORE</Typography>
                        </View>
                    </View>

                    <View style={styles.statsGrid}>
                        <View style={styles.stat}>
                            <Typography variant="caption" color={theme.colors.textSecondary}>Distancia</Typography>
                            <Typography variant="body">{currentTrip.distance} km</Typography>
                        </View>
                        <View style={styles.stat}>
                            <Typography variant="caption" color={theme.colors.textSecondary}>Tiempo</Typography>
                            <Typography variant="body">{currentTrip.time} min</Typography>
                        </View>
                        <View style={styles.stat}>
                            <Typography variant="caption" color={theme.colors.textSecondary}>Ganancia Neta</Typography>
                            <Typography variant="body" style={{ color: analysis.color, fontWeight: 'bold' }}>+${analysis.netProfit}</Typography>
                        </View>
                    </View>

                    <View style={[styles.adviceBox, { backgroundColor: analysis.color + '20', borderColor: analysis.color }]}>
                        <Ionicons name="flash" size={20} color={analysis.color} />
                        <Typography variant="body" style={{ marginLeft: 10, fontWeight: 'bold', color: analysis.color }}>
                            {analysis.advice}
                        </Typography>
                    </View>
                </View>

                <TouchableOpacity style={[styles.actionButton, { backgroundColor: analysis.color }]} onPress={hide}>
                    <Typography variant="body" style={{ color: '#FFF', fontWeight: 'bold' }}>
                        ORDEN RECIBIDA
                    </Typography>
                </TouchableOpacity>
            </LinearGradient>
        </Animated.View>
    );
};

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 0,
        left: 0,
        right: 0,
        padding: 16,
        zIndex: 1000,
    },
    card: {
        borderRadius: 24,
        padding: 20,
        borderWidth: 1,
        borderColor: 'rgba(255,255,255,0.1)',
        elevation: 10,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -5 },
        shadowOpacity: 0.5,
        shadowRadius: 15,
    },
    header: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 16,
    },
    appBadge: {
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: 'rgba(255,255,255,0.05)',
        paddingHorizontal: 10,
        paddingVertical: 4,
        borderRadius: 12,
    },
    content: {
        marginBottom: 20,
    },
    mainInfo: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 20,
    },
    profitCircle: {
        width: 60,
        height: 60,
        borderRadius: 30,
        borderWidth: 3,
        borderColor: theme.colors.primary,
        justifyContent: 'center',
        alignItems: 'center',
    },
    statsGrid: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginBottom: 20,
    },
    stat: {
        alignItems: 'center',
    },
    adviceBox: {
        flexDirection: 'row',
        alignItems: 'center',
        padding: 12,
        borderRadius: 12,
        borderWidth: 1,
    },
    actionButton: {
        padding: 16,
        borderRadius: 16,
        alignItems: 'center',
    }
});
