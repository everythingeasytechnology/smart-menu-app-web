import React, { useCallback, useState } from 'react';
import { RefreshControl, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { useFocusEffect, useRouter, Stack } from 'expo-router';
import { ArrowLeft, ChevronRight, CircleHelp, Plus } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getSupportTickets, SupportTicket } from '../../lib/support';

export default function SupportTicketsScreen() {
  const router = useRouter(); const insets = useSafeAreaInsets();
  const [tickets, setTickets] = useState<SupportTicket[]>([]); const [refreshing, setRefreshing] = useState(false);
  const load = useCallback(async () => setTickets(await getSupportTickets()), []);
  useFocusEffect(useCallback(() => { load(); }, [load]));
  const refresh = async () => { setRefreshing(true); await load(); setRefreshing(false); };
  return <View style={{ flex: 1, backgroundColor: '#FAFAFA' }}><Stack.Screen options={{ headerShown: false }} />
    <View style={{ paddingTop: Math.max(insets.top, 20) + 8, paddingHorizontal: 20, paddingBottom: 12, flexDirection: 'row', alignItems: 'center' }}>
      <TouchableOpacity onPress={() => router.back()} style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: '#FFF', alignItems: 'center', justifyContent: 'center', marginRight: 14 }}><ArrowLeft size={21} color="#111827" /></TouchableOpacity>
      <View><Text style={{ fontSize: 24, fontWeight: '900', color: '#111827' }}>Help & Support</Text><Text style={{ color: '#6B7280', marginTop: 3 }}>Track your support requests</Text></View>
    </View>
    <ScrollView refreshControl={<RefreshControl refreshing={refreshing} onRefresh={refresh} />} contentContainerStyle={{ padding: 20, paddingBottom: 130 }}>
      <View style={{ backgroundColor: '#FFF7ED', borderRadius: 20, padding: 18, marginBottom: 22, flexDirection: 'row', alignItems: 'center' }}><CircleHelp size={25} color="#EA580C" /><Text style={{ flex: 1, marginLeft: 12, color: '#7C2D12', lineHeight: 20 }}>Our support team is here to help you resolve issues quickly.</Text></View>
      <Text style={{ fontSize: 18, fontWeight: '800', color: '#111827', marginBottom: 12 }}>Your tickets</Text>
      {tickets.length === 0 ? <View style={{ backgroundColor: '#FFF', borderRadius: 20, padding: 28, alignItems: 'center' }}><Text style={{ color: '#6B7280', textAlign: 'center' }}>You have not created any support tickets yet.</Text></View> : tickets.map((ticket) => <TouchableOpacity key={ticket.id} onPress={() => router.push(`/support/${ticket.id}`)} style={{ backgroundColor: '#FFF', borderRadius: 18, padding: 17, marginBottom: 12, borderWidth: 1, borderColor: '#F1F5F9', flexDirection: 'row', alignItems: 'center' }}><View style={{ flex: 1 }}><Text style={{ fontWeight: '800', color: '#111827' }}>{ticket.category}</Text><Text numberOfLines={1} style={{ color: '#6B7280', marginTop: 5 }}>{ticket.description}</Text><Text style={{ color: ticket.status === 'active' ? '#16A34A' : '#6B7280', fontSize: 12, fontWeight: '700', marginTop: 9 }}>{ticket.status === 'active' ? 'Active' : 'Closed'} · #{ticket.id}</Text></View><ChevronRight size={20} color="#9CA3AF" /></TouchableOpacity>)}
    </ScrollView>
    <TouchableOpacity onPress={() => router.push('/support/new')} style={{ position: 'absolute', left: 20, right: 20, bottom: Math.max(insets.bottom, 16), height: 56, borderRadius: 18, backgroundColor: '#EA580C', alignItems: 'center', justifyContent: 'center', flexDirection: 'row' }}><Plus size={20} color="#FFF" /><Text style={{ color: '#FFF', fontWeight: '800', fontSize: 16, marginLeft: 8 }}>Need help? Create a ticket</Text></TouchableOpacity>
  </View>;
}
