import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Image,
  Modal,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import {
  BorderRadius,
  Colors,
  Shadows,
  Spacing,
  Typography,
} from "../constants/theme";
import { useExercises } from "../context/ExerciseContext";
import { getMotivationQuote } from "./motivationQuotes";

const ExerciseDetailScreen = () => {
  const params = useLocalSearchParams();
  const exercise = JSON.parse(params.exercise);
  const { toggleCompleted, completedStatus } = useExercises();
  const isCompleted = completedStatus[exercise.id] || false;
  const [quoteModalVisible, setQuoteModalVisible] = useState(false);
  const [quoteText, setQuoteText] = useState("");
  const [quoteAuthor, setQuoteAuthor] = useState("");

  useEffect(() => {
    if (!quoteModalVisible) return;
    const timer = setTimeout(() => {
      setQuoteModalVisible(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [quoteModalVisible]);

  const showMotivationQuote = (exerciseName) => {
    const { text, author } = getMotivationQuote(exerciseName);
    setQuoteText(text);
    setQuoteAuthor(author);
    setQuoteModalVisible(true);
  };

  const handleToggle = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    toggleCompleted(exercise.id);
    if (!isCompleted) {
      showMotivationQuote(exercise.name);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.detailContainer}>
        <View style={styles.imageContainer}>
          <Image
            source={{ uri: exercise.imageUrl }}
            style={styles.detailImage}
          />
          <View style={styles.overlay}>
            <View style={styles.exerciseType}>
              <Ionicons name="fitness" size={16} color={Colors.primary} />
              <Text style={styles.exerciseTypeText}>Exercise</Text>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.detailName}>{exercise.name}</Text>
          <Text style={styles.detailDescription}>{exercise.description}</Text>

          <View style={styles.statsContainer}>
            <View style={styles.stat}>
              <Ionicons
                name="time-outline"
                size={20}
                color={Colors.textSecondary}
              />
              <Text style={styles.statText}>Duration</Text>
              <Text style={styles.statValue}>15-30 min</Text>
            </View>
            <View style={styles.stat}>
              <Ionicons
                name="flame-outline"
                size={20}
                color={Colors.secondary}
              />
              <Text style={styles.statText}>Calories</Text>
              <Text style={styles.statValue}>~100</Text>
            </View>
          </View>
        </View>

        <TouchableOpacity
          style={[styles.completeButton, isCompleted && styles.completedButton]}
          onPress={handleToggle}
          activeOpacity={0.8}
        >
          <Ionicons
            name={isCompleted ? "checkmark-circle" : "play-circle"}
            size={24}
            color={Colors.surface}
          />
          <Text style={styles.completeButtonText}>
            {isCompleted ? "Mark as Incomplete" : "Mark as Completed"}
          </Text>
        </TouchableOpacity>
        <Modal visible={quoteModalVisible} transparent animationType="fade">
          <TouchableWithoutFeedback onPress={() => {}}>
            <View style={styles.quoteModalOverlay}>
              <View style={styles.quoteModalContent}>
                <Text style={styles.quoteModalText}>“{quoteText}”</Text>
                <Text style={styles.quoteModalAuthor}>— {quoteAuthor}</Text>
              </View>
            </View>
          </TouchableWithoutFeedback>
        </Modal>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  detailContainer: { flexGrow: 1 },
  imageContainer: {
    position: "relative",
    marginBottom: Spacing.lg,
  },
  detailImage: {
    width: "100%",
    height: 280,
    backgroundColor: Colors.surfaceSecondary,
  },
  overlay: {
    position: "absolute",
    top: Spacing.lg,
    right: Spacing.lg,
  },
  exerciseType: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xl,
    gap: Spacing.xs,
    ...Shadows.medium,
  },
  exerciseTypeText: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.medium,
    color: Colors.textSecondary,
  },
  content: {
    padding: Spacing.lg,
    flex: 1,
  },
  detailName: {
    fontSize: Typography.size.xxxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  detailDescription: {
    fontSize: Typography.size.md,
    lineHeight: Typography.lineHeight.relaxed * Typography.size.md,
    color: Colors.textSecondary,
    marginBottom: Spacing.xl,
  },
  statsContainer: {
    flexDirection: "row",
    gap: Spacing.lg,
    marginBottom: Spacing.xxl,
  },
  stat: {
    flex: 1,
    alignItems: "center",
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderRadius: BorderRadius.lg,
    ...Shadows.light,
  },
  statText: {
    fontSize: Typography.size.sm,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
  },
  statValue: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginTop: Spacing.xs,
  },
  completeButton: {
    flexDirection: "row",
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.xl,
    alignItems: "center",
    justifyContent: "center",
    margin: Spacing.lg,
    gap: Spacing.sm,
    ...Shadows.medium,
  },
  completedButton: { backgroundColor: Colors.success },
  completeButtonText: {
    color: Colors.surface,
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
  },
  quoteModalOverlay: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.35)",
  },
  quoteModalContent: {
    backgroundColor: Colors.surface,
    padding: Spacing.xxl,
    borderRadius: BorderRadius.xl,
    width: "80%",
    alignItems: "center",
    ...Shadows.heavy,
  },
  quoteModalText: {
    color: Colors.textPrimary,
    fontSize: Typography.size.lg,
    fontStyle: "italic",
    textAlign: "center",
    marginBottom: Spacing.md,
  },
  quoteModalAuthor: {
    color: Colors.primary,
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    textAlign: "center",
  },
});

export default ExerciseDetailScreen;

ExerciseDetailScreen.screenOptions = ({ route }) => ({
  title: route.params?.exercise
    ? JSON.parse(route.params.exercise).name
    : "Exercise Details",
  headerBackTitle: "Back",
});
