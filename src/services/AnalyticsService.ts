import { analytics as webAnalytics } from '../config/firebaseConfig';
import { Platform } from 'react-native';
import { logEvent as logWebEvent } from 'firebase/analytics';

export const logAppEvent = async (eventName: string, params?: { [key: string]: any }) => {
    try {
        if (Platform.OS === 'web') {
            if (webAnalytics) {
                logWebEvent(webAnalytics, eventName, params);
            }
        } else {
            // For Android/iOS we use the native SDK
            const analytics = require('@react-native-firebase/analytics').default;
            await analytics().logEvent(eventName, params);
        }
        console.log(`[Analytics] Event logged: ${eventName}`, params);
    } catch (error) {
        console.warn(`[Analytics] Failed to log event: ${eventName}`, error);
    }
};

export const setAnalyticsUser = async (userId: string | null) => {
    try {
        if (Platform.OS === 'web') {
            // Web JS SDK handles user differently or via auth state
        } else {
            const analytics = require('@react-native-firebase/analytics').default;
            await analytics().setUserId(userId);
        }
    } catch (error) {
        console.warn(`[Analytics] Failed to set user ID`, error);
    }
};
