import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

const { width, height } = Dimensions.get("window");

const cultureTopics = [
  { title: "Tamil Traditions", icon: "library-outline", color: "#f093fb" },
  { title: "Festival Stories", icon: "star-outline", color: "#43e97b" },
  { title: "Regional Variations", icon: "globe-outline", color: "#667eea" },
  { title: "Historical Origins", icon: "time-outline", color: "#fa709a" },
] as const;

const quickQuestions = [
  "What is the cultural significance of kolams?",
  "How do kolams relate to Tamil festivals?",
  "Tell me about the history of kolam art",
  "What do different kolam patterns symbolize?",
] as const;

export default function CultureChatbot() {
  const router = useRouter();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const [message, setMessage] = useState("");
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Vanakkam! I'm here to share the rich cultural heritage of kolams. What would you like to learn about?",
      isBot: true,
    },
  ]);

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

  const sendMessage = () => {
    if (message.trim()) {
      setMessages((prev) => [
        ...prev,
        { id: Date.now(), text: message, isBot: false },
      ]);
      setTimeout(() => {
        setMessages((prev) => [
          ...prev,
          {
            id: Date.now(),
            text: "What a wonderful question about our cultural heritage! Kolams have been passed down through generations...",
            isBot: true,
          },
        ]);
      }, 1000);
      setMessage("");
    }
  };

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

        <KeyboardAvoidingView
          style={styles.keyboardContainer}
          behavior={Platform.OS === "ios" ? "padding" : "height"}
        >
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
                colors={["#f093fb", "#f5576c"]}
                style={styles.headerIcon}
              >
                <Ionicons name="library-outline" size={24} color="#fff" />
              </LinearGradient>
              <Text style={styles.headerTitle}>Culture Chatbot</Text>
              <Text style={styles.headerSubtitle}>
                Learn traditions & stories
              </Text>
            </View>
          </Animated.View>

          {/* Topics */}
          <Animated.View
            style={[
              styles.topicsContainer,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}
          >
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {cultureTopics.map((topic, index) => (
                <TouchableOpacity key={index} style={styles.topicCard}>
                  <LinearGradient
                    colors={[`${topic.color}20`, `${topic.color}10`]}
                    style={styles.topicGradient}
                  >
                    <View
                      style={[
                        styles.topicIcon,
                        { backgroundColor: `${topic.color}30` },
                      ]}
                    >
                      <Ionicons
                        name={topic.icon}
                        size={20}
                        color={topic.color}
                      />
                    </View>
                    <Text style={styles.topicText}>{topic.title}</Text>
                  </LinearGradient>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </Animated.View>

          {/* Chat Messages */}
          <Animated.View
            style={[
              styles.chatContainer,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}
          >
            <ScrollView
              style={styles.messagesContainer}
              showsVerticalScrollIndicator={false}
            >
              {messages.map((msg) => (
                <View
                  key={msg.id}
                  style={[
                    styles.messageContainer,
                    msg.isBot
                      ? styles.botMessageContainer
                      : styles.userMessageContainer,
                  ]}
                >
                  {msg.isBot && (
                    <LinearGradient
                      colors={["#f093fb", "#f5576c"]}
                      style={styles.botAvatar}
                    >
                      <Ionicons name="library" size={16} color="#fff" />
                    </LinearGradient>
                  )}
                  <View
                    style={[
                      styles.messageBubble,
                      msg.isBot ? styles.botMessage : styles.userMessage,
                    ]}
                  >
                    <Text
                      style={[
                        styles.messageText,
                        msg.isBot
                          ? styles.botMessageText
                          : styles.userMessageText,
                      ]}
                    >
                      {msg.text}
                    </Text>
                  </View>
                </View>
              ))}
            </ScrollView>

            {/* Quick Questions */}
            <View style={styles.quickQuestionsContainer}>
              <Text style={styles.quickQuestionsTitle}>Cultural Topics</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {quickQuestions.map((question, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.quickQuestionCard}
                    onPress={() => setMessage(question)}
                  >
                    <LinearGradient
                      colors={["#ffffff15", "#ffffff10"]}
                      style={styles.quickQuestionGradient}
                    >
                      <Text style={styles.quickQuestionText}>{question}</Text>
                    </LinearGradient>
                  </TouchableOpacity>
                ))}
              </ScrollView>
            </View>
          </Animated.View>

          {/* Input */}
          <Animated.View
            style={[
              styles.inputContainer,
              { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
            ]}
          >
            <LinearGradient
              colors={["#ffffff15", "#ffffff10"]}
              style={styles.inputGradient}
            >
              <TextInput
                style={styles.textInput}
                value={message}
                onChangeText={setMessage}
                placeholder="Ask about kolam culture..."
                placeholderTextColor="#ffffff60"
                multiline
              />
              <TouchableOpacity style={styles.sendButton} onPress={sendMessage}>
                <LinearGradient
                  colors={["#f093fb", "#f5576c"]}
                  style={styles.sendButtonGradient}
                >
                  <Ionicons name="send" size={20} color="#fff" />
                </LinearGradient>
              </TouchableOpacity>
            </LinearGradient>
          </Animated.View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#1a1a2e" },
  backgroundGradient: { flex: 1, position: "relative" },
  keyboardContainer: { flex: 1 },

  orb1: {
    position: "absolute",
    width: 150,
    height: 150,
    borderRadius: 75,
    backgroundColor: "#f093fb20",
    top: -25,
    right: -25,
    zIndex: 0,
  },
  orb2: {
    position: "absolute",
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: "#43e97b15",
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

  topicsContainer: {
    paddingHorizontal: 24,
    marginBottom: 20,
    zIndex: 1,
  },
  topicCard: {
    marginRight: 12,
    borderRadius: 16,
    overflow: "hidden",
  },
  topicGradient: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ffffff10",
    borderRadius: 16,
  },
  topicIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },
  topicText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "600",
    textAlign: "center",
  },

  chatContainer: {
    flex: 1,
    paddingHorizontal: 24,
    zIndex: 1,
  },
  messagesContainer: {
    flex: 1,
    marginBottom: 16,
  },
  messageContainer: {
    flexDirection: "row",
    marginBottom: 12,
    alignItems: "flex-end",
  },
  botMessageContainer: {
    justifyContent: "flex-start",
  },
  userMessageContainer: {
    justifyContent: "flex-end",
  },
  botAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 8,
  },
  messageBubble: {
    maxWidth: "75%",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  botMessage: {
    backgroundColor: "#ffffff15",
    borderBottomLeftRadius: 8,
  },
  userMessage: {
    backgroundColor: "#f093fb",
    borderBottomRightRadius: 8,
  },
  messageText: {
    fontSize: 16,
    lineHeight: 22,
  },
  botMessageText: {
    color: "#fff",
  },
  userMessageText: {
    color: "#fff",
  },

  quickQuestionsContainer: {
    marginBottom: 16,
  },
  quickQuestionsTitle: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  quickQuestionCard: {
    marginRight: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  quickQuestionGradient: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#ffffff10",
    borderRadius: 12,
  },
  quickQuestionText: {
    color: "#ffffff90",
    fontSize: 12,
    fontWeight: "500",
  },

  inputContainer: {
    paddingHorizontal: 24,
    paddingBottom: Platform.OS === "ios" ? 34 : 20,
    zIndex: 1,
  },
  inputGradient: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: "#ffffff10",
  },
  textInput: {
    flex: 1,
    color: "#fff",
    fontSize: 16,
    maxHeight: 100,
    marginRight: 12,
  },
  sendButton: {
    borderRadius: 20,
    overflow: "hidden",
  },
  sendButtonGradient: {
    width: 40,
    height: 40,
    alignItems: "center",
    justifyContent: "center",
  },
});
