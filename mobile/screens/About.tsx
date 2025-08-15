// screens/About.tsx
import React from "react";
import { View, Text, ScrollView, Image, StyleSheet } from "react-native";
import { colors } from "../styles/colors";

interface CardData {
  id: number;
  image: string;
  heading: string;
  description: string;
}

const About = () => {
  const cards: CardData[] = [
    {
      id: 1,
      image:
        "https://project-nanoacodemics.s3.ap-south-1.amazonaws.com/about/students.avif",
      heading: "For College Students",
      description:
        "Boost your academic learning with practical skills that give you an edge in the job market.",
    },
    // ... other cards
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>
          About <Text style={styles.gradientText}>Nano Acodemics</Text>
        </Text>
        <Text style={styles.subtitle}>
          Empowering the next generation of tech professionals through focused,
          efficient learning that transforms careers and builds futures
        </Text>
      </View>

      <View style={styles.cardsContainer}>
        {cards.map((card) => (
          <View key={card.id} style={styles.card}>
            <Image source={{ uri: card.image }} style={styles.cardImage} />
            <Text style={styles.cardHeading}>{card.heading}</Text>
            <Text style={styles.cardDescription}>{card.description}</Text>
          </View>
        ))}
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
  gradientText: {
    color: colors.primary,
  },
  subtitle: {
    fontSize: 16,
    color: colors.textSecondary,
    lineHeight: 24,
  },
  cardsContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  card: {
    width: "48%",
    backgroundColor: colors.cardBackground,
    borderRadius: 8,
    padding: 12,
    marginBottom: 16,
    shadowColor: colors.shadow,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardImage: {
    width: "100%",
    height: 120,
    borderRadius: 4,
    marginBottom: 8,
  },
  cardHeading: {
    fontSize: 16,
    fontWeight: "600",
    color: colors.textPrimary,
    marginBottom: 4,
  },
  cardDescription: {
    fontSize: 14,
    color: colors.textSecondary,
  },
});

export default About;
