import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { Stack, useRouter } from 'expo-router';
import { ArrowLeft, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const orange = '#EA580C';

const developers = [
  {
    name: 'Akhil Gusain',
    role: 'CEO & Founder',
    description: 'Akhil founded Everything Easy to bridge the gap between complex technology and business needs.',
    image: 'https://everythingeasy.in/images/akhil.webp',
    initials: 'AG',
  },
  {
    name: 'Sarthak Bhatt',
    role: 'CTO',
    description: 'Sarthak leads our technical strategy and innovation initiatives, ensuring we stay at the forefront of technological advancement.',
    image: 'https://everythingeasy.in/images/sarthak.webp',
    initials: 'SB',
  },
  {
    name: 'Bheem Chand',
    role: 'Head of Operations',
    description: 'Bheem oversees our day-to-day operations and ensures exceptional service delivery across all client projects and initiatives.',
    image: 'https://everythingeasy.in/images/bheem.webp',
    initials: 'BC',
  },
];

export default function AboutScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();

  return (
    <View style={{ flex: 1, backgroundColor: '#FAFAFA' }}>
      <Stack.Screen options={{ headerShown: false }} />

      <View style={{ paddingTop: Math.max(insets.top, 20) + 8, paddingHorizontal: 20, paddingBottom: 12, flexDirection: 'row', alignItems: 'center' }}>
        <TouchableOpacity
          accessibilityRole="button"
          accessibilityLabel="Go back"
          onPress={() => router.back()}
          style={{ width: 42, height: 42, borderRadius: 14, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F1F5F9', alignItems: 'center', justifyContent: 'center', marginRight: 14 }}
        >
          <ArrowLeft size={21} color="#111827" />
        </TouchableOpacity>
        <View>
          <Text style={{ fontSize: 24, fontWeight: '900', color: '#111827' }}>About Us</Text>
          <Text style={{ fontSize: 13, color: '#6B7280', marginTop: 3 }}>Everything Easy Technology</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ padding: 20, paddingBottom: 40 }}>
        <View style={{ backgroundColor: '#FFF7ED', borderRadius: 26, padding: 24, marginBottom: 18 }}>
          <Text style={{ fontSize: 14, fontWeight: '800', color: orange, letterSpacing: 1.2, marginBottom: 10 }}>CREATIVE &amp; INNOVATIVE</Text>
          <Text style={{ fontSize: 28, lineHeight: 35, fontWeight: '900', color: '#111827', marginBottom: 12 }}>Technology that makes business easy.</Text>
          <Text style={{ fontSize: 16, lineHeight: 25, color: '#4B5563' }}>
            Everything Easy Technology provides innovative IT solutions that help businesses grow and succeed in the digital world.
          </Text>
        </View>

        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22, borderWidth: 1, borderColor: '#F1F5F9', marginBottom: 18 }}>
          <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 10 }}>Who we are</Text>
          <Text style={{ fontSize: 15, lineHeight: 24, color: '#4B5563' }}>
            We are a team of experienced professionals focused on digital transformation. From web and app development to custom software, digital marketing, e-commerce, and SEO, we build practical solutions tailored to every business.
          </Text>
          <View style={{ marginTop: 18, gap: 12 }}>
            {['Professional and experienced team', '24/7 technical support', 'Fair and transparent pricing'].map((item) => (
              <View key={item} style={{ flexDirection: 'row', alignItems: 'center' }}>
                <CheckCircle2 size={18} color={orange} />
                <Text style={{ fontSize: 14, color: '#374151', marginLeft: 9 }}>{item}</Text>
              </View>
            ))}
          </View>
        </View>

        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22, borderWidth: 1, borderColor: '#F1F5F9', marginBottom: 18 }}>
          <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 16 }}>Meet our developers</Text>
          {developers.map((developer, index) => (
            <View key={developer.name} style={{ flexDirection: 'row', alignItems: 'flex-start', paddingVertical: 14, borderTopWidth: index === 0 ? 0 : 1, borderTopColor: '#F3F4F6' }}>
              {developer.image ? (
                <Image source={{ uri: developer.image }} style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: '#FFF7ED' }} />
              ) : (
                <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: '#FFF7ED', alignItems: 'center', justifyContent: 'center' }}>
                  <Text style={{ fontSize: 17, fontWeight: '800', color: orange }}>{developer.initials}</Text>
                </View>
              )}
              <View style={{ flex: 1, marginLeft: 14 }}>
                <Text style={{ fontSize: 16, fontWeight: '800', color: '#111827' }}>{developer.name}</Text>
                <Text style={{ fontSize: 13, fontWeight: '700', color: orange, marginTop: 3, marginBottom: 6 }}>{developer.role}</Text>
                <Text style={{ fontSize: 14, lineHeight: 21, color: '#4B5563' }}>{developer.description}</Text>
              </View>
            </View>
          ))}
        </View>

        <View style={{ backgroundColor: '#FFFFFF', borderRadius: 24, padding: 22, borderWidth: 1, borderColor: '#F1F5F9' }}>
          <Text style={{ fontSize: 20, fontWeight: '800', color: '#111827', marginBottom: 16 }}>Get in touch</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}><MapPin size={18} color={orange} /><Text style={{ fontSize: 14, color: '#4B5563', marginLeft: 10, flex: 1 }}>Balawala, Dehradun, Uttarakhand, India</Text></View>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 14 }}><Mail size={18} color={orange} /><Text style={{ fontSize: 14, color: '#4B5563', marginLeft: 10 }}>info@everythingeasy.in</Text></View>
          <View style={{ flexDirection: 'row', alignItems: 'center' }}><Phone size={18} color={orange} /><Text style={{ fontSize: 14, color: '#4B5563', marginLeft: 10 }}>+91 86308 40577</Text></View>
        </View>

        <Text style={{ textAlign: 'center', color: '#9CA3AF', fontSize: 12, marginTop: 28 }}>© 2026 Everything Easy Technology</Text>
      </ScrollView>
    </View>
  );
}
