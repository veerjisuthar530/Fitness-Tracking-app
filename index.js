import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Animated,
    FlatList,
    Image,
    Modal,
    Platform,
    RefreshControl,
    SafeAreaView,
    StatusBar,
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

const HomeScreen = () => {
  const router = useRouter();
  const { exercises, completedStatus, toggleCompleted, loading } =
    useExercises();
  const [refreshing, setRefreshing] = React.useState(false);
  const [quoteModalVisible, setQuoteModalVisible] = useState(false);
  const [quoteText, setQuoteText] = useState("");
  const [quoteAuthor, setQuoteAuthor] = useState("");
  const scaleValues = useRef([]).current;

  useEffect(() => {
    if (!quoteModalVisible) return;
    const timer = setTimeout(() => {
      setQuoteModalVisible(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, [quoteModalVisible]);

  const getScaleValue = (index) => {
    if (!scaleValues[index]) {
      scaleValues[index] = new Animated.Value(1);
    }
    return scaleValues[index];
  };

  const completedCount = Object.values(completedStatus).filter(
    (v) => v === true,
  ).length;
  const totalExercises = exercises.length;
  const progressPercentage =
    totalExercises > 0
      ? Math.round((completedCount / totalExercises) * 100)
      : 0;

  const onRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  }, []);

  const showMotivationQuote = (exerciseName) => {
    const { text, author } = getMotivationQuote(exerciseName);
    setQuoteText(text);
    setQuoteAuthor(author);
    setQuoteModalVisible(true);
  };

  const handleToggle = (id, index, wasCompleted, exerciseName) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    const animatedValue = getScaleValue(index);
    Animated.sequence([
      Animated.timing(animatedValue, {
        toValue: 0.9,
        duration: 80,
        useNativeDriver: true,
      }),
      Animated.timing(animatedValue, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
      }),
    ]).start();
    toggleCompleted(id);
    if (!wasCompleted) {
      showMotivationQuote(exerciseName);
    }
  };

  const renderItem = ({ item, index }) => {
    const isCompleted = completedStatus[item.id] || false;
    return (
      <Animated.View style={{ transform: [{ scale: getScaleValue(index) }] }}>
        <TouchableOpacity
          style={styles.exerciseCard}
          onPress={() =>
            router.push({
              pathname: "/exercise-detail",
              params: { exercise: JSON.stringify(item) },
            })
          }
          activeOpacity={0.85}
        >
          <Image source={{ uri: item.imageUrl }} style={styles.itemImage} />
          <View style={styles.itemTextContainer}>
            <Text
              style={[styles.itemName, isCompleted && styles.completedText]}
            >
              {item.name}
            </Text>
            <Text style={styles.itemDescription} numberOfLines={2}>
              {item.description}
            </Text>
            {isCompleted && (
              <View style={styles.completedBadge}>
                <Ionicons
                  name="checkmark-circle"
                  size={12}
                  color={Colors.completedText}
                />
                <Text style={styles.completedBadgeText}>Completed</Text>
              </View>
            )}
          </View>
          <TouchableOpacity
            style={styles.checkButton}
            onPress={() => handleToggle(item.id, index, isCompleted, item.name)}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Ionicons
              name={isCompleted ? "checkmark-circle" : "ellipse-outline"}
              size={28}
              color={isCompleted ? Colors.primary : Colors.border}
            />
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading your workouts...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <Text style={styles.headerTitle}>Fitness Tracker</Text>
          <TouchableOpacity
            style={styles.addButton}
            onPress={() => router.push("/add-exercise")}
          >
            <Ionicons name="add" size={24} color={Colors.surface} />
          </TouchableOpacity>
        </View>

        <View style={styles.progressContainer}>
          <View style={styles.progressStats}>
            <Ionicons name="barbell-outline" size={18} color={Colors.primary} />
            <Text style={styles.progressText}>{totalExercises} exercises</Text>
          </View>
          <View style={styles.progressStats}>
            <Ionicons
              name="checkmark-done-circle-outline"
              size={18}
              color={Colors.secondary}
            />
            <Text style={styles.progressText}>{completedCount} completed</Text>
          </View>
        </View>

        {totalExercises > 0 && (
          <View style={styles.progressBarContainer}>
            <View style={styles.progressBar}>
              <View
                style={[
                  styles.progressFill,
                  { width: `${progressPercentage}%` },
                ]}
              />
            </View>
            <Text style={styles.progressPercentage}>{progressPercentage}%</Text>
          </View>
        )}
      </View>

      {exercises.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIconContainer}>
            <Ionicons
              name="fitness-outline"
              size={80}
              color={Colors.textMuted}
            />
          </View>
          <Text style={styles.emptyText}>No exercises yet</Text>
          <Text style={styles.emptySubText}>
            Create your first workout to get started on your fitness journey!
          </Text>
          <TouchableOpacity
            style={styles.emptyActionButton}
            onPress={() => router.push("/add-exercise")}
          >
            <Ionicons name="add-circle" size={20} color={Colors.surface} />
            <Text style={styles.emptyActionText}>Add Exercise</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={exercises}
          renderItem={renderItem}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContent}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={Colors.primary}
            />
          }
        />
      )}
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
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  centered: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    fontWeight: Typography.weight.medium,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingTop:
      Platform.OS === "ios"
        ? Spacing.sm
        : (StatusBar.currentHeight || 0) + Spacing.sm,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.background,
  },
  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  headerTitle: {
    fontSize: Typography.size.xxxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    letterSpacing: -0.5,
  },
  addButton: {
    width: 44,
    height: 44,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.primary,
    justifyContent: "center",
    alignItems: "center",
    ...Shadows.medium,
  },
  progressContainer: {
    flexDirection: "row",
    marginBottom: Spacing.md,
    gap: Spacing.lg,
  },
  progressStats: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.xl,
    ...Shadows.light,
  },
  progressText: {
    marginLeft: Spacing.sm,
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.medium,
    color: Colors.textSecondary,
  },
  progressBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.md,
  },
  progressBar: {
    flex: 1,
    height: 8,
    backgroundColor: Colors.surfaceSecondary,
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.sm,
  },
  progressPercentage: {
    fontSize: Typography.size.sm,
    fontWeight: Typography.weight.semibold,
    color: Colors.primary,
    minWidth: 35,
  },
  listContent: { paddingHorizontal: Spacing.lg, paddingBottom: Spacing.xl },
  exerciseCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    marginBottom: Spacing.md,
    padding: Spacing.lg,
    ...Shadows.medium,
  },
  itemImage: {
    width: 64,
    height: 64,
    borderRadius: BorderRadius.lg,
    marginRight: Spacing.lg,
    backgroundColor: Colors.surfaceSecondary,
  },
  itemTextContainer: { flex: 1 },
  itemName: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  itemDescription: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: Typography.lineHeight.normal * Typography.size.sm,
    marginBottom: Spacing.sm,
  },
  completedText: {
    textDecorationLine: "line-through",
    color: Colors.textMuted,
  },
  completedBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.completed,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.md,
    alignSelf: "flex-start",
    gap: Spacing.xs,
  },
  completedBadgeText: {
    fontSize: Typography.size.xs,
    fontWeight: Typography.weight.semibold,
    color: Colors.completedText,
  },
  checkButton: { padding: Spacing.sm },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  emptyIconContainer: {
    marginBottom: Spacing.lg,
    padding: Spacing.xl,
    borderRadius: BorderRadius.xxl,
    backgroundColor: Colors.surface,
    ...Shadows.light,
  },
  emptyText: {
    fontSize: Typography.size.xl,
    fontWeight: Typography.weight.semibold,
    color: Colors.textSecondary,
    marginBottom: Spacing.sm,
    textAlign: "center",
  },
  emptySubText: {
    fontSize: Typography.size.md,
    color: Colors.textTertiary,
    marginBottom: Spacing.xl,
    textAlign: "center",
    lineHeight: Typography.lineHeight.relaxed * Typography.size.md,
  },
  emptyActionButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.xl,
    gap: Spacing.sm,
    ...Shadows.medium,
  },
  emptyActionText: {
    color: Colors.surface,
    fontSize: Typography.size.md,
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

export default HomeScreen;

HomeScreen.screenOptions = {
  headerShown: false,
};
