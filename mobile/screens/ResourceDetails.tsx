// screens/ResourceDetails.tsx
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from "react-native";
import { useRoute } from "@react-navigation/native";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store"; // Add this import
import { setCurrentResource } from "../redux/resourcesSlice";
import { colors } from "../styles/colors";

interface ResourceData {
  title: string;
}

interface Course {
  _id: string;
  title: string;
  description: string;
  completed: boolean;
  createdAt: string;
}

const mockResources: Record<string, ResourceData> = {
  html: { title: "HTML Guide" },
  css: { title: "CSS Guide" },
  // Add other resources as needed
};

const ResourceDetails = () => {
  const route = useRoute();
  const { slug } = route.params as { slug: string };
  const dispatch = useDispatch();
  const { currentResource } = useSelector(
    (state: RootState) => state.resources
  );
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        setTimeout(() => {
          const mockCourses: Course[] = [
            {
              _id: "1",
              title: "Introduction to HTML",
              description: "Learn the basics of HTML",
              completed: false,
              createdAt: new Date().toISOString(),
            },
            // Add more mock courses as needed
          ];
          setCourses(mockCourses);
          setLoading(false);
        }, 1000);
      } catch (err) {
        setError(err instanceof Error ? err.message : String(err));
        setLoading(false);
      }
    };

    if (slug && mockResources[slug]) {
      dispatch(setCurrentResource(mockResources[slug]));
    } else {
      dispatch(setCurrentResource(null));
    }

    fetchCourses();
  }, [slug, dispatch]);

  if (!currentResource) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Resource not found</Text>
      </View>
    );
  }

  if (loading) {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>{error}</Text>
      </View>
    );
  }

  if (!courses.length) {
    return (
      <View style={styles.container}>
        <Text style={styles.emptyText}>No courses available</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Courses {currentResource.title}</Text>

      {courses.map((course) => (
        <View key={course._id} style={styles.courseItem}>
          <Text style={styles.courseTitle}>{course.title}</Text>
          <Text style={styles.courseDescription}>{course.description}</Text>

          <View style={styles.courseMeta}>
            <Text
              style={[
                styles.status,
                course.completed ? styles.completed : styles.pending,
              ]}
            >
              {course.completed ? "✅ Completed" : "❌ Pending"}
            </Text>
            <Text style={styles.createdDate}>
              Created: {new Date(course.createdAt).toLocaleString()}
            </Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 16,
    color: colors.textPrimary,
  },
  courseItem: {
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    padding: 16,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  courseTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
    color: colors.textPrimary,
  },
  courseDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 12,
    lineHeight: 20,
  },
  courseMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
  },
  status: {
    fontSize: 14,
    fontWeight: "500",
  },
  completed: {
    color: colors.success,
  },
  pending: {
    color: colors.danger,
  },
  createdDate: {
    fontSize: 12,
    color: colors.gray,
  },
  errorText: {
    fontSize: 16,
    color: colors.danger,
    textAlign: "center",
    marginTop: 20,
  },
  emptyText: {
    fontSize: 16,
    color: colors.textSecondary,
    textAlign: "center",
    marginTop: 20,
  },
});

export default ResourceDetails;
