import React from // useState
"react";
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  TouchableOpacity,
  //   Alert,
  StyleSheet,
} from "react-native";
import { Formik, FormikHelpers } from "formik";
import * as Yup from "yup";
import { FontAwesome } from "@expo/vector-icons";

import { colors } from "../styles/colors";
interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}
const Contact = () => {
  //   const [isDialogOpen, setIsDialogOpen] = useState(false);
  //   const [dialogTitle, setDialogTitle] = useState("");
  //   const [dialogMessage, setDialogMessage] = useState("");

  const validationSchema = Yup.object().shape({
    name: Yup.string()
      .min(3, "Name must be at least 3 characters")
      .required("Name is required"),
    email: Yup.string()
      .email("Invalid email address")
      .required("Email is required"),
    subject: Yup.string().required("Please select a subject"),
    message: Yup.string().optional(),
  });

  const handleSubmit = async (
    values: FormValues,
    { resetForm, setSubmitting }: FormikHelpers<FormValues>
  ) => {
    try {
      // Replace with your actual API call
      const response = await fetch("http://your-api-endpoint.com/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      //   const data = await response.json();

      if (response.ok) {
        // setDialogTitle("Success!");
        // setDialogMessage("Your message has been sent successfully!");
        resetForm();
      } else {
        // setDialogTitle("Error");
        // setDialogMessage(data.message || "Failed to send message.");
      }
      //   setIsDialogOpen(true);
    } catch (error) {
      console.error(error);
      //   setDialogTitle("Error");
      //   setDialogMessage("Server error. Please try again later.");
      //   setIsDialogOpen(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Get in Touch</Text>
        <Text style={styles.subtitle}>
          Have questions? We'd love to hear from you. Send us a message and
          we'll respond as soon as possible.
        </Text>
      </View>

      <View style={styles.content}>
        <View style={styles.infoContainer}>
          <Image
            source={{
              uri: "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/contact.avif",
            }}
            style={styles.infoImage}
          />
          <Text style={styles.infoTitle}>Contact Information</Text>

          <View style={styles.infoItem}>
            <FontAwesome name="phone" size={20} color={colors.primary} />
            <Text style={styles.infoText}>+91 814-705-1803</Text>
          </View>

          <View style={styles.infoItem}>
            <FontAwesome name="envelope" size={20} color={colors.primary} />
            <Text style={styles.infoText}>support@nanoacodemics.com</Text>
          </View>

          <View style={styles.infoItem}>
            <FontAwesome name="map-marker" size={20} color={colors.primary} />
            <Text style={styles.infoText}>Bengaluru, Karnataka India</Text>
          </View>
        </View>

        <Formik
          initialValues={{ name: "", email: "", subject: "", message: "" }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            handleChange,
            handleBlur,
            handleSubmit,
            values,
            errors,
            touched,
            isSubmitting,
          }) => (
            <View style={styles.form}>
              <View style={styles.formRow}>
                <View style={styles.formGroup}>
                  <Text style={styles.label}>Your name</Text>
                  <TextInput
                    style={[
                      styles.input,
                      touched.name && errors.name && styles.errorInput,
                    ]}
                    onChangeText={handleChange("name")}
                    onBlur={handleBlur("name")}
                    value={values.name}
                    placeholder="Your name"
                  />
                  {touched.name && errors.name && (
                    <Text style={styles.errorText}>{errors.name}</Text>
                  )}
                </View>
              </View>

              {/* Other form fields similar to above */}

              <TouchableOpacity
                style={styles.submitButton}
                onPress={() => handleSubmit()}
                disabled={isSubmitting}
              >
                <Text style={styles.submitButtonText}>Send Message</Text>
              </TouchableOpacity>
            </View>
          )}
        </Formik>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 16,
  },
  header: {
    marginBottom: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: colors.textPrimary,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  content: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  infoContainer: {
    width: "100%",
    marginBottom: 24,
  },
  infoImage: {
    width: "100%",
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  infoTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 16,
    color: colors.textPrimary,
  },
  infoItem: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  infoText: {
    marginLeft: 8,
    fontSize: 16,
    color: colors.textSecondary,
  },
  form: {
    width: "100%",
  },
  formRow: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  formGroup: {
    width: "100%",
    marginBottom: 16,
  },
  label: {
    fontSize: 16,
    marginBottom: 8,
    color: colors.textPrimary,
  },
  input: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  errorInput: {
    borderColor: colors.danger,
  },
  errorText: {
    color: colors.danger,
    fontSize: 14,
    marginTop: 4,
  },
  submitButton: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },
  submitButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "600",
  },
});

export default Contact;
