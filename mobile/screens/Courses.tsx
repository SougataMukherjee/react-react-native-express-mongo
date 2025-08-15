// screens/Courses.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  Modal,
  TextInput,
  StyleSheet,
} from "react-native";
// import PhoneInput from "react-native-phone-number-input";
import { colors } from "../styles/colors";

interface Course {
  id: number;
  title: string;
  instructor: string;
  language: string;
  description: string;
  price: string;
  status: string;
  startDate: string;
  batch: string;
  trainingHours: string;
  image: string;
}

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [phone, setPhone] = useState("");
  const [openDetailsDialog, setOpenDetailsDialog] = useState(false);
  const [openEnrollDialog, setOpenEnrollDialog] = useState(false);
  const [enrollForm, setEnrollForm] = useState({
    name: "",
    email: "",
    mobile: "",
    courseId: "",
  });

  const courses: Course[] = [
    // Your course data array here
  ];

  const handleEnrollClick = (courseId: number) => {
    setEnrollForm({
      ...enrollForm,
      courseId: courseId.toString(),
    });
    setOpenEnrollDialog(true);
  };

  const handleInputChange = (name: string, value: string) => {
    setEnrollForm({
      ...enrollForm,
      [name]: value,
    });
  };

  const handleEnrollSubmit = () => {
    console.log("Enrollment data:", enrollForm);
    setEnrollForm({
      name: "",
      email: "",
      mobile: "",
      courseId: "",
    });
    setPhone("");
    setOpenEnrollDialog(false);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.pageTitle}>
        <Text style={styles.gradientText}>Our</Text> courses
      </Text>

      <View style={styles.coursesGrid}>
        {courses.map((course) => (
          <View key={course.id} style={styles.courseCard}>
            {(course.id === 1 || course.id === 2) && (
              <View style={styles.courseRibbon}>
                <Text style={styles.ribbonText}>Popular</Text>
              </View>
            )}
            <View style={styles.cardImageContainer}>
              <Image source={{ uri: course.image }} style={styles.cardImage} />
              <View style={styles.imageOverlay} />
            </View>

            <View style={styles.cardContent}>
              <View style={styles.courseMeta}>
                <Text style={styles.trainingHours}>{course.trainingHours}</Text>
                <Text style={styles.batch}>{course.batch}</Text>
              </View>

              <Text style={styles.courseTitle}>{course.title}</Text>
              <Text style={styles.instructor}>{course.instructor}</Text>
              <Text style={styles.courseDescription}>{course.description}</Text>

              <View style={styles.cardFooter}>
                <View style={styles.actionButtons}>
                  <Text style={styles.price}>{course.price}</Text>

                  <TouchableOpacity
                    style={styles.enrollButton}
                    onPress={() => handleEnrollClick(course.id)}
                  >
                    <Text style={styles.enrollButtonText}>Enroll Now</Text>
                  </TouchableOpacity>
                </View>
                <TouchableOpacity
                  style={styles.viewDetailsButton}
                  onPress={() => {
                    setSelectedCourse(course);
                    setOpenDetailsDialog(true);
                  }}
                >
                  <Text style={styles.viewDetailsButtonText}>View Details</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        ))}
      </View>

      {/* Course Details Modal */}
      <Modal
        visible={openDetailsDialog}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setOpenDetailsDialog(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>{selectedCourse?.title}</Text>
            <Text style={styles.modalDescription}>
              {selectedCourse?.description}
            </Text>

            <View style={styles.detailItem}>
              <Text style={styles.detailLabel}>Instructor:</Text>
              <Text style={styles.detailValue}>
                {selectedCourse?.instructor}
              </Text>
            </View>

            {/* Other details... */}

            <TouchableOpacity
              style={styles.closeButton}
              onPress={() => setOpenDetailsDialog(false)}
            >
              <Text style={styles.closeButtonText}>Close</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {/* Enroll Modal */}
      <Modal
        visible={openEnrollDialog}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setOpenEnrollDialog(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>
              Enroll in{" "}
              {
                courses.find((c) => c.id.toString() === enrollForm.courseId)
                  ?.title
              }
            </Text>
            <Text style={styles.modalDescription}>
              Please fill out the form
            </Text>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Name</Text>
              <TextInput
                style={styles.input}
                value={enrollForm.name}
                onChangeText={(text) => handleInputChange("name", text)}
                placeholder="Your name"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Email</Text>
              <TextInput
                style={styles.input}
                value={enrollForm.email}
                onChangeText={(text) => handleInputChange("email", text)}
                placeholder="Your email"
                keyboardType="email-address"
              />
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Mobile</Text>
              {/* <PhoneInput
                defaultValue={phone}
                defaultCode="IN"
                layout="first"
                onChangeFormattedText={(text) => {
                  setPhone(text);
                  handleInputChange("mobile", text);
                }}
                containerStyle={styles.phoneInputContainer}
                textContainerStyle={styles.phoneInputTextContainer}
              /> */}
            </View>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setOpenEnrollDialog(false)}
              >
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.submitButton]}
                onPress={handleEnrollSubmit}
                disabled={!enrollForm.name || !enrollForm.email || !phone}
              >
                <Text style={styles.submitButtonText}>Submit</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 24,
    textAlign: "center",
    color: colors.textPrimary,
  },
  gradientText: {
    color: colors.primary,
  },
  coursesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  courseCard: {
    width: "48%",
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    marginBottom: 16,
    overflow: "hidden",
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    position: "relative",
  },
  courseRibbon: {
    position: "absolute",
    top: 10,
    right: -25,
    backgroundColor: colors.accent,
    paddingVertical: 2,
    paddingHorizontal: 25,
    transform: [{ rotate: "45deg" }],
    zIndex: 1,
  },
  ribbonText: {
    color: colors.white,
    fontSize: 12,
    fontWeight: "bold",
    textAlign: "center",
  },
  cardImageContainer: {
    position: "relative",
    height: 120,
  },
  cardImage: {
    width: "100%",
    height: "100%",
    resizeMode: "cover",
  },
  imageOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0,0,0,0.1)",
  },
  cardContent: {
    padding: 12,
  },
  courseMeta: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  trainingHours: {
    fontSize: 12,
    color: colors.primary,
    fontWeight: "600",
  },
  batch: {
    fontSize: 12,
    color: colors.textSecondary,
  },
  courseTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 4,
  },
  instructor: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 8,
  },
  courseDescription: {
    fontSize: 12,
    color: colors.textSecondary,
    marginBottom: 12,
  },
  cardFooter: {
    marginTop: 8,
  },
  actionButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  price: {
    fontSize: 16,
    fontWeight: "bold",
    color: colors.primary,
  },
  enrollButton: {
    backgroundColor: colors.primary,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 4,
  },
  enrollButtonText: {
    color: colors.white,
    fontSize: 14,
    fontWeight: "600",
  },
  viewDetailsButton: {
    width: "100%",
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 4,
    paddingVertical: 6,
    alignItems: "center",
  },
  viewDetailsButtonText: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: "600",
  },

  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(0,0,0,0.5)",
  },
  modalContent: {
    width: "90%",
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 20,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 8,
  },
  modalDescription: {
    fontSize: 14,
    color: colors.textSecondary,
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: "row",
    marginBottom: 8,
  },
  detailLabel: {
    fontWeight: "bold",
    color: colors.textPrimary,
    marginRight: 8,
  },
  detailValue: {
    color: colors.textSecondary,
  },
  closeButton: {
    marginTop: 16,
    alignSelf: "flex-end",
    padding: 8,
  },
  closeButtonText: {
    color: colors.primary,
    fontWeight: "600",
  },

  // Form Styles
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    color: colors.textPrimary,
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
    padding: 12,
    fontSize: 16,
    backgroundColor: colors.white,
  },
  phoneInputContainer: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 4,
  },
  phoneInputTextContainer: {
    backgroundColor: colors.white,
    paddingVertical: 0,
    borderRadius: 4,
  },
  modalButtons: {
    flexDirection: "row",
    justifyContent: "flex-end",
    marginTop: 16,
  },
  modalButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 4,
    marginLeft: 10,
  },
  cancelButton: {
    backgroundColor: colors.lightGray,
  },
  cancelButtonText: {
    color: colors.textPrimary,
  },
  submitButton: {
    backgroundColor: colors.primary,
  },
  submitButtonText: {
    color: colors.white,
  },
});

export default Courses;
