import { Stack, useRouter, useSegments } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { Provider, useDispatch } from "react-redux";
import { store } from "../src/redux/store";
import { setCredentials, setInitialized } from "../src/redux/authSlice";
import { setCurrencySymbol } from "../src/redux/currencySlice";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useEffect, useState } from "react";
import { View, ActivityIndicator } from "react-native";
import "../global.css";

function InitialLayout() {
  const [isReady, setIsReady] = useState(false);
  const segments = useSegments();
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const sessionStr = await AsyncStorage.getItem('@auth_session');
        if (sessionStr) {
          const session = JSON.parse(sessionStr);
          dispatch(setCredentials({
            user: session.user,
            business: session.business,
            token: session.token
          }));
          const savedCurrency = await AsyncStorage.getItem('@currency_symbol');
          if (savedCurrency) dispatch(setCurrencySymbol(savedCurrency));
          try {
            const currencyResponse = await fetch('https://smartmenu.everythingeasy.in/api/v1/business/currency-symbol', {
              headers: { Authorization: `Bearer ${session.token}`, Accept: 'application/json' },
            });
            const currencyResult = await currencyResponse.json();
            if (currencyResult.success && currencyResult.data?.currency_symbol) {
              dispatch(setCurrencySymbol(currencyResult.data.currency_symbol));
              await AsyncStorage.setItem('@currency_symbol', currencyResult.data.currency_symbol);
            }
          } catch (currencyError) {
            console.error('Currency symbol fetch failed:', currencyError);
          }
          dispatch(setInitialized(true));
          
          // Auto redirect to home if currently at root or inside auth
          if (segments[0] === '(auth)' || !segments[0]) {
            const role = session.user.role?.toLowerCase() || '';
            if (['waiter', 'manager', 'cashier', 'kitchen_staff'].includes(role)) {
              router.replace('/(waiter)/orders');
            } else {
              router.replace('/(tabs)/orders');
            }
          }
        } else {
          dispatch(setInitialized(true));
          // If no session and trying to access app, send to login
          if (segments[0] !== '(auth)') {
            router.replace('/(auth)/login');
          }
        }
      } catch (error) {
        console.error('Failed to restore auth session:', error);
        dispatch(setInitialized(true));
      } finally {
        setIsReady(true);
      }
    };
    
    // Small delay to ensure router is ready
    setTimeout(() => {
      checkAuth();
    }, 50);
  }, []);

  if (!isReady) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#FFFFFF' }}>
        <ActivityIndicator size="large" color="#EA580C" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="order/[id]" options={{ presentation: 'modal' }} />
      <Stack.Screen name="bill/[id]" options={{ presentation: 'modal' }} />
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <SafeAreaProvider>
        <StatusBar style="auto" />
        <InitialLayout />
      </SafeAreaProvider>
    </Provider>
  );
}
