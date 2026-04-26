// import { Ionicons } from "@expo/vector-icons";
// import * as Haptics from "expo-haptics";
// import { useRouter } from "expo-router";
// import { useState } from "react";
// import {
//     Alert,
//     SafeAreaView,
//     ScrollView,
//     StyleSheet,
//     Text,
//     TextInput,
//     TouchableOpacity,
//     View,
// } from "react-native";
// import {
//     BorderRadius,
//     Colors,
//     Shadows,
//     Spacing,
//     Typography,
// } from "../constants/theme";
// import { useExercises } from "../context/ExerciseContext";

// const AddExerciseScreen = () => {
//   const router = useRouter();
//   const { addExercise } = useExercises();
//   const [name, setName] = useState("");
//   const [description, setDescription] = useState("");
//   const [imageUrl, setImageUrl] = useState("");

//   const handleSubmit = () => {
//     if (!name.trim() || !description.trim() || !imageUrl.trim()) {
//       Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
//       Alert.alert("Error", "All fields are required");
//       return;
//     }
//     Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
//     addExercise({
//       name: name.trim(),
//       description: description.trim(),
//       imageUrl: imageUrl.trim(),
//     });
//     setName("");
//     setDescription("");
//     setImageUrl("");
//     router.push("/");
//   };

//   return (
//     <SafeAreaView style={styles.container}>
//       <ScrollView contentContainerStyle={styles.formContainer}>
//         <View style={styles.header}>
//           <Ionicons name="add-circle" size={48} color={Colors.primary} />
//           <Text style={styles.formTitle}>Create Custom Exercise</Text>
//           <Text style={styles.formSubtitle}>
//             Add a new workout to your fitness routine
//           </Text>
//         </View>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Exercise Name</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="e.g., Push-ups, Squats, Running"
//             value={name}
//             onChangeText={setName}
//             placeholderTextColor={Colors.textMuted}
//           />
//         </View>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Description</Text>
//           <TextInput
//             style={[styles.input, styles.textArea]}
//             placeholder="Describe how to perform this exercise..."
//             value={description}
//             onChangeText={setDescription}
//             multiline
//             numberOfLines={4}
//             placeholderTextColor={Colors.textMuted}
//           />
//         </View>

//         <View style={styles.inputGroup}>
//           <Text style={styles.inputLabel}>Image URL</Text>
//           <TextInput
//             style={styles.input}
//             placeholder="https://example.com/image.jpg"
//             value={imageUrl}
//             onChangeText={setImageUrl}
//             autoCapitalize="none"
//             placeholderTextColor={Colors.textMuted}
//           />
//         </View>

//         <TouchableOpacity
//           style={styles.submitButton}
//           onPress={handleSubmit}
//           activeOpacity={0.8}
//         >
//           <Ionicons name="checkmark-circle" size={20} color={Colors.surface} />
//           <Text style={styles.submitButtonText}>Add Exercise</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </SafeAreaView>
//   );
// };

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: Colors.background },
//   formContainer: { padding: Spacing.lg },
//   header: {
//     alignItems: "center",
//     marginBottom: Spacing.xxl,
//     paddingTop: Spacing.xl,
//   },
//   formTitle: {
//     fontSize: Typography.size.xxl,
//     fontWeight: Typography.weight.bold,
//     color: Colors.textPrimary,
//     marginTop: Spacing.md,
//     marginBottom: Spacing.xs,
//     textAlign: "center",
//   },
//   formSubtitle: {
//     fontSize: Typography.size.md,
//     color: Colors.textSecondary,
//     textAlign: "center",
//   },
//   inputGroup: {
//     marginBottom: Spacing.lg,
//   },
//   inputLabel: {
//     fontSize: Typography.size.md,
//     fontWeight: Typography.weight.semibold,
//     color: Colors.textPrimary,
//     marginBottom: Spacing.sm,
//   },
//   input: {
//     backgroundColor: Colors.surface,
//     borderRadius: BorderRadius.lg,
//     padding: Spacing.md,
//     fontSize: Typography.size.md,
//     color: Colors.textPrimary,
//     borderWidth: 1,
//     borderColor: Colors.border,
//     ...Shadows.light,
//   },
//   textArea: {
//     height: 100,
//     textAlignVertical: "top",
//     paddingTop: Spacing.md,
//   },
//   submitButton: {
//     flexDirection: "row",
//     backgroundColor: Colors.primary,
//     paddingVertical: Spacing.lg,
//     borderRadius: BorderRadius.xl,
//     alignItems: "center",
//     justifyContent: "center",
//     marginTop: Spacing.xl,
//     gap: Spacing.sm,
//     ...Shadows.medium,
//   },
//   submitButtonText: {
//     color: Colors.surface,
//     fontSize: Typography.size.lg,
//     fontWeight: Typography.weight.semibold,
//   },
// });

// export default AddExerciseScreen;

// AddExerciseScreen.screenOptions = {
//   title: "Add Exercise",
//   headerBackTitle: "Back",
// };
import { Ionicons } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";
import { useRouter } from "expo-router";
import { useState } from "react";
import {
    Alert,
    SafeAreaView,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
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
import { useExercises } from "../context/ExerciseContext";

const AddExerciseScreen = () => {
  const router = useRouter();
  const { addExercise, exerciseExists } = useExercises();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async () => {
    if (!name.trim() || !description.trim() || !imageUrl.trim()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error", "All fields are required");
      return;
    }

    if (exerciseExists(name)) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert(
        "Duplicate Exercise",
        `"${name}" is already in your exercise list. Please choose a different name or edit the existing exercise.`,
        [{ text: "OK" }]
      );
      return;
    }

    setIsSubmitting(true);
    try {
      const success = await addExercise({
        name: name.trim(),
        description: description.trim(),
        imageUrl: imageUrl.trim(),
      });

      if (success) {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        Alert.alert("Success", "Exercise added successfully!", [
          {
            text: "OK",
            onPress: () => {
              setName("");
              setDescription("");
              setImageUrl("");
              router.back();
            },
          },
        ]);
      }
    } catch (error) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert("Error", "Failed to add exercise. Please try again.");
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.formContainer}>
        <View style={styles.header}>
          <Ionicons name="add-circle" size={48} color={Colors.primary} />
          <Text style={styles.formTitle}>Create Custom Exercise</Text>
          <Text style={styles.formSubtitle}>
            Add a new workout to your fitness routine
          </Text>
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Exercise Name</Text>
          <TextInput
            style={styles.input}
            placeholder="e.g., Push-ups, Squats, Running"
            value={name}
            onChangeText={setName}
            placeholderTextColor={Colors.textMuted}
            editable={!isSubmitting}
          />
          {exerciseExists(name) && name.trim() !== "" && (
            <View style={styles.warningBox}>
              <Ionicons name="alert-circle" size={16} color="#FF6B6B" />
              <Text style={styles.warningText}>
                This exercise already exists
              </Text>
            </View>
          )}
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Description</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Describe how to perform this exercise..."
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={4}
            placeholderTextColor={Colors.textMuted}
            editable={!isSubmitting}
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Image URL</Text>
          <TextInput
            style={styles.input}
            placeholder="https://example.com/image.jpg"
            value={imageUrl}
            onChangeText={setImageUrl}
            autoCapitalize="none"
            placeholderTextColor={Colors.textMuted}
            editable={!isSubmitting}
          />
          <Text style={styles.helperText}>
            💡 Use Unsplash (unsplash.com) or similar for free images
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.submitButton,
            (isSubmitting || !name.trim() || exerciseExists(name.trim())) &&
              styles.submitButtonDisabled,
          ]}
          onPress={handleSubmit}
          activeOpacity={0.8}
          disabled={
            isSubmitting || !name.trim() || exerciseExists(name.trim())
          }
        >
          <Ionicons name="checkmark-circle" size={20} color={Colors.surface} />
          <Text style={styles.submitButtonText}>
            {isSubmitting ? "Adding..." : "Add Exercise"}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background },
  formContainer: { padding: Spacing.lg },
  header: {
    alignItems: "center",
    marginBottom: Spacing.xxl,
    paddingTop: Spacing.xl,
  },
  formTitle: {
    fontSize: Typography.size.xxl,
    fontWeight: Typography.weight.bold,
    color: Colors.textPrimary,
    marginTop: Spacing.md,
    marginBottom: Spacing.xs,
    textAlign: "center",
  },
  formSubtitle: {
    fontSize: Typography.size.md,
    color: Colors.textSecondary,
    textAlign: "center",
  },
  inputGroup: {
    marginBottom: Spacing.lg,
  },
  inputLabel: {
    fontSize: Typography.size.md,
    fontWeight: Typography.weight.semibold,
    color: Colors.textPrimary,
    marginBottom: Spacing.sm,
  },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    fontSize: Typography.size.md,
    color: Colors.textPrimary,
    borderWidth: 1,
    borderColor: Colors.border,
    ...Shadows.light,
  },
  textArea: {
    height: 100,
    textAlignVertical: "top",
    paddingTop: Spacing.md,
  },
  warningBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFE5E5",
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    marginTop: Spacing.sm,
    gap: Spacing.sm,
  },
  warningText: {
    fontSize: Typography.size.sm,
    color: "#FF6B6B",
    fontWeight: Typography.weight.medium,
  },
  helperText: {
    fontSize: Typography.size.xs,
    color: Colors.textTertiary,
    marginTop: Spacing.xs,
    fontStyle: "italic",
  },
  submitButton: {
    flexDirection: "row",
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.lg,
    borderRadius: BorderRadius.xl,
    alignItems: "center",
    justifyContent: "center",
    marginTop: Spacing.xl,
    gap: Spacing.sm,
    ...Shadows.medium,
  },
  submitButtonDisabled: {
    backgroundColor: Colors.textMuted,
    opacity: 0.6,
  },
  submitButtonText: {
    color: Colors.surface,
    fontSize: Typography.size.lg,
    fontWeight: Typography.weight.semibold,
  },
});

export default AddExerciseScreen;

AddExerciseScreen.screenOptions = {
  title: "Add Exercise",
  headerBackTitle: "Back",
};