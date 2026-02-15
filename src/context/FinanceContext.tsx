import React, { createContext, useState, useContext, ReactNode, useEffect } from 'react';
import { useAuth } from './AuthContext';
import { addTransaction as addTransactionService, getTransactions, Transaction as FirestoreTransaction } from '../services/firestore';

export type TransactionType = 'income' | 'expense';

export interface Transaction {
    id: string;
    source: string; // e.g., 'Uber', 'Shell', 'OXXO'
    amount: number;
    type: TransactionType;
    date: Date;
    category?: string; // e.g., 'Gas', 'Maintenance', 'Earnings'
}

interface FinanceContextType {
    balance: number;
    transactions: Transaction[];
    isPrivacyMode: boolean;
    addTransaction: (tx: Omit<Transaction, 'id' | 'date'>) => void;
    togglePrivacyMode: () => void;
    scanForDeductions: () => Promise<number>; // Returns amount found
}

const FinanceContext = createContext<FinanceContextType | undefined>(undefined);

export const FinanceProvider = ({ children }: { children: ReactNode }) => {
    const [transactions, setTransactions] = useState<Transaction[]>([]);
    const [isPrivacyMode, setIsPrivacyMode] = useState(true);
    const { user } = useAuth(); // Assuming useAuth is available in scope or needs import

    useEffect(() => {
        if (user) {
            loadTransactions(user.uid);
            // registerNotificationTask is called in index.ts
        } else {
            setTransactions([]);
        }
    }, [user]);

    const loadTransactions = async (userId: string) => {
        try {
            const txs = await getTransactions(userId);
            setTransactions(txs);
        } catch (error) {
            console.error("Failed to load transactions", error);
        }
    };

    const balance = transactions.reduce((acc, tx) => {
        return tx.type === 'income' ? acc + tx.amount : acc - tx.amount;
    }, 0);

    const addTransactionHandler = async (tx: Omit<Transaction, 'id' | 'date'>) => {
        if (!user) return;

        const newTxData = {
            ...tx,
            date: new Date(),
            userId: user.uid,
            source: tx.source,
            category: tx.category,
            type: tx.type,
            amount: tx.amount
        };

        // Optimistic update
        const tempId = Math.random().toString(36).substr(2, 9);
        const optimisticTx: Transaction = { ...newTxData, id: tempId };
        setTransactions((prev) => [optimisticTx, ...prev]);

        try {
            const id = await addTransactionService(newTxData);
            setTransactions(prev => prev.map(t => t.id === tempId ? { ...t, id } : t));
        } catch (error) {
            console.error("Failed to add transaction", error);
            // Rollback
            setTransactions(prev => prev.filter(t => t.id !== tempId));
        }
    };

    const togglePrivacyMode = () => setIsPrivacyMode((prev) => !prev);

    const scanForDeductions = async (): Promise<number> => {
        // In the future, this will trigger the Android Native Module to scan SMS history.
        // For now, it returns 0 because we don't want to simulate anything.
        if (!user) return 0;
        return 0;
    };

    return (
        <FinanceContext.Provider value={{ balance, transactions, isPrivacyMode, addTransaction: addTransactionHandler, togglePrivacyMode, scanForDeductions }}>
            {children}
        </FinanceContext.Provider>
    );
};

export const useFinance = () => {
    const context = useContext(FinanceContext);
    if (!context) {
        throw new Error('useFinance must be used within a FinanceProvider');
    }
    return context;
};
