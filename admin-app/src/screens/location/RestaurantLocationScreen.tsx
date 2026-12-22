import React, { useEffect, useRef, useState } from 'react';
import { Alert, Text, TouchableOpacity, View } from 'react-native';
import MapView, { PROVIDER_GOOGLE, Region } from 'react-native-maps';
import * as Location from 'expo-location';
import { Stack, useRouter } from 'expo-router';
import { ArrowLeft, Minus, Plus } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../../../constants/theme';
import { useSelector } from 'react-redux';
import { RootState } from '../../redux/store';

export default function RestaurantLocationScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const token = useSelector((state: RootState) => state.auth.token);
  const mapRef = useRef<MapView>(null);
  const [region, setRegion] = useState<Region>({ latitude: 30.3165, longitude: 78.0322, latitudeDelta: 0.00025, longitudeDelta: 0.00025 });
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    Location.requestForegroundPermissionsAsync().then(async ({ status }) => {
      if (status !== 'granted') return;
      const current = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
      const nextRegion = { latitude: current.coords.latitude, longitude: current.coords.longitude, latitudeDelta: 0.00025, longitudeDelta: 0.00025 };
      setRegion(nextRegion);
      mapRef.current?.animateToRegion(nextRegion, 500);
      mapRef.current?.animateCamera({ center: { latitude: current.coords.latitude, longitude: current.coords.longitude }, zoom: 18 }, { duration: 600 });
    }).catch(() => undefined);
  }, []);

  const zoom = async (amount: number) => {
    const camera = await mapRef.current?.getCamera();
    if (camera && typeof camera.zoom === 'number') {
      mapRef.current?.animateCamera({ ...camera, zoom: Math.max(2, Math.min(20, camera.zoom + amount)) }, { duration: 180 });
    }
  };

  const updateLocation = async () => {
    if (!token) {
      Alert.alert('Session expired', 'Please log in again to update the restaurant location.');
      return;
    }
    setSaving(true);
    try {
      const response = await fetch('https://smartmenu.everythingeasy.in/api/v1/business/location', {
        method: 'PUT',
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: 'application/json',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ latitude: region.latitude, longitude: region.longitude }),
      });
      const result = await response.json();
      if (result.success) {
        Alert.alert('Success', 'Restaurant location updated successfully.', [{ text: 'Done', onPress: () => router.back() }]);
      } else {
        Alert.alert('Update failed', result.message || 'Unable to update restaurant location.');
      }
    } catch {
      Alert.alert('Update failed', 'Unable to update restaurant location. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  return <View style={{ flex: 1, backgroundColor: '#FAFAFA' }}>
    <Stack.Screen options={{ headerShown: false }} />
    <View style={{ paddingTop: Math.max(insets.top, 20) + 8, paddingHorizontal: 18, paddingBottom: 12, backgroundColor: '#FFF', flexDirection: 'row', alignItems: 'center' }}>
      <TouchableOpacity onPress={() => router.back()} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: '#F3F4F6', alignItems: 'center', justifyContent: 'center', marginRight: 12 }}><ArrowLeft size={21} color="#111827" /></TouchableOpacity>
      <View style={{ flex: 1 }}>
        <Text style={{ fontSize: 21, fontWeight: '900', color: '#111827' }}>Restaurant location</Text>
        <Text style={{ fontSize: 12, color: '#6B7280', marginTop: 3 }}>Move the map under the pointer</Text>
        <Text style={{ fontSize: 12, color: '#1E40AF', marginTop: 6, lineHeight: 17 }}>Set the pin precisely at your restaurant’s entrance or dining area. This location verifies customers scanning your QR code.</Text>
      </View>
    </View>
    <View style={{ flex: 1, position: 'relative' }}>
      <MapView provider={PROVIDER_GOOGLE} ref={mapRef} style={{ flex: 1 }} initialRegion={region} onRegionChangeComplete={setRegion} showsUserLocation zoomEnabled rotateEnabled scrollEnabled>
      </MapView>
      <View pointerEvents="none" style={{ position: 'absolute', top: '50%', left: '50%', marginLeft: -18, marginTop: -36 }}><Text style={{ fontSize: 36 }}>📍</Text></View>
      <View style={{ position: 'absolute', right: 16, bottom: 150, borderRadius: 12, overflow: 'hidden', backgroundColor: '#FFF', elevation: 5 }}><TouchableOpacity onPress={() => zoom(1)} style={{ width: 46, height: 46, alignItems: 'center', justifyContent: 'center', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' }}><Plus size={22} color="#111827" /></TouchableOpacity><TouchableOpacity onPress={() => zoom(-1)} style={{ width: 46, height: 46, alignItems: 'center', justifyContent: 'center' }}><Minus size={22} color="#111827" /></TouchableOpacity></View>
      <View style={{ position: 'absolute', left: 18, right: 18, bottom: Math.max(insets.bottom, 18), backgroundColor: '#FFF', borderRadius: 22, padding: 16, elevation: 7 }}>
        <Text style={{ textAlign: 'center', color: '#6B7280', fontSize: 13, marginBottom: 12 }}>Latitude: {region.latitude.toFixed(6)}  •  Longitude: {region.longitude.toFixed(6)}</Text>
        <TouchableOpacity disabled={saving} onPress={updateLocation} style={{ height: 52, borderRadius: 16, backgroundColor: theme.colors.accent, alignItems: 'center', justifyContent: 'center', opacity: saving ? 0.6 : 1 }}><Text style={{ color: '#FFF', fontSize: 16, fontWeight: '800' }}>{saving ? 'Updating...' : 'Update location'}</Text></TouchableOpacity>
      </View>
    </View>
  </View>;
}
