import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  Animated,
  Dimensions,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const feedPosts = [
  {
    id: 1,
    author: "Priya Sharma",
    avatar: "👩‍🎨",
    time: "2 hours ago",
    title: "Geometric Lotus Pattern",
    description:
      "My attempt at creating a mathematical lotus kolam with perfect symmetry",
    likes: 124,
    comments: 23,
    shares: 12,
    gradient: ["#667eea", "#764ba2"],
  },
  {
    id: 2,
    author: "Rajesh Kumar",
    avatar: "👨‍🏫",
    time: "4 hours ago",
    title: "Traditional Tamil Kolam",
    description:
      "Recreating my grandmother's festival kolam design with modern techniques",
    likes: 89,
    comments: 15,
    shares: 8,
    gradient: ["#f093fb", "#f5576c"],
  },
  {
    id: 3,
    author: "Meera Nair",
    avatar: "👩‍💼",
    time: "6 hours ago",
    title: "Fractal Flower Design",
    description:
      "Exploring the mathematical beauty of fractals in traditional kolam art",
    likes: 156,
    comments: 31,
    shares: 18,
    gradient: ["#43e97b", "#38f9d7"],
  },
  {
    id: 4,
    author: "Arjun Patel",
    avatar: "👨‍🎓",
    time: "1 day ago",
    title: "Festival Special Kolam",
    description:
      "Created this intricate pattern for Diwali celebrations at our community center",
    likes: 203,
    comments: 45,
    shares: 27,
    gradient: ["#fa709a", "#fee140"],
  },
] as const;

const categories = [
  { title: "All", icon: "grid-outline", active: true },
  { title: "Mathematical", icon: "calculator-outline", active: false },
  { title: "Traditional", icon: "library-outline", active: false },
  { title: "Festival", icon: "star-outline", active: false },
  { title: "Modern", icon: "brush-outline", active: false },
] as const;

export default function CommunityFeed() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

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
        <View style={styles.orb1} />
        <View style={styles.orb2} />

        {/* Header */}
        <Animated.View
          style={[
            styles.header,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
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
              colors={["#4facfe", "#00f2fe"]}
              style={styles.headerIcon}
            >
              <Ionicons name="people-outline" size={24} color="#fff" />
            </LinearGradient>
            <Text style={styles.headerTitle}>Community Feed</Text>
            <Text style={styles.headerSubtitle}>Discover amazing designs</Text>
          </View>
          <TouchableOpacity style={styles.searchButton}>
            <Ionicons name="search" size={24} color="#fff" />
          </TouchableOpacity>
        </Animated.View>

        {/* Categories */}
        <Animated.View
          style={[
            styles.categoriesContainer,
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map((category, index) => (
              <TouchableOpacity key={index} style={styles.categoryCard}>
                <LinearGradient
                  colors={
                    category.active
                      ? ["#4facfe", "#00f2fe"]
                      : ["#ffffff15", "#ffffff10"]
                  }
                  style={styles.categoryGradient}
                >
                  <Ionicons
                    name={category.icon}
                    size={18}
                    color={category.active ? "#fff" : "#ffffff70"}
                  />
                  <Text
                    style={[
                      styles.categoryText,
                      { color: category.active ? "#fff" : "#ffffff70" },
                    ]}
                  >
                    {category.title}
                  </Text>
                </LinearGradient>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </Animated.View>

        {/* Feed */}
        <ScrollView
          style={styles.feedContainer}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.feedContent}
        >
          {feedPosts.map((post, index) => (
            <Animated.View
              key={post.id}
              style={[
                styles.postCard,
                {
                  opacity: fadeAnim,
                  transform: [{ translateY: slideAnim }],
                },
              ]}
            >
              <LinearGradient
                colors={["#ffffff08", "#ffffff05"]}
                style={styles.postGradient}
              >
                {/* Post Header */}
                <View style={styles.postHeader}>
                  <View style={styles.authorInfo}>
                    <View style={styles.avatarContainer}>
                      <Text style={styles.avatar}>{post.avatar}</Text>
                    </View>
                    <View style={styles.authorDetails}>
                      <Text style={styles.authorName}>{post.author}</Text>
                      <Text style={styles.postTime}>{post.time}</Text>
                    </View>
                  </View>
                  <TouchableOpacity style={styles.menuButton}>
                    <Ionicons
                      name="ellipsis-vertical"
                      size={20}
                      color="#ffffff60"
                    />
                  </TouchableOpacity>
                </View>

                {/* Post Content */}
                <View style={styles.postContent}>
                  <Text style={styles.postTitle}>{post.title}</Text>
                  <Text style={styles.postDescription}>{post.description}</Text>

                  {/* Kolam Placeholder */}
                  <LinearGradient
                    colors={[`${post.gradient[0]}20`, `${post.gradient[1]}20`]}
                    style={styles.kolamPlaceholder}
                  >
                    <LinearGradient
                      colors={post.gradient}
                      style={styles.kolamIcon}
                    >
                      <Ionicons name="flower-outline" size={32} color="#fff" />
                    </LinearGradient>
                    <Text style={styles.kolamText}>Kolam Design</Text>
                  </LinearGradient>
                </View>

                {/* Post Actions */}
                <View style={styles.postActions}>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons
                      name="heart-outline"
                      size={20}
                      color="#ffffff70"
                    />
                    <Text style={styles.actionText}>{post.likes}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons
                      name="chatbubble-outline"
                      size={20}
                      color="#ffffff70"
                    />
                    <Text style={styles.actionText}>{post.comments}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.actionButton}>
                    <Ionicons
                      name="share-outline"
                      size={20}
                      color="#ffffff70"
                    />
                    <Text style={styles.actionText}>{post.shares}</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.bookmarkButton}>
                    <Ionicons
                      name="bookmark-outline"
                      size={20}
                      color="#ffffff70"
                    />
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </Animated.View>
          ))}
        </ScrollView>

        {/* Floating Action Button */}
        <Animated.View
          style={[
            styles.fabContainer,
            { opacity: fadeAnim, transform: [{ scale: fadeAnim }] },
          ]}
        >
          <TouchableOpacity
            style={styles.fab}
            onPress={() => router.push("/create" as any)}
          >
            <LinearGradient
              colors={["#4facfe", "#00f2fe"]}
              style={styles.fabGradient}
            >
              <Ionicons name="add" size={24} color="#fff" />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e" },
  backgroundGradient: { flex: 1, position: "relative" },

  orb1: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#4facfe20",
    top: -25,
    right: -25,
    zIndex: 0,
  },
  orb2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#00f2fe15",
    bottom: 200,
    left: -30,
    zIndex: 0,
  },

  header: {
    paddingTop: Platform.OS === "ios" ? 60 : 50,
    paddingHorizontal: 24,
    paddingBottom: 20,
    flexDirection: "row",
    alignItems: "center",
    zIndex: 1,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ffffff15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 16,
  },
  headerContent: { flex: 1, alignItems: "center" },
  headerIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#fff",
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#ffffff70",
    fontWeight: "400",
  },
  searchButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ffffff15",
    alignItems: "center",
    justifyContent: "center",
  },

  categoriesContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
    zIndex: 1,
  },
  categoryCard: {
    marginRight: 12,
    borderRadius: 20,
    overflow: "hidden",
  },
  categoryGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: "#ffffff10",
    borderRadius: 20,
  },
  categoryText: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },

  feedContainer: {
    flex: 1,
    zIndex: 1,
  },
  feedContent: {
    paddingHorizontal: 24,
    paddingBottom: 100,
  },
  postCard: {
    marginBottom: 20,
    borderRadius: 24,
    overflow: "hidden",
  },
  postGradient: {
    borderWidth: 1,
    borderColor: "#ffffff10",
    borderRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  postHeader: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 20,
    paddingBottom: 16,
  },
  authorInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatarContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#ffffff15",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  avatar: {
    fontSize: 20,
  },
  authorDetails: {},
  authorName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  postTime: {
    color: "#ffffff60",
    fontSize: 12,
    fontWeight: "400",
  },
  menuButton: {
    padding: 4,
  },
  postContent: {
    paddingHorizontal: 20,
    paddingBottom: 16,
  },
  postTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 8,
  },
  postDescription: {
    color: "#ffffff80",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  kolamPlaceholder: {
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 120,
  },
  kolamIcon: {
    width: 64,
    height: 64,
    borderRadius: 32,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 12,
  },
  kolamText: {
    color: "#ffffff70",
    fontSize: 14,
    fontWeight: "500",
  },
  postActions: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: "#ffffff10",
  },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: 24,
  },
  actionText: {
    color: "#ffffff70",
    fontSize: 14,
    fontWeight: "500",
    marginLeft: 6,
  },
  bookmarkButton: {
    marginLeft: "auto",
  },
  fabContainer: {
    position: "absolute",
    bottom: 30,
    right: 24,
    zIndex: 2,
  },
  fab: {
    borderRadius: 28,
    overflow: "hidden",
    ...Platform.select({
      ios: {
        shadowColor: "#4facfe",
        shadowOffset: { width: 0, height: 8 },
        shadowOpacity: 0.3,
        shadowRadius: 16,
      },
      android: {
        elevation: 12,
      },
    }),
  },
  fabGradient: {
    width: 56,
    height: 56,
    alignItems: "center",
    justifyContent: "center",
  },
});
