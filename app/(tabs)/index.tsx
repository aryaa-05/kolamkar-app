import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  Image,
  Modal,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

// ------------------- Menu Items -------------------
const menuItems = [
  {
    title: "Math Chatbot",
    subtitle: "Explore geometric patterns",
    icon: "calculator-outline",
    route: "/math",
    colors: ["#667eea", "#764ba2"] as [string, string],
  },
  {
    title: "Culture Chatbot",
    subtitle: "Learn traditions & stories",
    icon: "library-outline",
    route: "/culture",
    colors: ["#f093fb", "#f5576c"] as [string, string],
  },
  {
    title: "Community Feed",
    subtitle: "Discover amazing designs",
    icon: "people-outline",
    route: "/community",
    colors: ["#4facfe", "#00f2fe"] as [string, string],
  },
  {
    title: "Learn About Kolams",
    subtitle: "Educational Module",
    icon: "globe-outline",
    route: "/educational",
    colors: ["#ffa500", "#ff6347"] as [string, string],
  },
  {
    title: "Visit Website",
    subtitle: "Know more about Kolams",
    icon: "globe-outline",
    route: "/website",
    colors: ["#ffa500", "#ff6347"] as [string, string],
  },
] as const;

// ------------------- Quick Actions -------------------
const quickActions = [
  { title: "Scan Kolam", icon: "camera", route: "/scan" },
] as const;

interface ImageAnalysisModalProps {
  visible: boolean;
  imageUri: string;
  onClose: () => void;
  onAnalyze: (botType: "math" | "culture") => void;
}

const ImageAnalysisModal = ({
  visible,
  imageUri,
  onClose,
  onAnalyze,
}: ImageAnalysisModalProps) => {
  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContainer}>
          <LinearGradient
            colors={["#1a1a2e", "#16213e"]}
            style={styles.modalGradient}
          >
            {/* Header */}
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Analyze Your Kolam</Text>
              <TouchableOpacity onPress={onClose} style={styles.closeButton}>
                <Ionicons name="close" size={24} color="#fff" />
              </TouchableOpacity>
            </View>

            {/* Image Preview */}
            <View style={styles.imagePreviewContainer}>
              <Image source={{ uri: imageUri }} style={styles.imagePreview} />
            </View>

            {/* Analysis Options */}
            <View style={styles.analysisOptions}>
              <Text style={styles.optionsTitle}>Choose Analysis Type:</Text>

              <TouchableOpacity
                style={styles.analysisButton}
                onPress={() => onAnalyze("math")}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#667eea", "#764ba2"]}
                  style={styles.analysisButtonGradient}
                >
                  <Ionicons name="calculator-outline" size={24} color="#fff" />
                  <View style={styles.analysisButtonText}>
                    <Text style={styles.analysisButtonTitle}>
                      Math Analysis
                    </Text>
                    <Text style={styles.analysisButtonSubtitle}>
                      Explore geometric patterns and mathematical properties
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color="#ffffff80"
                  />
                </LinearGradient>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.analysisButton}
                onPress={() => onAnalyze("culture")}
                activeOpacity={0.8}
              >
                <LinearGradient
                  colors={["#f093fb", "#f5576c"]}
                  style={styles.analysisButtonGradient}
                >
                  <Ionicons name="library-outline" size={24} color="#fff" />
                  <View style={styles.analysisButtonText}>
                    <Text style={styles.analysisButtonTitle}>
                      Cultural Analysis
                    </Text>
                    <Text style={styles.analysisButtonSubtitle}>
                      Learn about traditions, meanings, and stories
                    </Text>
                  </View>
                  <Ionicons
                    name="chevron-forward"
                    size={20}
                    color="#ffffff80"
                  />
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </View>
    </Modal>
  );
};

export default function Home() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [selectedImage, setSelectedImage] = useState<string>("");
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 800,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const requestPermissions = async () => {
    const { status: cameraStatus } =
      await ImagePicker.requestCameraPermissionsAsync();
    const { status: mediaStatus } =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (cameraStatus !== "granted" || mediaStatus !== "granted") {
      Alert.alert(
        "Permissions Required",
        "We need camera and photo library permissions to scan kolams.",
        [{ text: "OK" }]
      );
      return false;
    }
    return true;
  };

  const showImagePickerOptions = () => {
    Alert.alert(
      "Scan Kolam",
      "Choose how you'd like to add your kolam image:",
      [
        {
          text: "Take Photo",
          onPress: openCamera,
          style: "default",
        },
        {
          text: "Choose from Gallery",
          onPress: openImageLibrary,
          style: "default",
        },
        {
          text: "Cancel",
          style: "cancel",
        },
      ]
    );
  };

  const openCamera = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setShowAnalysisModal(true);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to take photo. Please try again.");
    }
  };

  const openImageLibrary = async () => {
    const hasPermission = await requestPermissions();
    if (!hasPermission) return;

    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        setSelectedImage(result.assets[0].uri);
        setShowAnalysisModal(true);
      }
    } catch (error) {
      Alert.alert("Error", "Failed to select image. Please try again.");
    }
  };

  const handleAnalyze = (botType: "math" | "culture") => {
    setShowAnalysisModal(false);

    // Navigate to the respective bot with the image
    const route = botType === "math" ? "/math" : "/culture";
    router.push({
      pathname: route,
      params: { imageUri: selectedImage },
    } as any);
  };

  const handleScanKolam = () => {
    showImagePickerOptions();
  };

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />

      {/* Main Background */}
      <LinearGradient
        colors={["#1a1a2e", "#16213e", "#0f3460"]}
        style={styles.backgroundGradient}
      >
        {/* Floating Orbs for ambient effect */}
        <View style={styles.orb1} />
        <View style={styles.orb2} />
        <View style={styles.orb3} />

        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          {/* Header */}
          <Animated.View
            style={[
              styles.header,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <View style={styles.headerContent}>
              <View style={styles.logoContainer}>
                <LinearGradient
                  colors={["#667eea", "#764ba2"]}
                  style={styles.logoGradient}
                >
                  <Ionicons name="flower-outline" size={32} color="#fff" />
                </LinearGradient>
              </View>
              <Text style={styles.title}>Kolam Kar</Text>
              <Text style={styles.subtitle}>
                Explore the Math & Culture of Kolams
              </Text>
            </View>
          </Animated.View>

          {/* Menu Grid */}
          <View style={styles.menuContainer}>
            {menuItems.map((item, index) => (
              <Animated.View
                key={item.route}
                style={[
                  {
                    opacity: fadeAnim,
                    transform: [{ translateY: slideAnim }],
                  },
                ]}
              >
                <TouchableOpacity
                  style={styles.menuItem}
                  onPress={() => router.push(item.route as any)}
                  activeOpacity={0.9}
                >
                  <LinearGradient
                    colors={[`${item.colors[0]}10`, `${item.colors[1]}10`]}
                    style={styles.menuItemBackground}
                  >
                    <View style={styles.menuItemContent}>
                      <LinearGradient
                        colors={item.colors}
                        style={styles.menuIconContainer}
                      >
                        <Ionicons name={item.icon} size={24} color="#fff" />
                      </LinearGradient>
                      <View style={styles.menuItemTextContainer}>
                        <Text style={styles.menuItemTitle}>{item.title}</Text>
                        <Text style={styles.menuItemSubtitle}>
                          {item.subtitle}
                        </Text>
                      </View>
                      <Ionicons
                        name="chevron-forward"
                        size={20}
                        color="#ffffff60"
                      />
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            ))}
          </View>

          {/* Quick Actions */}
          <Animated.View
            style={[
              styles.quickActions,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Quick Actions</Text>
            <View style={styles.quickActionsRow}>
              {quickActions.map((action, index) => (
                <TouchableOpacity
                  key={action.route}
                  style={styles.quickActionButton}
                  onPress={handleScanKolam}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={["#ffffff15", "#ffffff10"]}
                    style={styles.quickActionGradient}
                  >
                    <View style={styles.quickActionIconContainer}>
                      <Ionicons name={action.icon} size={18} color="#667eea" />
                    </View>
                    <Text style={styles.quickActionText}>{action.title}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </View>
          </Animated.View>

          {/* Featured Section */}
          <Animated.View
            style={[
              styles.featuredSection,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>Featured Today</Text>
            <TouchableOpacity
              style={styles.featuredCard}
              onPress={() => router.push("/featured/daily-pattern" as any)}
              activeOpacity={0.9}
            >
              <LinearGradient
                colors={["#ff9a9e20", "#fecfef20"]}
                style={styles.featuredCardBackground}
              >
                <View style={styles.featuredCardContent}>
                  <LinearGradient
                    colors={["#ff9a9e", "#fecfef"]}
                    style={styles.featuredIconContainer}
                  >
                    <Ionicons name="star" size={20} color="#fff" />
                  </LinearGradient>
                  <View style={styles.featuredTextContainer}>
                    <Text style={styles.featuredCardTitle}>
                      Daily Pattern Challenge
                    </Text>
                    <Text style={styles.featuredCardSubtitle}>
                      Try today's featured kolam pattern!
                    </Text>
                  </View>
                  <Ionicons name="arrow-forward" size={20} color="#ffffff80" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>
        </ScrollView>

        {/* Image Analysis Modal */}
        <ImageAnalysisModal
          visible={showAnalysisModal}
          imageUri={selectedImage}
          onClose={() => setShowAnalysisModal(false)}
          onAnalyze={handleAnalyze}
        />
      </LinearGradient>
    </View>
  );
}

// ------------------- Styles -------------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
  },
  backgroundGradient: {
    flex: 1,
    position: "relative",
  },

  // Floating orbs for ambient effect
  orb1: {
    position: "absolute",
    width: 200,
    height: 200,
    borderRadius: 100,
    backgroundColor: "#667eea20",
    top: -50,
    right: -50,
    zIndex: 0,
  },
  orb2: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#f093fb15",
    bottom: 100,
    left: -75,
    zIndex: 0,
  },
  orb3: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#43e97b10",
    top: height * 0.4,
    right: -20,
    zIndex: 0,
  },

  scrollContent: {
    flexGrow: 1,
    paddingBottom: 40,
    zIndex: 1,
  },

  header: {
    paddingTop: Platform.OS === "ios" ? 70 : 60,
    paddingHorizontal: 24,
    paddingBottom: 32,
  },
  headerContent: {
    alignItems: "center",
  },
  logoContainer: {
    marginBottom: 16,
  },
  logoGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#667eea",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  title: {
    fontSize: 32,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8,
    letterSpacing: 1,
  },
  subtitle: {
    fontSize: 16,
    color: "#ffffff70",
    textAlign: "center",
    marginHorizontal: 20,
    lineHeight: 24,
    fontWeight: "400",
  },

  menuContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  menuItem: {
    marginBottom: 16,
    borderRadius: 24,
    overflow: "hidden",
  },
  menuItemBackground: {
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#ffffff10",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 6 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  menuItemContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
  },
  menuIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.2,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  menuItemTextContainer: {
    flex: 1,
  },
  menuItemTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
  },
  menuItemSubtitle: {
    color: "#ffffff70",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },

  quickActions: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  sectionTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
    marginBottom: 20,
    textAlign: "center",
  },
  quickActionsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  quickActionButton: {
    flex: 1,
    marginHorizontal: 6,
    borderRadius: 16,
    overflow: "hidden",
  },
  quickActionGradient: {
    paddingVertical: 16,
    paddingHorizontal: 12,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ffffff10",
    borderRadius: 16,
  },
  quickActionIconContainer: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "#ffffff15",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  quickActionText: {
    color: "#ffffff90",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },

  featuredSection: {
    paddingHorizontal: 24,
  },
  featuredCard: {
    borderRadius: 24,
    overflow: "hidden",
  },
  featuredCardBackground: {
    borderWidth: 1,
    borderColor: "#ffffff10",
    borderRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: "#ff9a9e",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.2,
        shadowRadius: 16,
      },
      android: {
        elevation: 8,
      },
    }),
  },
  featuredCardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 24,
  },
  featuredIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#ff9a9e",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  featuredTextContainer: {
    flex: 1,
  },
  featuredCardTitle: {
    color: "#fff",
    fontSize: 17,
    fontWeight: "600",
    marginBottom: 4,
  },
  featuredCardSubtitle: {
    color: "#ffffff70",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },

  // Modal Styles
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.8)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContainer: {
    width: width * 0.9,
    maxHeight: height * 0.8,
    borderRadius: 24,
    overflow: "hidden",
  },
  modalGradient: {
    padding: 24,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 24,
  },
  modalTitle: {
    color: "#fff",
    fontSize: 24,
    fontWeight: "700",
  },
  closeButton: {
    padding: 4,
  },
  imagePreviewContainer: {
    alignItems: "center",
    marginBottom: 24,
  },
  imagePreview: {
    width: width * 0.7,
    height: width * 0.5,
    borderRadius: 16,
    resizeMode: "cover",
  },
  analysisOptions: {
    gap: 16,
  },
  optionsTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    textAlign: "center",
  },
  analysisButton: {
    borderRadius: 20,
    overflow: "hidden",
  },
  analysisButtonGradient: {
    flexDirection: "row",
    alignItems: "center",
    padding: 20,
    borderRadius: 20,
  },
  analysisButtonText: {
    flex: 1,
    marginLeft: 16,
  },
  analysisButtonTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  analysisButtonSubtitle: {
    color: "#ffffff90",
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 18,
  },
});
