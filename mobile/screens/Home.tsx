// screens/Home.tsx
import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Animated,
} from "react-native";
// import { useNavigation } from "@react-navigation/native";
import { FontAwesome } from "@expo/vector-icons";
import { colors } from "../styles/colors";

const Home = () => {
  //   const navigation = useNavigation();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    // Animation on component mount
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.content,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        ]}
      >
        <Text style={styles.heading}>
          <Text style={styles.linePart}>Transform Your</Text>
          {"\n"}
          <Text style={styles.linePart}>Future with </Text>
        </Text>

        <Text style={[styles.heading, styles.gradientText]}>
          <Text style={styles.linePart}>Nano</Text>{" "}
          <Text style={styles.linePart}>Acodemics</Text>
        </Text>

        <Text style={styles.subtitle}>
          Empower your career with our expert-led online courses. Perfect for
          college students and professionals seeking to enhance their skills in
          the digital age.
        </Text>

        <TouchableOpacity
          style={styles.button}
          //   onPress={() => navigation.navigate("Courses")}
        >
          <Text style={styles.buttonText}>View Courses</Text>
          <FontAwesome
            name="arrow-right"
            size={16}
            color="white"
            style={styles.buttonIcon}
          />
        </TouchableOpacity>
      </Animated.View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>made with ❤️ in Bangalore.</Text>
        <View style={styles.downloadContainer}>
          <Text style={styles.downloadText}>Download App from </Text>
          <FontAwesome name="filter" size={20} color={colors.primary} />
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
    justifyContent: "center",
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
  heading: {
    fontSize: 32,
    fontWeight: "bold",
    marginBottom: 16,
    lineHeight: 40,
  },
  linePart: {
    display: "flex",
  },
  gradientText: {
    color: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    lineHeight: 24,
    marginBottom: 32,
    color: colors.textSecondary,
  },
  button: {
    flexDirection: "row",
    backgroundColor: colors.primary,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: "center",
    alignSelf: "flex-start",
  },
  buttonIcon: {},

  buttonText: {
    color: "white",
    fontWeight: "600",
    marginRight: 8,
  },
  footer: {
    alignItems: "center",
    marginBottom: 24,
  },
  footerText: {
    color: colors.textSecondary,
    marginBottom: 8,
  },
  downloadContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  downloadText: {
    color: colors.textSecondary,
  },
  // Add other styles...
});

export default Home;
