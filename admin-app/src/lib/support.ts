import AsyncStorage from '@react-native-async-storage/async-storage';

export type SupportMessage = { id: string; text?: string; image?: string; from: 'user' | 'support'; createdAt: string };
export type SupportTicket = { id: string; category: string; description: string; image?: string; status: 'active' | 'closed'; createdAt: string; messages: SupportMessage[] };

const KEY = '@support_tickets';

const DEMO_TICKET: SupportTicket = {
  id: '100001',
  category: 'Technical problem',
  description: 'Demo support conversation for testing the ticket chat.',
  status: 'active',
  createdAt: new Date().toISOString(),
  messages: [
    { id: '100001-1', text: 'Hello, I need help with my Smart Menu dashboard.', from: 'user', createdAt: new Date().toISOString() },
    { id: '100001-2', text: 'Thanks for reaching out. Our support team will help you shortly.', from: 'support', createdAt: new Date().toISOString() },
  ],
};

export async function getSupportTickets(): Promise<SupportTicket[]> {
  const raw = await AsyncStorage.getItem(KEY);
  if (raw) return JSON.parse(raw);
  await saveSupportTickets([DEMO_TICKET]);
  return [DEMO_TICKET];
}

export async function saveSupportTickets(tickets: SupportTicket[]) {
  await AsyncStorage.setItem(KEY, JSON.stringify(tickets));
}
