import React from 'react';
import { NavigationContainer, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { OnboardingScreen } from './screens/OnboardingScreen';
import { ScannerScreen } from './screens/ScannerScreen';
import { DashboardScreen } from './screens/DashboardScreen';
import { theme } from './theme';

const Stack = createNativeStackNavigator();

const AppTheme = {
    ...DarkTheme,
    colors: {
        ...DarkTheme.colors,
        background: theme.colors.background,
        card: theme.colors.surface,
        text: theme.colors.text,
    },
};

import { useAuth } from './context/AuthContext';
import { LoginScreen } from './screens/LoginScreen';
import { PermissionsScreen } from './screens/PermissionsScreen';
import { SettingsScreen } from './screens/SettingsScreen';
import { TaxAssistantScreen } from './screens/TaxAssistantScreen';
import { FareCalculatorScreen } from './screens/FareCalculatorScreen';
import { CoPilotOverlay } from './components/CoPilotOverlay';
import { View, ActivityIndicator } from 'react-native';

import { logAppEvent } from './services/AnalyticsService';

export const Navigation = () => {
    const { user, loading } = useAuth();
    const routeNameRef = React.useRef<string | undefined>(undefined);
    const navigationRef = React.useRef<any>(null);

    if (loading) {
        return (
            <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: theme.colors.background }}>
                <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
        );
    }

    return (
        <>
            <NavigationContainer
                theme={AppTheme}
                ref={navigationRef}
                onReady={() => {
                    routeNameRef.current = navigationRef.current?.getCurrentRoute()?.name;
                }}
                onStateChange={async () => {
                    const previousRouteName = routeNameRef.current;
                    const currentRouteName = navigationRef.current?.getCurrentRoute()?.name;

                    if (previousRouteName !== currentRouteName) {
                        await logAppEvent('screen_view', {
                            screen_name: currentRouteName,
                            previous_screen: previousRouteName,
                        });
                    }
                    routeNameRef.current = currentRouteName;
                }}
            >
                <Stack.Navigator
                    screenOptions={{
                        headerShown: false,
                        animation: 'fade',
                    }}
                >
                    {user ? (
                        <>
                            <Stack.Screen name="Permissions" component={PermissionsScreen} />
                            <Stack.Screen name="Dashboard" component={DashboardScreen} />
                            <Stack.Screen name="Scanner" component={ScannerScreen} />
                            <Stack.Screen name="Settings" component={SettingsScreen} />
                            <Stack.Screen name="TaxAssistant" component={TaxAssistantScreen} />
                            <Stack.Screen name="FareCalculator" component={FareCalculatorScreen} />
                        </>
                    ) : (
                        <>
                            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
                            <Stack.Screen name="Login" component={LoginScreen} />
                        </>
                    )}
                </Stack.Navigator>
            </NavigationContainer>
            <CoPilotOverlay />
        </>
    );
};
