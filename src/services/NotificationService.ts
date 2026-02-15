import { AppRegistry, Platform } from 'react-native';
import { parseNotification } from './NotificationParser';

// Dynamic loading of the native listener only on Android
let RNAndroidNotificationListener: any;
let RNAndroidNotificationListenerHeadlessJsName: string;
let requestPermission: any;
let getPermissionStatus: any;

if (Platform.OS === 'android') {
    const nativeModule = require('react-native-android-notification-listener');
    RNAndroidNotificationListener = nativeModule.default;
    RNAndroidNotificationListenerHeadlessJsName = nativeModule.RNAndroidNotificationListenerHeadlessJsName;
    requestPermission = nativeModule.requestPermission;
    getPermissionStatus = nativeModule.getPermissionStatus;
}

// This function will be called by Android in the background
const headlessNotificationListener = async ({ notification }: any) => {
    if (notification) {
        const { app, title, text } = JSON.parse(notification);
        const parsed = parseNotification(title, text, app);
        if (parsed) {
            console.log("Autonomous discovery:", parsed);
            // Link to coPilot if it matches a trip pattern
            if (parsed.amount > 0) {
                const source = app.includes('uber') ? 'Uber' : 'Didi';
                const coPilotService = require('./CoPilotService').coPilotService;
                coPilotService.triggerDetection({
                    id: Date.now().toString(),
                    source: source,
                    distance: parsed.distance || 10, // Default if not parsed
                    time: parsed.duration || 15,
                    fare: parsed.amount
                });
            }
        }
    }
};

export const registerNotificationTask = () => {
    if (Platform.OS === 'android') {
        AppRegistry.registerHeadlessTask(
            RNAndroidNotificationListenerHeadlessJsName,
            () => headlessNotificationListener
        );
    }
};

export const checkNotificationPermission = async () => {
    if (Platform.OS !== 'android') return false;
    const status = await getPermissionStatus();
    return status === 'authorized';
};

export const requestNotificationPermission = () => {
    if (Platform.OS === 'android') {
        requestPermission();
    }
};
