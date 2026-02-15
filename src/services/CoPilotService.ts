import { theme } from '../theme';

export interface TripData {
    id: string;
    source: 'Uber' | 'Didi' | 'Cabify' | 'Simulator';
    distance: number; // km
    time: number; // minutes
    fare: number; // $
}

export interface AnalysisResult {
    profitability: number; // 0 to 100
    netProfit: number;
    hourlyRate: number;
    advice: string;
    color: string;
}

type CoPilotListener = (trip: TripData, analysis: AnalysisResult) => void;

class CoPilotService {
    private listeners: CoPilotListener[] = [];

    calculateAnalysis(trip: TripData): AnalysisResult {
        const { distance, time, fare } = trip;

        const gasCostPerKm = 1.8;
        const wearCostPerKm = 0.5;
        const totalCost = (distance * gasCostPerKm) + (distance * wearCostPerKm);
        const platformFee = fare * 0.25;
        const netProfit = fare - platformFee - totalCost;
        const hourlyRate = (netProfit / time) * 60;

        let advice = "Riesgo alto";
        let color = theme.colors.danger;
        let profitability = 0;

        if (netProfit > 20 && hourlyRate > 150) {
            advice = "¡VIAJE EXCELENTE!";
            color = theme.colors.success;
            profitability = 95;
        } else if (netProfit > 5 && hourlyRate > 100) {
            advice = "VIAJE RENTABLE";
            color = theme.colors.secondary;
            profitability = 70;
        } else if (netProfit > 0) {
            advice = "ACEPTABLE (LÍMITE)";
            color = '#FFD700';
            profitability = 40;
        } else {
            advice = "¡PÉRDIDA DETECTADA!";
            color = theme.colors.danger;
            profitability = 10;
        }

        return {
            profitability,
            netProfit,
            hourlyRate,
            advice,
            color
        };
    }

    // Trigger a simulated or real detection
    triggerDetection(trip: TripData) {
        const analysis = this.calculateAnalysis(trip);
        this.listeners.forEach(l => l(trip, analysis));
    }

    subscribe(listener: CoPilotListener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }
}

export const coPilotService = new CoPilotService();
