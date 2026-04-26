import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useEffect, useState } from "react";
import {
    ActivityIndicator,
    SafeAreaView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import {
    BorderRadius,
    Colors,
    Shadows,
    Spacing,
    Typography,
} from "../constants/theme";

const MotivationScreen = () => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchQuote = async () => {
    setLoading(true);
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    try {
      const response = await fetch(
        "https://api.quotable.io/random?tags=motivation|inspirational",
      );
      const data = await response.json();
      if (data && data.content) {
        setQuote({ text: data.content, author: data.author });
      } else {
        throw new Error("No quote");
      }
    } catch (_error) {
      setQuote({
        text: "The only bad workout is the one that didn't happen.",
        author: "Unknown",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.quoteCard}>
        <Ionicons
          name="sparkles"
          size={32}
          color="#FF8C42"
          style={styles.sparkIcon}
        />
        <Text style={styles.quoteTitle}>Daily Motivation</Text>
        {loading ? (
          <ActivityIndicator
            size="large"
            color="#5E9B9E"
            style={{ marginVertical: 40 }}
          />
        ) : (
          quote && (
            <>
              <Text style={styles.quoteText}>“{quote.text}”</Text>
              <Text style={styles.quoteAuthor}>— {quote.author}</Text>
            </>
          )
        )}
        <TouchableOpacity
          style={styles.refreshButton}
          onPress={fetchQuote}
          activeOpacity={0.7}
        >
          <Ionicons name="refresh-circle-outline" size={24} color="#fff" />
          <Text style={styles.refreshButtonText}>New Quote</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    justifyContent: "center",
    alignItems: "center",
    padding: Spacing.lg,
  },
  quoteCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xxl,
    padding: Spacing.xxl,
    alignItems: "center",
    ...Shadows.heavy,
    width: "100%",
  },
  sparkIcon: { marginBottom: Spacing.md },
  quoteTitle: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xl,
  },
  quoteText: {
    fontSize: Typography.size.lg,
    fontStyle: "italic",
    textAlign: "center",
    color: Colors.textPrimary,
    lineHeight: Typography.lineHeight.relaxed * Typography.size.lg,
    marginBottom: Spacing.lg,
  },
  quoteAuthor: {
    fontSize: Typography.size.md,
    color: Colors.primary,
    fontWeight: Typography.weight.semibold,
    marginBottom: Spacing.xxl,
  },
  refreshButton: {
    flexDirection: "row",
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.xl,
    alignItems: "center",
    gap: Spacing.sm,
    ...Shadows.medium,
  },
  refreshButtonText: {
    color: Colors.surface,
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
  },
});

export default MotivationScreen;

MotivationScreen.screenOptions = {
  title: "Daily Motivation",
  headerBackTitle: "Back",
};
