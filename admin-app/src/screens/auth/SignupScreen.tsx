import React, { useRef, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  ActivityIndicator,
  Modal,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE, Region } from "react-native-maps";
import * as Location from "expo-location";
import CountryPicker, { CountryCode } from "react-native-country-picker-modal";
import { useRouter } from "expo-router";
import {
  ChevronLeft,
  ChevronDown,
  Hotel,
  Coffee,
  UtensilsCrossed,
  Croissant,
  Cloud,
  User,
  Mail,
  Lock,
  Eye,
  EyeOff,
  Phone,
  X,
  CheckCircle2,
  Maximize2,
} from "lucide-react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { theme } from "../../../constants/theme";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useDispatch } from "react-redux";
import { setCredentials } from "../../redux/authSlice";
import { dataCenter } from "../../data/data";

type BusinessType = { id: number; name: string; slug: string; icon: string };

export default function SignupScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useDispatch();

  // Wizard State
  const [step, setStep] = useState(1);
  const [mapRegion, setMapRegion] = useState<Region>({
    latitude: 30.3165,
    longitude: 78.0322,
    latitudeDelta: 0.00025,
    longitudeDelta: 0.00025,
  });
  const [locationGranted, setLocationGranted] = useState(false);
  const [locationPermissionDenied, setLocationPermissionDenied] =
    useState(false);
  const [fullMapVisible, setFullMapVisible] = useState(false);
  const miniMapRef = useRef<MapView>(null);
  const fullMapRef = useRef<MapView>(null);

  const zoomMap = async (
    mapRef: React.RefObject<MapView | null>,
    amount: number,
  ) => {
    const camera = await mapRef.current?.getCamera();
    if (!camera || typeof camera.zoom !== "number") return;
    mapRef.current?.animateCamera(
      { ...camera, zoom: Math.max(2, Math.min(20, camera.zoom + amount)) },
      { duration: 180 },
    );
  };

  const [activeInput, setActiveInput] = useState<string | null>(null);

  // Form Data
  const [industry, setIndustry] = useState<string | null>(null);
  const [businessTypes, setBusinessTypes] = useState<BusinessType[]>([]);
  const [businessTypesLoading, setBusinessTypesLoading] = useState(true);
  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [countryCode, setCountryCode] = useState<CountryCode>("IN");
  const [callingCode, setCallingCode] = useState("+91");
  const [countryName, setCountryName] = useState("India");
  const [countryModalVisible, setCountryModalVisible] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [otp, setOtp] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [expectedOtp, setExpectedOtp] = useState<string | null>(null);
  const [otpTimer, setOtpTimer] = useState(60);

  // Custom Alert State
  const [alertVisible, setAlertVisible] = useState(false);
  const [alertMessage, setAlertMessage] = useState("");
  const [alertTitle, setAlertTitle] = useState("");

  const showAlert = (title: string, message: string) => {
    setAlertTitle(title);
    setAlertMessage(message);
    setAlertVisible(true);
  };

  // Availability Checks
  const [phoneStatus, setPhoneStatus] = useState<
    "idle" | "checking" | "available" | "exists"
  >("idle");
  const [phoneMessage, setPhoneMessage] = useState("");
  const [emailStatus, setEmailStatus] = useState<
    "idle" | "checking" | "available" | "exists"
  >("idle");
  const [emailMessage, setEmailMessage] = useState("");

  React.useEffect(() => {
    const fetchBusinessTypes = async () => {
      try {
        const response = await fetch(
          `${dataCenter.apiUrl.replace("/auth", "")}/business-types`,
        );
        const result = await response.json();
        if (result.success && Array.isArray(result.data))
          setBusinessTypes(result.data);
      } catch (error) {
        console.error("Failed to load business types:", error);
      } finally {
        setBusinessTypesLoading(false);
      }
    };
    fetchBusinessTypes();
  }, []);

  React.useEffect(() => {
    if (step !== 2) return;
    Location.requestForegroundPermissionsAsync()
      .then(async ({ status }) => {
        if (status !== "granted") {
          setLocationPermissionDenied(true);
          return;
        }
        setLocationGranted(true);
        const current = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Balanced,
        });
        const currentRegion = {
          latitude: current.coords.latitude,
          longitude: current.coords.longitude,
          latitudeDelta: 0.00025,
          longitudeDelta: 0.00025,
        };
        setMapRegion(currentRegion);
        miniMapRef.current?.animateToRegion(currentRegion, 600);
        miniMapRef.current?.animateCamera({ center: { latitude: current.coords.latitude, longitude: current.coords.longitude }, zoom: 18 }, { duration: 700 });
        fullMapRef.current?.animateToRegion(currentRegion, 600);
        fullMapRef.current?.animateCamera({ center: { latitude: current.coords.latitude, longitude: current.coords.longitude }, zoom: 18 }, { duration: 700 });
      })
      .catch(() => undefined);
  }, [step]);

  React.useEffect(() => {
    if (!mobile.length || (countryCode === "IN" && mobile.length !== 10)) {
      setPhoneStatus("idle");
      setPhoneMessage("");
      return;
    }
    checkPhone(`${callingCode}${mobile}`);
  }, [mobile, callingCode, countryCode]);

  const checkPhone = async (phone: string) => {
    setPhoneStatus("checking");
    try {
      const response = await fetch(`${dataCenter.apiUrl.replace("/auth", "")}/auth/check-phone`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ phone }),
      });
      const result = await response.json();
      if (result.data?.available) {
        setPhoneStatus("available");
        setPhoneMessage(result.message || "Phone number is available");
      } else {
        setPhoneStatus("exists");
        setPhoneMessage(result.message || "Phone number already exists");
      }
    } catch {
      setPhoneStatus("idle");
    }
  };

  React.useEffect(() => {
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (isValidEmail) {
      const timeoutId = setTimeout(() => {
        checkEmail(email);
      }, 500);
      return () => clearTimeout(timeoutId);
    } else {
      setEmailStatus("idle");
      setEmailMessage("");
    }
  }, [email]);

  const checkEmail = async (emailToCheck: string) => {
    setEmailStatus("checking");
    try {
      const res = await fetch(
        `${dataCenter.apiUrl.replace("/auth", "")}/auth/check-email`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email: emailToCheck }),
        },
      );
      const data = await res.json();
      if (data.data?.available) {
        setEmailStatus("available");
        setEmailMessage(data.message || "Email is available");
      } else {
        setEmailStatus("exists");
        setEmailMessage(data.message || "Email already exists");
      }
    } catch (e) {
      setEmailStatus("idle");
    }
  };

  React.useEffect(() => {
    let interval: NodeJS.Timeout;
    if (step === 7 && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, otpTimer]);

  const handleResendOtp = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(
        `${dataCenter.apiUrl.replace("/auth", "")}/auth/email-otp`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({ email }),
        },
      );
      const data = await res.json();
      if (data.success && data.data?.otp) {
        setExpectedOtp(data.data.otp);
        setOtpTimer(60);
        showAlert("Success", "A new OTP has been sent to your email.");
      } else {
        showAlert("Error", data.message || "Failed to resend OTP");
      }
    } catch (e) {
      showAlert("Error", "An error occurred while resending OTP");
    } finally {
      setIsLoading(false);
    }
  };

  const handleNext = async () => {
    if (step === 6) {
      setIsLoading(true);
      try {
        const res = await fetch(
          `${dataCenter.apiUrl.replace("/auth", "")}/auth/email-otp`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify({ email }),
          },
        );
        const data = await res.json();
        console.log(data, "email");

        if (data.success && data.data?.otp) {
          setExpectedOtp(data.data.otp);
          setOtpTimer(60);
          setStep(7);
        } else {
          showAlert("Error", data.message || "Failed to send OTP");
        }
      } catch (e) {
        showAlert("Error", "An error occurred while sending OTP");
      } finally {
        setIsLoading(false);
      }
    } else if (step < 7) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      router.back();
    }
  };

  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (otp !== expectedOtp) {
      showAlert(
        "Error",
        "Invalid OTP. Please enter the correct code sent to your email.",
      );
      return;
    }

    try {
      setIsLoading(true);
      const payload = {
        name,
        email,
        phone: `${callingCode}${mobile}`,
        password,
        password_confirmation: confirmPassword,
        business_name: `${name}`,
        business_type: industry || "restaurant",
        latitude: mapRegion.latitude,
        longitude: mapRegion.longitude,
      };

      const response = await fetch(
        `${dataCenter.apiUrl.replace("/auth", "")}/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        },
      );
      const data = await response.json();

      if (data.success) {
        dispatch(
          setCredentials({
            user: data.data.user,
            business: data.data.business,
            token: data.data.access_token,
          }),
        );

        await AsyncStorage.setItem(
          "@auth_session",
          JSON.stringify({
            user: data.data.user,
            business: data.data.business,
            token: data.data.access_token,
          }),
        );

        router.replace("/(tabs)/orders");
      } else {
        if (data.errors) {
          const firstErrorKey = Object.keys(data.errors)[0];
          const firstErrorMsg = data.errors[firstErrorKey][0];
          showAlert("Registration Failed", firstErrorMsg);
        } else {
          showAlert(
            "Registration Failed",
            data.message || "Registration failed",
          );
        }
      }
    } catch (error) {
      console.error(error);
      showAlert("Error", "An error occurred during registration");
    } finally {
      setIsLoading(false);
    }
  };

  const isStepValid = () => {
    if (step === 1) return industry !== null;
    if (step === 2)
      return mapRegion.latitude !== 0 && mapRegion.longitude !== 0;
    if (step === 3) return name.trim().length > 2;
    if (step === 4) return mobile.length > 0 && (countryCode !== "IN" || mobile.length === 10) && phoneStatus === "available";
    if (step === 5) return emailStatus === "available";
    if (step === 6) return password.length >= 8 && password === confirmPassword;
    if (step === 7) return otp.length >= 4;
    return false;
  };

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={{ flex: 1 }}
      >
        <ScrollView
          contentContainerStyle={{
            flexGrow: 1,
            paddingHorizontal: 24,
            paddingTop: Math.max(insets.top + 10, 20),
            paddingBottom: Math.max(insets.bottom + 20, 36),
          }}
          showsVerticalScrollIndicator={false}
        >
          {/* Header & Back Button */}
          <View
            style={{
              flexDirection: "row",
              alignItems: "center",
              marginBottom: 32,
            }}
          >
            <TouchableOpacity
              onPress={handleBack}
              style={{ padding: 8, marginLeft: -8 }}
            >
              <ChevronLeft size={28} color="#111827" />
            </TouchableOpacity>
            <View style={{ flex: 1 }} />
            <Text
              style={{
                fontSize: 15,
                fontWeight: "700",
                color: theme.colors.accent,
              }}
            >
              Step {step} of 7
            </Text>
          </View>

          {/* STEP 1: Industry Type */}
          {step === 1 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                Your Business
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 32 }}
              >
                Select the industry that best describes your business.
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                }}
              >
                {businessTypesLoading ? (
                  <ActivityIndicator
                    size="large"
                    color={theme.colors.accent}
                    style={{ width: "100%", marginTop: 20 }}
                  />
                ) : (
                  businessTypes.map((item) => {
                    const isSelected = industry === item.slug;
                    return (
                      <TouchableOpacity
                        key={item.id}
                        onPress={() => setIndustry(item.slug)}
                        style={{
                          width: "48%",
                          height: 120,
                          backgroundColor: isSelected
                            ? theme.colors.accent + "10"
                            : "#F9FAFB",
                          borderWidth: 2,
                          borderColor: isSelected
                            ? theme.colors.accent
                            : "#F3F4F6",
                          borderRadius: 24,
                          padding: 16,
                          marginBottom: 16,
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Text style={{ fontSize: 34, marginBottom: 12 }}>
                          {item.icon}
                        </Text>
                        <Text
                          style={{
                            fontSize: 14,
                            fontWeight: "600",
                            color: isSelected ? theme.colors.accent : "#4B5563",
                            textAlign: "center",
                          }}
                        >
                          {item.name}
                        </Text>
                      </TouchableOpacity>
                    );
                  })
                )}
              </View>
            </View>
          )}

          {/* STEP 2: Location Picker */}
          {step === 2 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                Choose location
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 20 }}
              >
                Move the map under the pointer.
              </Text>
              <View
                style={{
                  backgroundColor: "#EFF6FF",
                  borderRadius: 14,
                  padding: 13,
                  marginBottom: 16,
                  borderWidth: 1,
                  borderColor: "#BFDBFE",
                }}
              >
                <Text
                  style={{ color: "#1E40AF", fontSize: 13, lineHeight: 19 }}
                >
                  Please set the pin precisely at your restaurant’s entrance or dining location. This location is used to verify customers scanning your QR code, so confirm it is accurate before continuing.
                </Text>
              </View>
              {locationPermissionDenied && (
                <View
                  style={{
                    backgroundColor: "#FFF7ED",
                    borderRadius: 14,
                    padding: 12,
                    marginBottom: 14,
                  }}
                >
                  <Text
                    style={{ color: "#9A3412", fontSize: 13, lineHeight: 19 }}
                  >
                    Location denied. Select your location manually on the map.
                  </Text>
                </View>
              )}
              <View
                style={{
                  height: 360,
                  borderRadius: 24,
                  overflow: "hidden",
                  position: "relative",
                }}
              >
                <MapView
                  provider={PROVIDER_GOOGLE}
                  ref={miniMapRef}
                  style={{ flex: 1 }}
                  initialRegion={mapRegion}
                  onRegionChangeComplete={setMapRegion}
                  zoomEnabled
                  zoomControlEnabled={false}
                  rotateEnabled
                  scrollEnabled
                  showsUserLocation={locationGranted}
                  showsMyLocationButton={locationGranted}
                >
                  <Marker
                    coordinate={{
                      latitude: mapRegion.latitude,
                      longitude: mapRegion.longitude,
                    }}
                    opacity={0}
                  />
                </MapView>
                <View
                  pointerEvents="none"
                  style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    marginLeft: -18,
                    marginTop: -36,
                  }}
                >
                  <Text style={{ fontSize: 36 }}>📍</Text>
                </View>
                <View
                  style={{
                    position: "absolute",
                    right: 12,
                    bottom: 12,
                    borderRadius: 12,
                    overflow: "hidden",
                    backgroundColor: "#FFFFFF",
                    elevation: 4,
                  }}
                >
                  <TouchableOpacity
                    onPress={() => zoomMap(miniMapRef, 1)}
                    style={{
                      width: 42,
                      height: 42,
                      alignItems: "center",
                      justifyContent: "center",
                      borderBottomWidth: 1,
                      borderBottomColor: "#E5E7EB",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 24,
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      +
                    </Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    onPress={() => zoomMap(miniMapRef, -1)}
                    style={{
                      width: 42,
                      height: 42,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 24,
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      −
                    </Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  onPress={() => setFullMapVisible(true)}
                  style={{
                    position: "absolute",
                    left: 12,
                    bottom: 12,
                    height: 42,
                    paddingHorizontal: 14,
                    borderRadius: 12,
                    backgroundColor: "#FFFFFF",
                    alignItems: "center",
                    justifyContent: "center",
                    flexDirection: "row",
                    elevation: 4,
                  }}
                >
                  <Maximize2 size={16} color="#111827" />
                  <Text
                    style={{
                      color: "#111827",
                      fontSize: 13,
                      fontWeight: "700",
                      marginLeft: 6,
                    }}
                  >
                    Full screen
                  </Text>
                </TouchableOpacity>
              </View>
              <Text
                style={{
                  color: "#6B7280",
                  fontSize: 13,
                  marginTop: 12,
                  textAlign: "center",
                }}
              >
                Latitude: {mapRegion.latitude.toFixed(6)} • Longitude:{" "}
                {mapRegion.longitude.toFixed(6)}
              </Text>
            </View>
          )}

          {/* STEP 3: Business Name Input */}
          {step === 3 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                What's your business name?
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 32 }}
              >
                This name will be shown to your customers.
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: activeInput === "name" ? 2 : 1,
                  borderColor:
                    activeInput === "name" ? theme.colors.accent : "#E5E7EB",
                  borderRadius: 24,
                  paddingHorizontal: 20,
                  height: 72,
                  marginBottom: 16,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <User
                  size={24}
                  color="#6B7280"
                  strokeWidth={1.5}
                  style={{ marginRight: 16 }}
                />
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text
                    style={{
                      color: "#9CA3AF",
                      fontSize: 13,
                      marginBottom: 2,
                      fontWeight: "500",
                    }}
                  >
                    Business Name
                  </Text>
                  <TextInput
                    style={{
                      fontSize: 16,
                      color: "#111827",
                      fontWeight: "600",
                      padding: 0,
                    }}
                    placeholder="Enter your business name"
                    placeholderTextColor="#9CA3AF"
                    value={name}
                    onChangeText={setName}
                    onFocus={() => setActiveInput("name")}
                    onBlur={() => setActiveInput(null)}
                    autoFocus
                  />
                </View>
              </View>
            </View>
          )}

          {/* STEP 4: Phone Input */}
          {step === 4 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                Your Phone Number
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 32 }}
              >
                We'll use this for account recovery and updates.
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: activeInput === "mobile" ? 2 : 1,
                  borderColor:
                    activeInput === "mobile" ? theme.colors.accent : "#E5E7EB",
                  borderRadius: 24,
                  paddingHorizontal: 20,
                  height: 72,
                  marginBottom: 16,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Phone
                  size={24}
                  color="#6B7280"
                  strokeWidth={1.5}
                  style={{ marginRight: 14 }}
                />
                <TouchableOpacity onPress={() => setCountryModalVisible(true)} style={{ paddingRight: 12, marginRight: 12, borderRightWidth: 1, borderRightColor: "#E5E7EB" }}>
                  <View style={{ flexDirection: "row", alignItems: "center" }}>
                    <Text style={{ fontSize: 15, fontWeight: "700", color: "#1F2937" }}>{callingCode}</Text>
                    <ChevronDown size={16} color="#374151" style={{ marginLeft: 5 }} />
                  </View>
                </TouchableOpacity>
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text
                    style={{
                      color: "#9CA3AF",
                      fontSize: 13,
                      marginBottom: 2,
                      fontWeight: "500",
                    }}
                  >
                    Phone Number
                  </Text>
                  <TextInput
                    style={{
                      fontSize: 16,
                      color: "#111827",
                      fontWeight: "600",
                      padding: 0,
                    }}
                    placeholder="Enter phone number"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="phone-pad"
                    maxLength={countryCode === "IN" ? 10 : undefined}
                    value={mobile}
                    onChangeText={(val) =>
                      setMobile(val.replace(/[^0-9]/g, ""))
                    }
                    onFocus={() => setActiveInput("mobile")}
                    onBlur={() => setActiveInput(null)}
                    autoFocus
                  />
                </View>
              </View>
              {phoneStatus === "checking" && (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginLeft: 16,
                  }}
                >
                  <ActivityIndicator size="small" color="#6B7280" />
                  <Text
                    style={{ marginLeft: 8, color: "#6B7280", fontSize: 13 }}
                  >
                    Checking availability...
                  </Text>
                </View>
              )}
              {phoneStatus === "available" && (
                <Text
                  style={{
                    marginLeft: 16,
                    color: "#10B981",
                    fontSize: 13,
                    fontWeight: "500",
                  }}
                >
                  {phoneMessage}
                </Text>
              )}
              {phoneStatus === "exists" && (
                <Text
                  style={{
                    marginLeft: 16,
                    color: "#EF4444",
                    fontSize: 13,
                    fontWeight: "500",
                  }}
                >
                  {phoneMessage}
                </Text>
              )}
            </View>
          )}

          {/* STEP 4: Email Input */}
          {step === 5 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                Your Email Address
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 32 }}
              >
                We'll send an OTP to verify your account.
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: activeInput === "email" ? 2 : 1,
                  borderColor:
                    activeInput === "email" ? theme.colors.accent : "#E5E7EB",
                  borderRadius: 24,
                  paddingHorizontal: 20,
                  height: 72,
                  marginBottom: 16,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Mail
                  size={24}
                  color="#6B7280"
                  strokeWidth={1.5}
                  style={{ marginRight: 16 }}
                />
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text
                    style={{
                      color: "#9CA3AF",
                      fontSize: 13,
                      marginBottom: 2,
                      fontWeight: "500",
                    }}
                  >
                    Email Address
                  </Text>
                  <TextInput
                    style={{
                      fontSize: 16,
                      color: "#111827",
                      fontWeight: "600",
                      padding: 0,
                    }}
                    placeholder="Enter email address"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setActiveInput("email")}
                    onBlur={() => setActiveInput(null)}
                    autoCapitalize="none"
                    autoFocus
                  />
                </View>
              </View>
              {emailStatus === "checking" && (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    marginLeft: 16,
                  }}
                >
                  <ActivityIndicator size="small" color="#6B7280" />
                  <Text
                    style={{ marginLeft: 8, color: "#6B7280", fontSize: 13 }}
                  >
                    Checking availability...
                  </Text>
                </View>
              )}
              {emailStatus === "available" && (
                <Text
                  style={{
                    marginLeft: 16,
                    color: "#10B981",
                    fontSize: 13,
                    fontWeight: "500",
                  }}
                >
                  {emailMessage}
                </Text>
              )}
              {emailStatus === "exists" && (
                <Text
                  style={{
                    marginLeft: 16,
                    color: "#EF4444",
                    fontSize: 13,
                    fontWeight: "500",
                  }}
                >
                  {emailMessage}
                </Text>
              )}
            </View>
          )}

          {/* STEP 5: Password */}
          {step === 6 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                Secure your account
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 32 }}
              >
                Create a strong password for your admin account.
              </Text>

              {/* Password */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: activeInput === "password" ? 2 : 1,
                  borderColor:
                    activeInput === "password"
                      ? theme.colors.accent
                      : "#E5E7EB",
                  borderRadius: 24,
                  paddingHorizontal: 20,
                  height: 72,
                  marginBottom: 16,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Lock
                  size={24}
                  color="#6B7280"
                  strokeWidth={1.5}
                  style={{ marginRight: 16 }}
                />
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text
                    style={{
                      color: "#9CA3AF",
                      fontSize: 13,
                      marginBottom: 2,
                      fontWeight: "500",
                    }}
                  >
                    Password
                  </Text>
                  <TextInput
                    style={{
                      fontSize: 16,
                      color: "#111827",
                      fontWeight: "800",
                      padding: 0,
                      letterSpacing: password.length > 0 ? 3 : 0,
                      transform: [{ translateY: 2 }],
                    }}
                    placeholder="********"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showPassword}
                    value={password}
                    onChangeText={setPassword}
                    onFocus={() => setActiveInput("password")}
                    onBlur={() => setActiveInput(null)}
                    autoFocus
                  />
                </View>
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  style={{ padding: 4 }}
                >
                  {showPassword ? (
                    <Eye size={24} color="#6B7280" strokeWidth={1.5} />
                  ) : (
                    <EyeOff size={24} color="#6B7280" strokeWidth={1.5} />
                  )}
                </TouchableOpacity>
              </View>

              {/* Confirm Password */}
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderWidth: activeInput === "confirmPassword" ? 2 : 1,
                  borderColor:
                    activeInput === "confirmPassword"
                      ? theme.colors.accent
                      : "#E5E7EB",
                  borderRadius: 24,
                  paddingHorizontal: 20,
                  height: 72,
                  marginBottom: 32,
                  backgroundColor: "#FFFFFF",
                }}
              >
                <Lock
                  size={24}
                  color="#6B7280"
                  strokeWidth={1.5}
                  style={{ marginRight: 16 }}
                />
                <View style={{ flex: 1, justifyContent: "center" }}>
                  <Text
                    style={{
                      color: "#9CA3AF",
                      fontSize: 13,
                      marginBottom: 2,
                      fontWeight: "500",
                    }}
                  >
                    Confirm Password
                  </Text>
                  <TextInput
                    style={{
                      fontSize: 16,
                      color: "#111827",
                      fontWeight: "800",
                      padding: 0,
                      letterSpacing: confirmPassword.length > 0 ? 3 : 0,
                      transform: [{ translateY: 2 }],
                    }}
                    placeholder="********"
                    placeholderTextColor="#9CA3AF"
                    secureTextEntry={!showConfirmPassword}
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    onFocus={() => setActiveInput("confirmPassword")}
                    onBlur={() => setActiveInput(null)}
                  />
                </View>
                <TouchableOpacity
                  onPress={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={{ padding: 4 }}
                >
                  {showConfirmPassword ? (
                    <Eye size={24} color="#6B7280" strokeWidth={1.5} />
                  ) : (
                    <EyeOff size={24} color="#6B7280" strokeWidth={1.5} />
                  )}
                </TouchableOpacity>
              </View>

              <Text
                style={{
                  fontSize: 13,
                  color:
                    password.length > 0 && password.length < 8
                      ? "#EF4444"
                      : "#6B7280",
                  marginTop: -16,
                  marginBottom: 8,
                  marginLeft: 16,
                }}
              >
                * Password must be at least 8 characters long.
              </Text>

              {confirmPassword.length > 0 && password !== confirmPassword && (
                <Text
                  style={{
                    fontSize: 13,
                    color: "#EF4444",
                    marginBottom: 32,
                    marginLeft: 16,
                  }}
                >
                  * Passwords do not match.
                </Text>
              )}
            </View>
          )}

          {/* STEP 6: OTP */}
          {step === 7 && (
            <View style={{ flex: 1 }}>
              <Text
                style={{
                  fontSize: 32,
                  fontWeight: "800",
                  color: "#111827",
                  marginBottom: 12,
                }}
              >
                Verify your email
              </Text>
              <Text
                style={{ fontSize: 16, color: "#6B7280", marginBottom: 32 }}
              >
                Enter the 4-digit code sent to {email || "your email"}.
              </Text>

              <View
                style={{
                  flexDirection: "row",
                  justifyContent: "center",
                  gap: 12,
                  marginBottom: 32,
                  position: "relative",
                }}
              >
                {/* Visual OTP Simulation */}
                {[0, 1, 2, 3].map((index) => (
                  <View
                    key={index}
                    style={{
                      width: 64,
                      height: 72,
                      borderRadius: 16,
                      borderWidth: otp.length === index ? 2 : 1,
                      borderColor:
                        otp.length === index ? theme.colors.accent : "#E5E7EB",
                      backgroundColor: "#FFFFFF",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <Text
                      style={{
                        fontSize: 28,
                        fontWeight: "700",
                        color: "#111827",
                      }}
                    >
                      {otp[index] || ""}
                    </Text>
                  </View>
                ))}

                {/* Invisible actual input for easy typing */}
                <TextInput
                  style={{
                    position: "absolute",
                    opacity: 0,
                    width: "100%",
                    height: "100%",
                    zIndex: 10,
                  }}
                  value={otp}
                  onChangeText={(val) =>
                    setOtp(val.replace(/[^0-9]/g, "").substring(0, 4))
                  }
                  keyboardType="number-pad"
                  autoFocus
                  maxLength={4}
                />
              </View>

              <View style={{ alignItems: "center" }}>
                {otpTimer > 0 ? (
                  <Text
                    style={{
                      fontSize: 14,
                      color: "#6B7280",
                      fontWeight: "500",
                    }}
                  >
                    Resend code in{" "}
                    <Text
                      style={{ color: theme.colors.accent, fontWeight: "700" }}
                    >
                      {otpTimer}s
                    </Text>
                  </Text>
                ) : (
                  <TouchableOpacity
                    onPress={handleResendOtp}
                    disabled={isLoading}
                  >
                    <Text
                      style={{
                        fontSize: 15,
                        color: theme.colors.accent,
                        fontWeight: "700",
                      }}
                    >
                      Resend OTP
                    </Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}

          <View style={{ flex: 1 }} />

          <TouchableOpacity
            style={{
              height: 58,
              borderRadius: 29,
              backgroundColor: isStepValid() ? theme.colors.accent : "#E5E7EB",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 24,
              opacity: isStepValid() ? (isLoading ? 0.7 : 1) : 0.7,
              flexDirection: "row",
            }}
            onPress={step === 7 ? handleSubmit : handleNext}
            disabled={!isStepValid() || isLoading}
          >
            {isLoading && (
              <ActivityIndicator color="#FFFFFF" style={{ marginRight: 8 }} />
            )}
            <Text
              style={{
                color: isStepValid() ? "#FFF" : "#9CA3AF",
                fontSize: 17,
                fontWeight: "600",
              }}
            >
              {step === 7 ? "Verify & Create Account" : "Continue"}
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>

      <CountryPicker
        visible={countryModalVisible}
        countryCode={countryCode}
        withFilter
        withFlag
        withEmoji={false}
        withCallingCode
        onClose={() => setCountryModalVisible(false)}
        onSelect={(country) => {
          setCountryCode(country.cca2);
          setCallingCode(`+${country.callingCode[0]}`);
          setCountryName(country.name);
          setMobile("");
          setPhoneStatus("idle");
          setCountryModalVisible(false);
        }}
      />

      <Modal
        visible={fullMapVisible}
        animationType="slide"
        onRequestClose={() => setFullMapVisible(false)}
      >
        <View style={{ flex: 1, backgroundColor: "#FFFFFF" }}>
          <View
            style={{
              paddingTop: Math.max(insets.top, 18) + 8,
              paddingHorizontal: 20,
              paddingBottom: 12,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <View>
              <Text
                style={{ fontSize: 22, fontWeight: "900", color: "#111827" }}
              >
                Choose location
              </Text>
              <Text style={{ fontSize: 13, color: "#6B7280", marginTop: 3 }}>
                Move the map under the pointer
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => setFullMapVisible(false)}
              style={{
                width: 42,
                height: 42,
                borderRadius: 14,
                backgroundColor: "#F3F4F6",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <X size={22} color="#111827" />
            </TouchableOpacity>
          </View>
          <View style={{ flex: 1, position: "relative" }}>
            <MapView
              provider={PROVIDER_GOOGLE}
              ref={fullMapRef}
              style={{ flex: 1 }}
              initialRegion={mapRegion}
              onRegionChangeComplete={setMapRegion}
              showsUserLocation={locationGranted}
              showsMyLocationButton={locationGranted}
              zoomEnabled
              zoomControlEnabled={false}
              rotateEnabled
              scrollEnabled
            >
            </MapView>
            <View
              pointerEvents="none"
              style={{
                position: "absolute",
                top: "50%",
                left: "50%",
                marginLeft: -18,
                marginTop: -36,
              }}
            >
              <Text style={{ fontSize: 36 }}>📍</Text>
            </View>
            <View
              style={{
                position: "absolute",
                right: 16,
                bottom: 190,
                borderRadius: 12,
                overflow: "hidden",
                backgroundColor: "#FFFFFF",
                elevation: 5,
              }}
            >
              <TouchableOpacity
                onPress={() => zoomMap(fullMapRef, 1)}
                style={{
                  width: 46,
                  height: 46,
                  alignItems: "center",
                  justifyContent: "center",
                  borderBottomWidth: 1,
                  borderBottomColor: "#E5E7EB",
                }}
              >
                <Text
                  style={{ fontSize: 26, fontWeight: "700", color: "#111827" }}
                >
                  +
                </Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => zoomMap(fullMapRef, -1)}
                style={{
                  width: 46,
                  height: 46,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ fontSize: 26, fontWeight: "700", color: "#111827" }}
                >
                  −
                </Text>
              </TouchableOpacity>
            </View>
            <View
              style={{
                position: "absolute",
                left: 20,
                right: 20,
                bottom: Math.max(insets.bottom, 18),
                backgroundColor: "#FFFFFF",
                borderRadius: 20,
                padding: 16,
                shadowColor: "#000",
                shadowOpacity: 0.12,
                shadowRadius: 12,
                elevation: 6,
              }}
            >
              <Text
                style={{
                  textAlign: "center",
                  color: "#6B7280",
                  fontSize: 13,
                  marginBottom: 12,
                }}
              >
                {mapRegion.latitude.toFixed(6)} •{" "}
                {mapRegion.longitude.toFixed(6)}
              </Text>
              <TouchableOpacity
                onPress={() => setFullMapVisible(false)}
                style={{
                  height: 50,
                  borderRadius: 15,
                  backgroundColor: theme.colors.accent,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Text
                  style={{ color: "#FFFFFF", fontSize: 16, fontWeight: "800" }}
                >
                  Use This Location
                </Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* Custom Alert Modal */}
      <Modal transparent visible={alertVisible} animationType="fade">
        <View
          style={{
            flex: 1,
            backgroundColor: "rgba(0,0,0,0.5)",
            justifyContent: "center",
            alignItems: "center",
            padding: 24,
          }}
        >
          <View
            style={{
              width: "100%",
              backgroundColor: "#FFFFFF",
              borderRadius: 24,
              padding: 24,
              alignItems: "center",
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.1,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <View
              style={{
                width: 64,
                height: 64,
                borderRadius: 32,
                backgroundColor: theme.colors.accent + "15",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 16,
              }}
            >
              {alertTitle.toLowerCase().includes("error") ||
              alertTitle.toLowerCase().includes("failed") ? (
                <X size={32} color={theme.colors.accent} strokeWidth={2.5} />
              ) : (
                <CheckCircle2
                  size={32}
                  color={theme.colors.accent}
                  strokeWidth={2.5}
                />
              )}
            </View>
            <Text
              style={{
                fontSize: 20,
                fontWeight: "800",
                color: "#111827",
                marginBottom: 8,
                textAlign: "center",
              }}
            >
              {alertTitle}
            </Text>
            <Text
              style={{
                fontSize: 15,
                color: "#6B7280",
                textAlign: "center",
                marginBottom: 24,
                lineHeight: 22,
              }}
            >
              {alertMessage}
            </Text>
            <TouchableOpacity
              onPress={() => setAlertVisible(false)}
              style={{
                width: "100%",
                height: 50,
                backgroundColor: theme.colors.accent,
                borderRadius: 25,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Text
                style={{ fontSize: 16, fontWeight: "700", color: "#FFFFFF" }}
              >
                Got it
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
}
