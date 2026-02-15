import { getFirestore, collection, addDoc, getDocs, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { app } from '../config/firebaseConfig';

const db = getFirestore(app);

export interface Transaction {
    id: string;
    type: 'income' | 'expense';
    amount: number;
    source: string;
    date: Date;
    userId: string;
    category?: string;
}

export const addTransaction = async (transaction: Omit<Transaction, 'id'>) => {
    try {
        const docRef = await addDoc(collection(db, 'transactions'), {
            ...transaction,
            date: Timestamp.fromDate(transaction.date),
        });
        return docRef.id;
    } catch (e) {
        console.error("Error adding document: ", e);
        throw e;
    }
};

export const getTransactions = async (userId: string) => {
    // Note: This requires a composite index on Firestore: userId (ASC) + date (DESC)
    // If it fails, check the console for the link to create the index.
    const q = query(
        collection(db, 'transactions'),
        where('userId', '==', userId),
        orderBy('date', 'desc')
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => {
        const data = doc.data();
        return {
            id: doc.id,
            ...data,
            date: data.date.toDate(),
        } as Transaction;
    });
};
