import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Alert,
  Animated,
  Dimensions,
  Linking,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

interface EducationalResource {
  title: string;
  description: string;
  type: "video" | "website" | "tutorial";
  url: string;
  duration?: string;
  difficulty: "beginner" | "intermediate" | "advanced";
  category: "math" | "culture" | "tutorial";
}

// Real educational resources with actual links
const educationalResources: EducationalResource[] = [
  {
    title: "Introduction to Kolam Geometry",
    description: "Basic geometric principles behind kolam patterns",
    type: "video",
    url: "https://www.youtube.com/watch?v=567p7u_oGrg",
    duration: "15 min",
    difficulty: "beginner",
    category: "math",
  },
  {
    title: "Symmetry in Indian Art",
    description: "Understanding symmetrical patterns in traditional designs",
    type: "website",
    url: "https://www.mathigon.org/course/transformations/symmetry",
    difficulty: "beginner",
    category: "math",
  },
  {
    title: "Basic Kolam Patterns Tutorial",
    description: "Step-by-step guide to creating simple kolam designs",
    type: "tutorial",
    url: "https://www.instructables.com/How-to-Draw-Kolam-Rangoli/",
    difficulty: "beginner",
    category: "tutorial",
  },
  {
    title: "Fractal Geometry in Kolams",
    description: "Exploring self-similar patterns and recursive structures",
    type: "video",
    url: "https://www.youtube.com/watch?v=gB9n2gHsHN4",
    duration: "25 min",
    difficulty: "intermediate",
    category: "math",
  },
  {
    title: "Mathematical Art and Culture",
    description: "How mathematics appears in traditional art forms",
    type: "website",
    url: "https://www.mathmuseum.org/exhibitions/math-midway/",
    difficulty: "intermediate",
    category: "math",
  },
  {
    title: "Advanced Kolam Construction",
    description: "Creating complex interlocking patterns",
    type: "tutorial",
    url: "https://www.tamilculture.com/kolam-art",
    difficulty: "intermediate",
    category: "tutorial",
  },
  {
    title: "Topology in Traditional Patterns",
    description: "Understanding continuous transformations in kolam designs",
    type: "video",
    url: "https://www.youtube.com/watch?v=ElGD3QpQWy8",
    duration: "35 min",
    difficulty: "advanced",
    category: "math",
  },
  {
    title: "Algorithmic Pattern Generation",
    description:
      "Computer science approaches to generating traditional patterns",
    type: "website",
    url: "https://mathworld.wolfram.com/topics/GeometricPatterns.html",
    difficulty: "advanced",
    category: "math",
  },
  {
    title: "History of Kolam Art",
    description: "Origins and evolution of kolam traditions in South India",
    type: "video",
    url: "https://www.youtube.com/watch?v=lGUORvJHzxQ",
    duration: "20 min",
    difficulty: "beginner",
    category: "culture",
  },
  {
    title: "Cultural Significance of Kolams",
    description: "Spiritual and social meanings behind kolam practices",
    type: "website",
    url: "https://www.britannica.com/art/kolam",
    difficulty: "beginner",
    category: "culture",
  },
  {
    title: "Regional Variations in Floor Art",
    description: "Comparing kolam with rangoli, alpana, and other traditions",
    type: "website",
    url: "https://www.culturalindia.net/indian-art/rangoli.html",
    difficulty: "intermediate",
    category: "culture",
  },
  {
    title: "Kolam in Contemporary Art",
    description: "Modern interpretations and artistic innovations",
    type: "video",
    url: "https://www.youtube.com/watch?v=8_IzHBcqxHo",
    duration: "18 min",
    difficulty: "intermediate",
    category: "culture",
  },
  {
    title: "UNESCO Intangible Heritage",
    description: "Recognition of traditional floor art as cultural heritage",
    type: "website",
    url: "https://ich.unesco.org/en/lists",
    difficulty: "advanced",
    category: "culture",
  },
  {
    title: "Digital Kolam Design Tools",
    description: "Using software to create and analyze kolam patterns",
    type: "tutorial",
    url: "https://www.geogebra.org/geometry",
    difficulty: "intermediate",
    category: "tutorial",
  },
  {
    title: "Teaching Kolam in Schools",
    description: "Educational approaches to incorporating kolam in curriculum",
    type: "website",
    url: "https://www.teachingtolerance.org/magazine/integrating-math-and-culture",
    difficulty: "advanced",
    category: "tutorial",
  },
];

const difficultyColors: Record<
  EducationalResource["difficulty"],
  [string, string] // tuple of exactly 2 strings
> = {
  beginner: ["#4CAF50", "#8BC34A"],
  intermediate: ["#FF9800", "#FFC107"],
  advanced: ["#F44336", "#E91E63"],
};

const categoryIcons: Record<
  EducationalResource["category"],
  keyof typeof Ionicons.glyphMap
> = {
  math: "calculator-outline",
  culture: "library-outline",
  tutorial: "construct-outline",
};

const typeIcons: Record<
  EducationalResource["type"],
  keyof typeof Ionicons.glyphMap
> = {
  video: "play-circle-outline",
  website: "globe-outline",
  tutorial: "document-text-outline",
};

export default function EducationModules() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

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

  const openUrl = async (url: string, title: string) => {
    const supported = await Linking.canOpenURL(url);

    if (supported) {
      await Linking.openURL(url);
    } else {
      Alert.alert(
        "Unable to open link",
        `Cannot open the URL for "${title}". Please check your internet connection or try again later.`,
        [{ text: "OK" }]
      );
    }
  };

  const filteredResources = educationalResources.filter((resource) => {
    const difficultyMatch =
      selectedDifficulty === "all" ||
      resource.difficulty === selectedDifficulty;
    const categoryMatch =
      selectedCategory === "all" || resource.category === selectedCategory;
    return difficultyMatch && categoryMatch;
  });

  const FilterButton = ({
    title,
    value,
    isSelected,
    onPress,
    colors,
  }: {
    title: string;
    value: string;
    isSelected: boolean;
    onPress: () => void;
    colors: [string, string];
  }) => (
    <TouchableOpacity
      style={styles.filterButton}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <LinearGradient
        colors={isSelected ? colors : ["#ffffff15", "#ffffff10"]}
        style={styles.filterButtonGradient}
      >
        <Text
          style={[
            styles.filterButtonText,
            { color: isSelected ? "#fff" : "#ffffff80" },
          ]}
        >
          {title}
        </Text>
      </LinearGradient>
    </TouchableOpacity>
  );

  const ResourceCard = ({ resource }: { resource: EducationalResource }) => (
    <TouchableOpacity
      style={styles.resourceCard}
      onPress={() => openUrl(resource.url, resource.title)}
      activeOpacity={0.9}
    >
      <LinearGradient
        colors={[
          `${difficultyColors[resource.difficulty][0]}15`,
          `${difficultyColors[resource.difficulty][1]}15`,
        ]}
        style={styles.resourceCardBackground}
      >
        <View style={styles.resourceCardContent}>
          {/* Header */}
          <View style={styles.resourceCardHeader}>
            <LinearGradient
              colors={difficultyColors[resource.difficulty]} // TypeScript now knows this is [string, string]
              style={styles.resourceIconContainer}
            >
              <Ionicons
                name={categoryIcons[resource.category] as any}
                size={20}
                color="#fff"
              />
            </LinearGradient>

            <View style={styles.resourceBadges}>
              <View
                style={[
                  styles.difficultyBadge,
                  {
                    backgroundColor:
                      difficultyColors[resource.difficulty][0] + "30",
                  },
                ]}
              >
                <Text
                  style={[
                    styles.badgeText,
                    { color: difficultyColors[resource.difficulty][0] },
                  ]}
                >
                  {resource.difficulty.toUpperCase()}
                </Text>
              </View>
              <View style={styles.typeBadge}>
                <Ionicons
                  name={typeIcons[resource.type] as any}
                  size={12}
                  color="#ffffff80"
                />
                <Text style={styles.typeText}>{resource.type}</Text>
              </View>
            </View>
          </View>

          {/* Content */}
          <Text style={styles.resourceTitle}>{resource.title}</Text>
          <Text style={styles.resourceDescription}>{resource.description}</Text>

          {/* Footer */}
          <View style={styles.resourceCardFooter}>
            {resource.duration && (
              <View style={styles.durationContainer}>
                <Ionicons name="time-outline" size={14} color="#ffffff60" />
                <Text style={styles.durationText}>{resource.duration}</Text>
              </View>
            )}
            <Ionicons name="open-outline" size={16} color="#ffffff60" />
          </View>
        </View>
      </LinearGradient>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <StatusBar
        barStyle="light-content"
        translucent
        backgroundColor="transparent"
      />
      <LinearGradient
        colors={["#1a1a2e", "#16213e", "#0f3460"]}
        style={styles.backgroundGradient}
      >
        {/* Floating Orbs */}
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
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Ionicons name="arrow-back" size={24} color="#fff" />
            </TouchableOpacity>
            <View style={styles.headerContent}>
              <LinearGradient
                colors={["#43e97b", "#38f9d7"]}
                style={styles.logoGradient}
              >
                <Ionicons name="school-outline" size={32} color="#fff" />
              </LinearGradient>
              <Text style={styles.title}>Educational Modules</Text>
              <Text style={styles.subtitle}>
                Structured learning paths for kolam art and mathematics
              </Text>
            </View>
          </Animated.View>

          {/* Filters */}
          <Animated.View
            style={[
              styles.filtersContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.filterSectionTitle}>Difficulty Level</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterScrollView}
            >
              <FilterButton
                title="All"
                value="all"
                isSelected={selectedDifficulty === "all"}
                onPress={() => setSelectedDifficulty("all")}
                colors={["#667eea", "#764ba2"]}
              />
              <FilterButton
                title="Beginner"
                value="beginner"
                isSelected={selectedDifficulty === "beginner"}
                onPress={() => setSelectedDifficulty("beginner")}
                colors={difficultyColors.beginner}
              />
              <FilterButton
                title="Intermediate"
                value="intermediate"
                isSelected={selectedDifficulty === "intermediate"}
                onPress={() => setSelectedDifficulty("intermediate")}
                colors={difficultyColors.intermediate}
              />
              <FilterButton
                title="Advanced"
                value="advanced"
                isSelected={selectedDifficulty === "advanced"}
                onPress={() => setSelectedDifficulty("advanced")}
                colors={difficultyColors.advanced as [string, string]}
              />
            </ScrollView>

            <Text style={styles.filterSectionTitle}>Category</Text>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.filterScrollView}
            >
              <FilterButton
                title="All"
                value="all"
                isSelected={selectedCategory === "all"}
                onPress={() => setSelectedCategory("all")}
                colors={["#667eea", "#764ba2"]}
              />
              <FilterButton
                title="Mathematics"
                value="math"
                isSelected={selectedCategory === "math"}
                onPress={() => setSelectedCategory("math")}
                colors={["#667eea", "#764ba2"]}
              />
              <FilterButton
                title="Culture"
                value="culture"
                isSelected={selectedCategory === "culture"}
                onPress={() => setSelectedCategory("culture")}
                colors={["#f093fb", "#f5576c"]}
              />
              <FilterButton
                title="Tutorials"
                value="tutorial"
                isSelected={selectedCategory === "tutorial"}
                onPress={() => setSelectedCategory("tutorial")}
                colors={["#43e97b", "#38f9d7"]}
              />
            </ScrollView>
          </Animated.View>

          {/* Resources Grid */}
          <Animated.View
            style={[
              styles.resourcesContainer,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <Text style={styles.sectionTitle}>
              Learning Resources ({filteredResources.length})
            </Text>
            {filteredResources.map((resource, index) => (
              <ResourceCard key={index} resource={resource} />
            ))}
          </Animated.View>

          {/* Footer Info */}
          <Animated.View
            style={[
              styles.footerInfo,
              {
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              },
            ]}
          >
            <LinearGradient
              colors={["#ffffff08", "#ffffff05"]}
              style={styles.infoCard}
            >
              <Ionicons
                name="information-circle-outline"
                size={24}
                color="#667eea"
              />
              <Text style={styles.infoText}>
                These resources link to external websites and videos. Some
                content may require internet access and may be subject to
                availability.
              </Text>
            </LinearGradient>
          </Animated.View>
        </ScrollView>
      </LinearGradient>
    </View>
  );
}

// (Keep all your styles here as in your original code)

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1a1a2e",
  },
  backgroundGradient: {
    flex: 1,
    position: "relative",
  },

  // Floating orbs
  orb1: {
    position: "absolute",
    width: 180,
    height: 180,
    borderRadius: 90,
    backgroundColor: "#43e97b20",
    top: -40,
    right: -60,
    zIndex: 0,
  },
  orb2: {
    position: "absolute",
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#667eea15",
    bottom: 120,
    left: -60,
    zIndex: 0,
  },
  orb3: {
    position: "absolute",
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: "#f093fb10",
    top: height * 0.5,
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
  backButton: {
    marginBottom: 20,
    padding: 8,
  },
  headerContent: {
    alignItems: "center",
  },
  logoGradient: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    ...Platform.select({
      ios: {
        shadowColor: "#43e97b",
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
    fontSize: 28,
    fontWeight: "800",
    color: "#fff",
    marginBottom: 8,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#ffffff70",
    textAlign: "center",
    marginHorizontal: 20,
    lineHeight: 24,
  },

  filtersContainer: {
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  filterSectionTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 12,
    marginTop: 16,
  },
  filterScrollView: {
    marginBottom: 8,
  },
  filterButton: {
    marginRight: 12,
    borderRadius: 20,
    overflow: "hidden",
  },
  filterButtonGradient: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ffffff10",
  },
  filterButtonText: {
    fontSize: 14,
    fontWeight: "600",
  },

  resourcesContainer: {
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
  resourceCard: {
    marginBottom: 16,
    borderRadius: 20,
    overflow: "hidden",
  },
  resourceCardBackground: {
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ffffff10",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  resourceCardContent: {
    padding: 20,
  },
  resourceCardHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },
  resourceIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  resourceBadges: {
    alignItems: "flex-end",
    gap: 6,
  },
  difficultyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: "700",
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  typeText: {
    fontSize: 12,
    color: "#ffffff60",
    textTransform: "capitalize",
  },
  resourceTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    lineHeight: 24,
  },
  resourceDescription: {
    color: "#ffffff80",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  resourceCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  durationContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  durationText: {
    color: "#ffffff60",
    fontSize: 12,
  },

  footerInfo: {
    paddingHorizontal: 24,
  },
  infoCard: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#ffffff10",
    alignItems: "flex-start",
    gap: 12,
  },
  infoText: {
    flex: 1,
    color: "#ffffff80",
    fontSize: 14,
    lineHeight: 20,
  },
});
