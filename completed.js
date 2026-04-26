import { Ionicons } from "@expo/vector-icons";
import { useContext } from "react";
import { FlatList, SafeAreaView, Text, View } from "react-native";
import {
  BorderRadius,
  Colors,
  Shadows,
  Spacing,
  Typography,
} from "../constants/theme";
import { ExerciseContext } from "../context/ExerciseContext";

export default function CompletedScreen() {
  const { exercises, completedStatus } = useContext(ExerciseContext);
  const completed = exercises.filter((ex) => completedStatus[ex.id]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Ionicons name="trophy" size={32} color={Colors.secondary} />
        <Text style={styles.headerTitle}>Completed Workouts</Text>
        <Text style={styles.headerSubtitle}>
          {completed.length} of {exercises.length} exercises completed
        </Text>
      </View>

      {completed.length === 0 ? (
        <View style={styles.emptyContainer}>
          <View style={styles.emptyIcon}>
            <Ionicons
              name="checkmark-circle-outline"
              size={80}
              color={Colors.textMuted}
            />
          </View>
          <Text style={styles.emptyText}>No completed exercises yet</Text>
          <Text style={styles.emptySubText}>
            Complete some workouts to see them here!
          </Text>
        </View>
      ) : (
        <FlatList
          data={completed}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          renderItem={({ item }) => (
            <View style={styles.completedCard}>
              <Ionicons
                name="checkmark-circle"
                size={24}
                color={Colors.success}
              />
              <View style={styles.cardContent}>
                <Text style={styles.exerciseName}>{item.name}</Text>
                <Text style={styles.exerciseDescription} numberOfLines={2}>
                  {item.description}
                </Text>
              </View>
              <View style={styles.celebration}>
                <Ionicons name="sparkles" size={16} color={Colors.secondary} />
              </View>
            </View>
          )}
        />
      )}
    </SafeAreaView>
  );
}

CompletedScreen.screenOptions = {
  title: "Completed Workouts",
  headerBackTitle: "Back",
};

const styles = {
  container: { flex: 1, backgroundColor: Colors.background },
  header: {
    alignItems: "center",
    padding: Spacing.xl,
    backgroundColor: Colors.surface,
    margin: Spacing.lg,
    borderRadius: BorderRadius.xl,
    ...Shadows.medium,
  },
  headerTitle: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.sm,
  },
  headerSubtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    marginTop: Spacing.xs,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  emptyIcon: {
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
    textAlign: "center",
    lineHeight: Typography.lineHeight.relaxed * Typography.size.md,
  },
  listContainer: {
    padding: Spacing.lg,
  },
  completedCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.xl,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
    ...Shadows.medium,
  },
  cardContent: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  exerciseName: {
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.xs,
  },
  exerciseDescription: {
    fontSize: Typography.size.sm,
    color: Colors.textSecondary,
    lineHeight: Typography.lineHeight.normal * Typography.size.sm,
  },
  celebration: {
    padding: Spacing.sm,
  },
};
