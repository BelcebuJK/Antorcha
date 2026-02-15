export interface ParsedTransaction {
    amount: number;
    source: string;
    type: 'income' | 'expense';
    category: string;
    distance?: number;
    duration?: number;
}

export const parseNotification = (title: string, text: string, app: string): ParsedTransaction | null => {
    const fullText = `${title} ${text}`.toLowerCase();

    // Uber Earnings
    if (app.includes('uber') && (fullText.includes('ganaste') || fullText.includes('earnings'))) {
        const amount = extractAmount(fullText);
        const distance = extractMetric(fullText, 'km');
        const duration = extractMetric(fullText, 'min');
        if (amount) return { amount, source: 'Uber', type: 'income', category: 'Earnings', distance, duration };
    }

    // Didi Earnings
    if (app.includes('didi') && (fullText.includes('pago') || fullText.includes('recibido'))) {
        const amount = extractAmount(fullText);
        const distance = extractMetric(fullText, 'km');
        const duration = extractMetric(fullText, 'min');
        if (amount) return { amount, source: 'Didi', type: 'income', category: 'Earnings', distance, duration };
    }

    // Gas Expenses (Generic checks for common station names or keywords)
    if (fullText.includes('shell') || fullText.includes('pemex') || fullText.includes('gasolina')) {
        const amount = extractAmount(fullText);
        if (amount) return { amount, source: 'Gasolinera', type: 'expense', category: 'Gas' };
    }

    // Generic Bank/Purchase checks
    if (fullText.includes('compra') || fullText.includes('pago en')) {
        const amount = extractAmount(fullText);
        if (amount) return { amount, source: 'Gasto Externo', type: 'expense', category: 'Misc' };
    }

    return null;
};

const extractAmount = (text: string): number | null => {
    // Regex to find amounts like $100.00 or 100.00
    const match = text.match(/\$?\s?(\d+(?:[.,]\d+)?)/);
    if (match) {
        const value = match[1].replace(',', '');
        return parseFloat(value);
    }
    return null;
};

const extractMetric = (text: string, unit: string): number | undefined => {
    const regex = new RegExp(`(\\d+(?:[.,]\\d+)?)\\s?${unit}`);
    const match = text.match(regex);
    if (match) {
        return parseFloat(match[1].replace(',', ''));
    }
    return undefined;
};
